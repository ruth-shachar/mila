import { getUnit, units } from '../content';
import type { UnitContent } from '../content/types';
import { todayKey, yesterdayKey } from './dates';

// ---------- המידע שנשמר על הלומד/ת ----------

// פעילות של יום אחד
export type DayActivity = { exercises: number; seconds: number };

export type LearnerData = {
  name: string;
  onboarded: boolean; // האם כבר עברו את מסך הפתיחה
  currentUnitId: string;
  completedLessonIds: string[];
  dailyGoal: number; // כמה תרגילים ביום
  streakDays: number; // כמה ימים ברצף
  lastStudyDate: string | null; // היום האחרון שבו למדו
  totalExercises: number;
  activity: Record<string, DayActivity>; // פעילות לפי תאריך
};

// לומד/ת חדש/ה, לפני מסך הפתיחה
export const newLearner: LearnerData = {
  name: '',
  onboarded: false,
  currentUnitId: units[0].id,
  completedLessonIds: [],
  dailyGoal: 10,
  streakDays: 0,
  lastStudyDate: null,
  totalExercises: 0,
  activity: {},
};

// ---------- חישובים (פונקציות "טהורות": מקבלות מצב ומחזירות מצב חדש) ----------

// רצף הימים כפי שמוצג עכשיו: אם לא למדו היום וגם לא אתמול, הרצף נשבר
export function currentStreak(data: LearnerData): number {
  if (data.lastStudyDate === todayKey() || data.lastStudyDate === yesterdayKey()) {
    return data.streakDays;
  }
  return 0;
}

// כמה תרגילים נעשו היום
export function doneToday(data: LearnerData): number {
  return data.activity[todayKey()]?.exercises ?? 0;
}

// מעדכן את הרצף כשלומדים היום
function touchStreak(data: LearnerData): LearnerData {
  const today = todayKey();
  if (data.lastStudyDate === today) return data; // כבר למדו היום
  const streakDays = data.lastStudyDate === yesterdayKey() ? data.streakDays + 1 : 1;
  return { ...data, streakDays, lastStudyDate: today };
}

// אחרי כל תרגיל שנבדק
export function recordExercise(data: LearnerData): LearnerData {
  const today = todayKey();
  const day = data.activity[today] ?? { exercises: 0, seconds: 0 };
  return touchStreak({
    ...data,
    totalExercises: data.totalExercises + 1,
    activity: { ...data.activity, [today]: { ...day, exercises: day.exercises + 1 } },
  });
}

// אחרי סיום שיעור: מסמנים אותו, מוסיפים את הזמן, ואם היחידה הסתיימה עוברים ליחידה הבאה
export function recordLessonComplete(data: LearnerData, lessonId: string, seconds: number): LearnerData {
  const today = todayKey();
  const day = data.activity[today] ?? { exercises: 0, seconds: 0 };
  const completedLessonIds = data.completedLessonIds.includes(lessonId)
    ? data.completedLessonIds
    : [...data.completedLessonIds, lessonId];

  let currentUnitId = data.currentUnitId;
  const unit = getUnit(currentUnitId);
  const unitDone = unit?.lessons.every((l) => completedLessonIds.includes(l.id));
  if (unit && unitDone) {
    const nextUnit = units[units.indexOf(unit) + 1];
    if (nextUnit) currentUnitId = nextUnit.id;
  }

  return touchStreak({
    ...data,
    completedLessonIds,
    currentUnitId,
    activity: { ...data.activity, [today]: { ...day, seconds: day.seconds + seconds } },
  });
}

// ---------- מצב השיעורים ביחידה ----------

// מצבים אפשריים של שיעור עבור הלומד/ת
export type LessonStatus = 'done' | 'current' | 'locked';

// done = סיים, current = השיעור הראשון שעוד לא סיים, locked = כל השאר.
export function getLessonStatuses(
  unit: UnitContent,
  completedLessonIds: string[],
): Record<string, LessonStatus> {
  const statuses: Record<string, LessonStatus> = {};
  let foundCurrent = false;
  for (const lesson of unit.lessons) {
    if (completedLessonIds.includes(lesson.id)) {
      statuses[lesson.id] = 'done';
    } else if (!foundCurrent) {
      statuses[lesson.id] = 'current';
      foundCurrent = true;
    } else {
      statuses[lesson.id] = 'locked';
    }
  }
  return statuses;
}

// כמה מהדרך ברמה הנוכחית: שיעורים שהושלמו מתוך כל השיעורים ברמה (0 עד 1)
export function levelProgress(data: LearnerData): number {
  const level = (getUnit(data.currentUnitId) ?? units[0]).level;
  const lessons = units.filter((u) => u.level === level).flatMap((u) => u.lessons);
  const done = lessons.filter((l) => data.completedLessonIds.includes(l.id)).length;
  return lessons.length ? done / lessons.length : 0;
}
