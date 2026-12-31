import { getExercise, getLesson, getUnit, units } from '../content';
import { grammarFor } from '../content/grammar';
import { LEVELS, levelBelow, type Exercise, type LessonContent, type Level, type UnitContent } from '../content/types';
import type { Focus, Goal } from '../content/preferences';
import { lookup, type DictEntry } from './dictionary';
import type { Account } from './auth';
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
  xp?: number; // נקודות שנצברו באותו יום
  correct?: number; // תשובות נכונות
  speaks?: number; // תרגילי דיבור מוצלחים
  challenges?: number; // אתגרי 60 שניות
  claimed?: string[]; // משימות יומיות שכבר נאסף עליהן הפרס
};

// כרטיס חזרה של תרגיל אחד: באיזו "קופסה" הוא (1 = חדש/קשה, 5 = יודעים טוב) ומתי לחזור עליו
export type ReviewCard = { box: number; due: string };

export type LearnerData = {
  name: string;
  onboarded: boolean; // האם כבר עברו את מסך הפתיחה
  level: Level; // הרמה של הלומד/ת (מהמבחן, או כשמסיימים רמה)
  goal: Goal | null; // למה לומדים (משאלון הפתיחה)
  focus: Focus | null; // מה הכי חשוב לשפר
  currentUnitId: string;
  completedLessonIds: string[];
  dailyGoal: number; // כמה תרגילים ביום
  streakDays: number; // כמה ימים ברצף
  lastStudyDate: string | null; // היום האחרון שבו למדו
  totalExercises: number;
  activity: Record<string, DayActivity>; // פעילות לפי תאריך
  review: Record<string, ReviewCard>; // כרטיסי חזרה לפי מזהה תרגיל
  xp: number; // סך כל הנקודות
  bestStreak: number; // הרצף הכי ארוך אי פעם (להישגים)
  perfectLessons: number; // כמה שיעורים הושלמו בלי אף טעות
  streakFreezes: number; // "קרח": הגנות על הרצף ביום שמפספסים (עד 2)
  frozenDates: string[]; // ימים שהרצף ניצל בהם בזכות קרח (ללוח השנה)
  gameBests: Record<string, number>; // שיאים במשחקים
  topicStats: Record<string, { right: number; wrong: number }>; // תשובות לכל נושא דקדוק (בשביל "הנקודות החלשות")
  placementHistory: PlacementRecord[]; // כל מבחני המיון שנעשו (בשביל הגרף והמבחן החודשי)
  leoItems: Partial<Record<'head' | 'face' | 'neck' | 'hand', string>>; // מה ליאו לובש בכל מקום
  leoSeen: string[]; // פריטים של ליאו שכבר ראו (כדי לסמן "חדש")
  tourDone: boolean; // ראו את סיור ההיכרות במסך הבית
  // התאמה חכמה של הרמה: התשובות האחרונות (נכון/לא נכון), כמה תשובות מאז שהרמה נקבעה, ועד מתי לא להציע שוב
  recentResults: boolean[];
  levelAnswerCount: number;
  levelSnoozeUntil: number;
  soundOn: boolean; // צלילי משוב
  bestChallenge: number; // השיא באתגר 60 השניות
  myWords: Record<string, MyWord>; // "המילים שלי", לפי המילה באנגלית (באותיות קטנות)
  signedIn: boolean; // עבר/ה את מסך ההתחברות (עם חשבון או בלי)
  account: Account | null; // החשבון (null = בלי חשבון)
  // כמה נקודות כבר קיבלו על כל שלב בשיעור (מפתח: "שיעור|תרגיל"). כך חזרה על שלב לא נותנת שוב נקודות,
  // ורק שיפור (טעות ← נכון) מוסיף את ההפרש
  stageXp: Record<string, number>;
};

// תוצאה של מבחן מיון: מתי, איזו רמה יצאה, וכמה תשובות נכונות
export type PlacementRecord = { date: string; level: Level; correct: number; total: number };

// לומד/ת חדש/ה, לפני מסך הפתיחה
export const newLearner: LearnerData = {
  name: '',
  onboarded: false,
  level: 'A1',
  goal: null,
  focus: null,
  currentUnitId: units[0].id,
  completedLessonIds: [],
  dailyGoal: 10,
  streakDays: 0,
  lastStudyDate: null,
  totalExercises: 0,
  activity: {},
  review: {},
  xp: 0,
  bestStreak: 0,
  perfectLessons: 0,
  streakFreezes: 0,
  frozenDates: [],
  gameBests: {},
  topicStats: {},
  placementHistory: [],
  leoItems: {},
  leoSeen: [],
  tourDone: false,
  recentResults: [],
  levelAnswerCount: 0,
  levelSnoozeUntil: 0,
  soundOn: true,
  bestChallenge: 0,
  myWords: {},
  signedIn: false,
  account: null,
  stageXp: {},
};

