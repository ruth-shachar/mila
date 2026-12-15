import { getExercise, getLesson, getUnit, units } from '../content';
import type { Exercise, LessonContent, UnitContent } from '../content/types';
import { addDaysKey, todayKey, yesterdayKey } from './dates';

// ---------- המידע שנשמר על הלומד/ת ----------

// פעילות של יום אחד
// lessons / reviews / practices = כמה שיעורים, סבבי חזרה וסבבי תרגול הושלמו באותו יום
export type DayActivity = {
  exercises: number;
  seconds: number;
  lessons?: number;
  reviews?: number;
  practices?: number;
};

// כרטיס חזרה של תרגיל אחד: באיזו "קופסה" הוא (1 = חדש/קשה, 5 = יודעים טוב) ומתי לחזור עליו
export type ReviewCard = { box: number; due: string };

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
  review: Record<string, ReviewCard>; // כרטיסי חזרה לפי מזהה תרגיל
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
  review: {},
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
    ...addLessonToReview(data, lessonId, addDaysKey(1)),
    completedLessonIds,
    currentUnitId,
    activity: {
      ...data.activity,
      [today]: { ...day, seconds: day.seconds + seconds, lessons: (day.lessons ?? 0) + 1 },
    },
  });
}

// ---------- חזרה מרווחת (שיטת הקופסאות) ----------
// כל תרגיל שנלמד נכנס לקופסה 1. תשובה נכונה בחזרה מעבירה אותו לקופסה הבאה,
// והחזרה הבאה עליו תהיה אחרי יותר ימים. טעות מחזירה אותו לקופסה 1.
// כך מתרגלים הרבה את מה שקשה, ומעט את מה שכבר יודעים.

// כמה ימים מחכים לפני החזרה הבאה, לפי הקופסה (קופסה 1 = יום אחד, קופסה 5 = 16 ימים)
const BOX_DAYS = [1, 2, 4, 8, 16];
const MAX_BOX = BOX_DAYS.length;
// כמה תרגילים בכל סבב חזרה
const REVIEW_SIZE = 10;

// רק תרגילים קצרים נכנסים לחזרה (דיאלוג וסיפור ארוכים מדי לסבב מהיר,
// ודיבור צריך מיקרופון, שלא תמיד אפשר בחזרה מהירה)
export function isReviewable(exercise: Exercise): boolean {
  return exercise.type !== 'dialogue' && exercise.type !== 'story' && exercise.type !== 'speak';
}

// מוסיף את תרגילי השיעור לחזרה (רק כאלה שעוד לא שם)
export function addLessonToReview(data: LearnerData, lessonId: string, due: string): LearnerData {
  const lesson = getLesson(lessonId);
  if (!lesson) return data;
  const review = { ...data.review };
  for (const exercise of lesson.exercises) {
    if (isReviewable(exercise) && !review[exercise.id]) review[exercise.id] = { box: 1, due };
  }
  return { ...data, review };
}

// אחרי תשובה בתרגיל. בשיעור: טעות נכנסת לחזרה כבר היום.
// בחזרה: נכון = קופסה הבאה, טעות = חזרה לקופסה 1 ומחר שוב.
export function recordReviewAnswer(
  data: LearnerData,
  exerciseId: string,
  correct: boolean,
  fromReview: boolean,
): LearnerData {
  const exercise = getExercise(exerciseId);
  if (!exercise || !isReviewable(exercise)) return data;
  let card: ReviewCard | undefined;
  if (fromReview) {
    const box = correct ? Math.min((data.review[exerciseId]?.box ?? 1) + 1, MAX_BOX) : 1;
    card = { box, due: addDaysKey(BOX_DAYS[box - 1]) };
  } else if (!correct) {
    card = { box: 1, due: todayKey() };
  }
  return card ? { ...data, review: { ...data.review, [exerciseId]: card } } : data;
}

// מזהי התרגילים שהגיע זמנם, הדחופים קודם (תאריך ישן יותר, ואז קופסה נמוכה יותר)
export function dueReviewIds(data: LearnerData): string[] {
  const today = todayKey();
  return Object.entries(data.review)
    .filter(([id, card]) => card.due <= today && getExercise(id))
    .sort(([, a], [, b]) => a.due.localeCompare(b.due) || a.box - b.box)
    .map(([id]) => id);
}

// סבב חזרה כ"שיעור" רגיל, כדי להשתמש באותו מסך שיעור
export function buildReviewLesson(data: LearnerData): LessonContent | undefined {
  const exercises = dueReviewIds(data)
    .slice(0, REVIEW_SIZE)
    .map((id) => getExercise(id))
    .filter((e): e is Exercise => !!e);
  if (exercises.length === 0) return undefined;
  return { id: 'review', title: 'חזרה', subtitle: '', exercises };
}

// מספרים למסך החזרה
export function reviewStats(data: LearnerData) {
  const cards = Object.values(data.review);
  // התאריך הקרוב ביותר שבו יחכה משהו (כשאין כרגע מה לחזור)
  const nextDue = cards.map((c) => c.due).sort()[0] ?? null;
  return {
    total: cards.length,
    due: dueReviewIds(data).length,
    strong: cards.filter((c) => c.box >= 4).length, // כבר יודעים טוב
    nextDue,
  };
}

// אחרי סבב חזרה או תרגול: מוסיפים את הזמן ואת הסבב לפעילות היומית
export type SessionKind = 'review' | 'practice';
export function recordSessionComplete(data: LearnerData, kind: SessionKind, seconds: number): LearnerData {
  const today = todayKey();
  const day = data.activity[today] ?? { exercises: 0, seconds: 0 };
  const field = kind === 'review' ? 'reviews' : 'practices';
  return touchStreak({
    ...data,
    activity: {
      ...data.activity,
      [today]: { ...day, seconds: day.seconds + seconds, [field]: (day[field] ?? 0) + 1 },
    },
  });
}

// ---------- התוכנית של היום ----------
// שלושה שלבים: שיעור חדש ← חזרה ← תרגול חופשי
export function todayPlan(data: LearnerData, hasNextLesson: boolean) {
  const day = data.activity[todayKey()];
  const reviewDue = dueReviewIds(data).length;
  return {
    // אם אין שיעור הבא (סיימו את כל התוכן), השלב נחשב גמור
    lessonDone: (day?.lessons ?? 0) > 0 || !hasNextLesson,
    // חזרה גמורה כשאין יותר מה לחזור עליו היום
    reviewDone: reviewDue === 0,
    practiceDone: (day?.practices ?? 0) > 0,
    reviewDue,
  };
}

// למי שסיים שיעורים לפני שהייתה חזרה: מכניסים אותם עכשיו (זמינים כבר היום)
export function seedReview(data: LearnerData): LearnerData {
  return data.completedLessonIds.reduce((d, id) => addLessonToReview(d, id, todayKey()), data);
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
