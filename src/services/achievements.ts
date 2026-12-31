import { units } from '../content';
import { LearnerData, reviewStats } from './progress';

// הישגים: מחושבים מהנתונים שכבר נשמרים, אז אין צורך לשמור אותם בנפרד.
// value = כמה יש עכשיו, goal = כמה צריך. ההישג נפתח כש-value מגיע ל-goal.
export type Achievement = {
  id: string;
  emoji: string;
  title: string;
  description: string;
  value: (data: LearnerData) => number;
  goal: number;
};

// כמה יחידות הושלמו במלואן
const unitsDone = (data: LearnerData) =>
  units.filter((u) => u.lessons.every((l) => data.completedLessonIds.includes(l.id))).length;

export const achievements: Achievement[] = [
  { id: 'first-lesson', emoji: '🎓', title: 'צעד ראשון', description: 'לסיים שיעור ראשון', value: (d) => d.completedLessonIds.length, goal: 1 },
  { id: 'lessons-10', emoji: '📚', title: 'תולעת ספרים', description: 'לסיים 10 שיעורים', value: (d) => d.completedLessonIds.length, goal: 10 },
  { id: 'perfect', emoji: '💯', title: 'בלי טעויות', description: 'שיעור שלם בלי אף טעות', value: (d) => d.perfectLessons, goal: 1 },
  { id: 'perfect-5', emoji: '🎯', title: 'צלף', description: '5 שיעורים בלי טעויות', value: (d) => d.perfectLessons, goal: 5 },
  { id: 'streak-3', emoji: '🔥', title: 'נדלקת', description: '3 ימים ברצף', value: (d) => d.bestStreak, goal: 3 },
  { id: 'streak-7', emoji: '📅', title: 'שבוע שלם', description: '7 ימים ברצף', value: (d) => d.bestStreak, goal: 7 },
  { id: 'streak-30', emoji: '👑', title: 'חודש של התמדה', description: '30 ימים ברצף', value: (d) => d.bestStreak, goal: 30 },
  { id: 'exercises-100', emoji: '💪', title: 'מתאמנים ברצינות', description: '100 תרגילים', value: (d) => d.totalExercises, goal: 100 },
  { id: 'exercises-500', emoji: '🏋️', title: 'מכונה', description: '500 תרגילים', value: (d) => d.totalExercises, goal: 500 },
  { id: 'xp-1000', emoji: '⭐', title: 'אלף נקודות', description: 'לצבור 1,000 נקודות', value: (d) => d.xp, goal: 1000 },
  { id: 'unit', emoji: '🏆', title: 'יחידה שלמה', description: 'לסיים יחידה שלמה', value: unitsDone, goal: 1 },
  { id: 'memory', emoji: '🧠', title: 'זיכרון של פיל', description: '20 תרגילים שכבר יודעים טוב', value: (d) => reviewStats(d).strong, goal: 20 },
];

export function isUnlocked(a: Achievement, data: LearnerData): boolean {
  return a.value(data) >= a.goal;
}

// המזהים של כל ההישגים שכבר נפתחו
export function unlockedIds(data: LearnerData): string[] {
  return achievements.filter((a) => isUnlocked(a, data)).map((a) => a.id);
}