// ---------- חישובים (פונקציות "טהורות": מקבלות מצב ומחזירות מצב חדש) ----------

// רצף הימים כפי שמוצג עכשיו: אם לא למדו היום וגם לא אתמול, הרצף נשבר
export function currentStreak(data: LearnerData): number {
  if (data.lastStudyDate === todayKey() || data.lastStudyDate === yesterdayKey()) {
    return data.streakDays;
  }
  // פספסו יום אחד, אבל יש קרח: הרצף עדיין חי (הקרח ינוצל כשלומדים היום)
  if (data.lastStudyDate === addDaysKey(-2) && data.streakFreezes > 0) return data.streakDays;
  return 0;
}

// כל 7 ימים ברצף מקבלים קרח אחד (אפשר להחזיק עד 2)
export const MAX_FREEZES = 2;
export const FREEZE_EVERY = 7;

// כמה תרגילים נעשו היום
export function doneToday(data: LearnerData): number {
  return data.activity[todayKey()]?.exercises ?? 0;
}

// מעדכן את הרצף כשלומדים היום
function touchStreak(data: LearnerData): LearnerData {
  const today = todayKey();
  if (data.lastStudyDate === today) return data; // כבר למדו היום
  let { streakFreezes, frozenDates } = data;
  let streakDays = 1;
  if (data.lastStudyDate === yesterdayKey()) {
    streakDays = data.streakDays + 1;
  } else if (data.lastStudyDate === addDaysKey(-2) && streakFreezes > 0) {
    // פספסו אתמול, אבל יש קרח: הוא נמס, והרצף ממשיך
    streakFreezes -= 1;
    frozenDates = [...frozenDates, yesterdayKey()];
    streakDays = data.streakDays + 1;
  }
  // הגיעו ל-7, 14, 21... ימים: מקבלים קרח חדש
  if (streakDays % FREEZE_EVERY === 0) streakFreezes = Math.min(streakFreezes + 1, MAX_FREEZES);
  return {
    ...data,
    streakDays,
    streakFreezes,
    frozenDates,
    bestStreak: Math.max(data.bestStreak, streakDays),
    lastStudyDate: today,
  };
}

// סוף משחק: שיא (גבוה יותר, או נמוך יותר כשמודדים מהלכים), נקודות וזמן למידה
export function recordGame(data: LearnerData, game: string, score: number, lowerIsBetter: boolean, xp: number, seconds: number): LearnerData {
  const today = todayKey();
  const old = data.gameBests[game];
  const better = old === undefined || (lowerIsBetter ? score < old : score > old);
  const withXp = addXp(data, xp);
  const day = withXp.activity[today] ?? { exercises: 0, seconds: 0 };
  return touchStreak({
    ...withXp,
    gameBests: better ? { ...data.gameBests, [game]: score } : data.gameBests,
    activity: { ...withXp.activity, [today]: { ...day, seconds: day.seconds + seconds } },
  });
}

// ---------- נקודות (XP) ----------
// כמה נקודות מקבלים על כל דבר
export const XP = {
  correct: 10, // תשובה נכונה
  tried: 2, // גם ניסיון שלא הצליח שווה משהו
  comboBonus: 5, // תוספת על כל תשובה נכונה מהשלישית ברצף והלאה
  lesson: 20, // סיום שיעור
  perfect: 20, // תוספת לשיעור בלי טעויות
  session: 10, // סיום סבב חזרה או תרגול
};

// מוסיף נקודות (לסך הכול וליום של היום)
export function addXp(data: LearnerData, amount: number, perfectLesson = false): LearnerData {
  const today = todayKey();
  const day = data.activity[today] ?? { exercises: 0, seconds: 0 };
  return {
    ...data,
    xp: data.xp + amount,
    perfectLessons: data.perfectLessons + (perfectLesson ? 1 : 0),
    activity: { ...data.activity, [today]: { ...day, xp: (day.xp ?? 0) + amount } },
  };
}

// נקודות היום
// אחרי אתגר 60 השניות: שיא, נקודות (3 לכל תשובה נכונה) וזמן למידה
export const CHALLENGE_SECONDS = 60;
export function recordChallenge(data: LearnerData, score: number): LearnerData {
  const today = todayKey();
  const day = data.activity[today] ?? { exercises: 0, seconds: 0 };
  return touchStreak({
    ...addXp(data, score * 3),
    bestChallenge: Math.max(data.bestChallenge, score),
    activity: {
      ...data.activity,
      [today]: {
        ...day,
        seconds: day.seconds + CHALLENGE_SECONDS,
        xp: (day.xp ?? 0) + score * 3,
        challenges: (day.challenges ?? 0) + 1,
      },
    },
  });
}

export function xpToday(data: LearnerData): number {
  return data.activity[todayKey()]?.xp ?? 0;
}

// אחרי כל תרגיל שנבדק
// ---------- התאמה חכמה של הרמה ----------
// אחרי 30 תשובות ברמה: מעל 90% הצלחה מציעים לעלות, מתחת ל-50% מציעים לרדת.
const RECENT_WINDOW = 30;
const LEVEL_UP_RATE = 0.9;
const LEVEL_DOWN_RATE = 0.5;

export type LevelSuggestion = { direction: 'up' | 'down'; level: Level; rate: number };

export function levelSuggestion(data: LearnerData): LevelSuggestion | null {
  if (data.levelAnswerCount < RECENT_WINDOW || data.levelAnswerCount < data.levelSnoozeUntil) return null;
  const recent = data.recentResults.slice(-RECENT_WINDOW);
  if (recent.length < RECENT_WINDOW) return null;
  const rate = recent.filter(Boolean).length / recent.length;
  const i = LEVELS.indexOf(data.level);
  if (rate >= LEVEL_UP_RATE && LEVELS[i + 1]) return { direction: 'up', level: LEVELS[i + 1], rate };
  if (rate < LEVEL_DOWN_RATE && LEVELS[i - 1]) return { direction: 'down', level: LEVELS[i - 1], rate };
  return null;
}

// "לא עכשיו": לא מציעים שוב לפני עוד 30 תשובות
export function snoozeLevelSuggestion(data: LearnerData): LearnerData {
  return { ...data, levelSnoozeUntil: data.levelAnswerCount + RECENT_WINDOW };
}

export function recordExercise(data: LearnerData, correct = false, spoke = false): LearnerData {
  const today = todayKey();
  const day = data.activity[today] ?? { exercises: 0, seconds: 0 };
  return touchStreak({
    ...data,
    totalExercises: data.totalExercises + 1,
    recentResults: [...data.recentResults, correct].slice(-RECENT_WINDOW),
    levelAnswerCount: data.levelAnswerCount + 1,
    activity: {
      ...data.activity,
      [today]: {
        ...day,
        exercises: day.exercises + 1,
        correct: (day.correct ?? 0) + (correct ? 1 : 0),
        speaks: (day.speaks ?? 0) + (correct && spoke ? 1 : 0),
      },
    },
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
  // עברו ליחידה ברמה גבוהה יותר? הרמה עולה איתה
  const newUnit = getUnit(currentUnitId);
  const level = newUnit && levelBelow(data.level, newUnit.level) ? newUnit.level : data.level;

  return touchStreak({
    ...addLessonToReview(addMyWords(data, lessonWords(lessonId)), lessonId, addDaysKey(1)),
    completedLessonIds,
    currentUnitId,
    level,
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
  return !['dialogue', 'story', 'speak', 'video', 'podcast', 'learn', 'words', 'fact'].includes(exercise.type);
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
    // ✅ רק כשבאמת עשו את השלב היום
    lessonDone: (day?.lessons ?? 0) > 0,
    // אין שיעור הבא (סיימו את כל התוכן): השלב לא נדרש היום, אבל גם לא מסומן כהושלם
    lessonSkipped: (day?.lessons ?? 0) === 0 && !hasNextLesson,
    reviewDone: (day?.reviews ?? 0) > 0,
    // אין מה לחזור היום: השלב לא נדרש (ולא מסומן ✅)
    reviewSkipped: (day?.reviews ?? 0) === 0 && reviewDue === 0,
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
// open = פתוח ללמידה, בלי להיות "הבא בתור" (למשל נושאי דקדוק)
export type LessonStatus = 'done' | 'current' | 'open' | 'locked';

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
  const lessons = [
    ...units.filter((u) => u.level === data.level).flatMap((u) => u.lessons),
    ...grammarFor(data.level),
  ];
  const done = lessons.filter((l) => data.completedLessonIds.includes(l.id)).length;
  return lessons.length ? done / lessons.length : 0;
}

// ---------- תיקון היחידה הנוכחית כשנוסף תוכן ----------
// כשמוסיפים יחידה חדשה באמצע (למשל A1 יחידה 2), מי שכבר עבר הלאה צריך לחזור אליה.
// הכלל: אחרי היחידה האחרונה שבה הלומד/ת למד/ה משהו, היחידה הנוכחית היא הראשונה שלא הושלמה.
// (מי שדילג/ה ברמות במבחן המיון ולא למד/ה ביחידות המוקדמות לא מושפע/ת)
export function fixCurrentUnit(data: LearnerData): LearnerData {
  const touched = units
    .map((u, i) => (u.lessons.some((l) => data.completedLessonIds.includes(l.id)) ? i : -1))
    .filter((i) => i >= 0);
  if (touched.length === 0) return data;
  const currentIndex = units.findIndex((u) => u.id === data.currentUnitId);
  const firstTouched = touched[0];
  // היחידה הראשונה מאז שהתחילו ללמוד שעוד לא הושלמה
  const firstOpen = units.findIndex(
    (u, i) => i >= firstTouched && !u.lessons.every((l) => data.completedLessonIds.includes(l.id)),
  );
  if (firstOpen >= 0 && firstOpen < currentIndex) return { ...data, currentUnitId: units[firstOpen].id };
  return data;
}

// ---------- מצב היחידות (למפת הלמידה) ----------
// done = כל השיעורים הושלמו, current = היחידה הנוכחית,
// open = יחידה מוקדמת שעוד לא הושלמה (למשל דילגו עליה במבחן המיון), locked = עוד לא הגיעו אליה
export type UnitStatus = 'done' | 'current' | 'open' | 'locked';

export function getUnitStatus(data: LearnerData, unit: UnitContent): UnitStatus {
  const allDone = unit.lessons.every((l) => data.completedLessonIds.includes(l.id));
  if (unit.id === data.currentUnitId) return allDone ? 'done' : 'current';
  if (allDone) return 'done';
  const currentIndex = units.findIndex((u) => u.id === data.currentUnitId);
  return units.indexOf(unit) < currentIndex ? 'open' : 'locked';
}

// מצב כל שיעור ביחידה, לפי מצב היחידה
export function getUnitLessonStatuses(data: LearnerData, unit: UnitContent): Record<string, LessonStatus> {
  const status = getUnitStatus(data, unit);
  if (status === 'current') return getLessonStatuses(unit, data.completedLessonIds);
  const result: Record<string, LessonStatus> = {};
  for (const lesson of unit.lessons) {
    const done = data.completedLessonIds.includes(lesson.id);
    // ביחידה פתוחה אפשר להיכנס לכל שיעור. ביחידה נעולה אי אפשר
    result[lesson.id] = done ? 'done' : status === 'locked' ? 'locked' : 'open';
  }
  return result;
}

// ---------- המילים שלי ----------
// מחברת מילים שמתמלאת לבד: מילים משיעורים שהושלמו, ומילים שהוספו בלחיצה.
// wrong = כמה פעמים טעו במילה. מילה עם טעויות נחשבת "קשה".
export type MyWord = { en: string; he: string; emoji?: string; wrong: number; added: string };

export function addMyWords(data: LearnerData, entries: DictEntry[]): LearnerData {
  const myWords = { ...data.myWords };
  for (const e of entries) {
    const key = e.en.toLowerCase();
    if (!myWords[key]) myWords[key] = { ...e, wrong: 0, added: todayKey() };
  }
  return { ...data, myWords };
}

export function removeMyWord(data: LearnerData, en: string): LearnerData {
  const myWords = { ...data.myWords };
  delete myWords[en.toLowerCase()];
  return { ...data, myWords };
}

// טעות במילה: מוסיפים אותה (אם אין) ומסמנים אותה כקשה
export function markDifficult(data: LearnerData, entry: DictEntry): LearnerData {
  const key = entry.en.toLowerCase();
  const word = data.myWords[key] ?? { ...entry, wrong: 0, added: todayKey() };
  return { ...data, myWords: { ...data.myWords, [key]: { ...word, wrong: word.wrong + 1 } } };
}

// תשובה נכונה על מילה קשה מורידה ממנה טעות אחת
export function markLearned(data: LearnerData, entry: DictEntry): LearnerData {
  const key = entry.en.toLowerCase();
  const word = data.myWords[key];
  if (!word || word.wrong === 0) return data;
  return { ...data, myWords: { ...data.myWords, [key]: { ...word, wrong: word.wrong - 1 } } };
}

// למי שסיים שיעורים לפני שהייתה "המילים שלי": מוסיפים את המילים שלהם
export function seedMyWords(data: LearnerData): LearnerData {
  return data.completedLessonIds.reduce((d, id) => addMyWords(d, lessonWords(id)), data);
}

// המילים של שיעור: מתרגילי ההתאמה ומכרטיסי המילים
function lessonWords(lessonId: string): DictEntry[] {
  const lesson = getLesson(lessonId);
  if (!lesson) return [];
  return lesson.exercises.flatMap((e) => {
    if (e.type === 'match') return e.pairs.map((p) => lookup(p.en) ?? p);
    if (e.type === 'words') return e.words;
    return [];
  });
}

// על איזו מילה היה התרגיל (בתרגילי מילים בודדות), כדי לסמן אותה כקשה אחרי טעות
export function wordOfExercise(exercise: Exercise): DictEntry | undefined {
  const single = (text: string) => (text.trim().includes(' ') ? undefined : lookup(text));
  if (exercise.type === 'choice') {
    return /[a-z]/i.test(exercise.word) ? single(exercise.word) : single(exercise.options[exercise.correctIndex]);
  }
  if (exercise.type === 'picture') return single(exercise.options[exercise.correctIndex]);
  if (exercise.type === 'listen') return single(exercise.audio);
  return undefined;
}

// ---------- משימות יומיות ----------
// כל יום 3 משימות קטנות מתוך הרשימה (נבחרות לפי התאריך, כך שהן קבועות לאורך היום).
type QuestDef = { id: string; emoji: string; text: string; goal: number; value: (day: DayActivity) => number };

const QUESTS: QuestDef[] = [
  { id: 'lesson', emoji: '📗', text: 'לסיים שיעור', goal: 1, value: (d) => d.lessons ?? 0 },
  { id: 'lessons2', emoji: '📚', text: 'לסיים 2 שיעורים', goal: 2, value: (d) => d.lessons ?? 0 },
  { id: 'correct10', emoji: '✅', text: '10 תשובות נכונות', goal: 10, value: (d) => d.correct ?? 0 },
  { id: 'correct20', emoji: '🎯', text: '20 תשובות נכונות', goal: 20, value: (d) => d.correct ?? 0 },
  { id: 'xp60', emoji: '⭐', text: 'לצבור 60 נקודות', goal: 60, value: (d) => d.xp ?? 0 },
  { id: 'practice', emoji: '🏋️', text: 'סבב תרגול חופשי', goal: 1, value: (d) => d.practices ?? 0 },
  { id: 'review', emoji: '🧠', text: 'סבב חזרה', goal: 1, value: (d) => d.reviews ?? 0 },
  { id: 'speak', emoji: '🎤', text: '2 תרגילי דיבור מוצלחים', goal: 2, value: (d) => d.speaks ?? 0 },
  { id: 'challenge', emoji: '⚡', text: 'לשחק אתגר 60 שניות', goal: 1, value: (d) => d.challenges ?? 0 },
];
export const QUEST_REWARD = 20;

export type Quest = { id: string; emoji: string; text: string; goal: number; progress: number; done: boolean; claimed: boolean };

export function todayQuests(data: LearnerData): Quest[] {
  const today = todayKey();
  const day = data.activity[today] ?? { exercises: 0, seconds: 0 };
  // "ערבוב" קבוע לפי התאריך: מספר מתוך התאריך קובע אילו משימות
  const seed = today.split('-').reduce((sum, part) => sum * 31 + Number(part), 7);
  const chosen: QuestDef[] = [];
  for (let i = 0; chosen.length < 3 && i < QUESTS.length * 3; i++) {
    const q = QUESTS[(seed + i * 5) % QUESTS.length];
    // לא שתי משימות מאותו סוג (למשל 10 ו-20 תשובות)
    if (!chosen.some((c) => c.id.replace(/\d+$/, '') === q.id.replace(/\d+$/, ''))) chosen.push(q);
  }
  return chosen.map((q) => {
    const progress = Math.min(q.value(day), q.goal);
    return { id: q.id, emoji: q.emoji, text: q.text, goal: q.goal, progress, done: progress >= q.goal, claimed: (day.claimed ?? []).includes(q.id) };
  });
}

// איסוף הפרס על משימה שהושלמה
export function claimQuest(data: LearnerData, questId: string): LearnerData {
  const quest = todayQuests(data).find((q) => q.id === questId);
  if (!quest || !quest.done || quest.claimed) return data;
  const today = todayKey();
  const withXp = addXp(data, QUEST_REWARD);
  const day = withXp.activity[today] ?? { exercises: 0, seconds: 0 };
  return { ...withXp, activity: { ...withXp.activity, [today]: { ...day, claimed: [...(day.claimed ?? []), questId] } } };
}
