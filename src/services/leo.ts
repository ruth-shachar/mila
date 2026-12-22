import { units } from '../content';
import type { LearnerData } from './progress';

// הפריטים של ליאו: אביזרים שנפתחים כשמגיעים ליעדים, ואפשר להלביש אותו בהם.
// כמו בהישגים, הכול מחושב מהנתונים שכבר נשמרים: value = כמה יש, goal = כמה צריך.

export type LeoSlot = 'head' | 'face' | 'neck' | 'hand';

export type LeoItem = {
  id: string;
  emoji: string;
  title: string;
  slot: LeoSlot;
  description: string; // איך פותחים
  value: (d: LearnerData) => number;
  goal: number;
};

export const SLOT_NAMES: Record<LeoSlot, string> = { head: '🎩 על הראש', face: '👓 על הפנים', neck: '🧣 על הצוואר', hand: '🖐️ ביד' };

const unitsDone = (d: LearnerData) => units.filter((u) => u.lessons.every((l) => d.completedLessonIds.includes(l.id))).length;
const countPrefix = (d: LearnerData, prefix: string) => d.completedLessonIds.filter((id) => id.startsWith(prefix)).length;

export const leoItems: LeoItem[] = [
  { id: 'cap', emoji: '🧢', title: 'כובע מצחייה', slot: 'head', description: 'לסיים שיעור ראשון', value: (d) => d.completedLessonIds.length, goal: 1 },
  { id: 'scarf', emoji: '🧣', title: 'צעיף חורפי', slot: 'neck', description: '3 ימים ברצף', value: (d) => d.bestStreak, goal: 3 },
  { id: 'headphones', emoji: '🎧', title: 'אוזניות', slot: 'hand', description: 'להאזין לפודקאסט אחד', value: (d) => countPrefix(d, 'pod-'), goal: 1 },
  { id: 'glasses', emoji: '👓', title: 'משקפי קריאה', slot: 'face', description: 'לקרוא 3 סיפורים', value: (d) => countPrefix(d, 'story-'), goal: 3 },
  { id: 'bow', emoji: '🎀', title: 'פפיון', slot: 'neck', description: '100 תרגילים', value: (d) => d.totalExercises, goal: 100 },
  { id: 'tophat', emoji: '🎩', title: 'מגבעת', slot: 'head', description: '7 ימים ברצף', value: (d) => d.bestStreak, goal: 7 },
  { id: 'gamepad', emoji: '🎮', title: 'שלט משחקים', slot: 'hand', description: 'לשחק ב-5 משחקים שונים', value: (d) => Object.keys(d.gameBests).length, goal: 5 },
  { id: 'sunglasses', emoji: '🕶️', title: 'משקפי שמש', slot: 'face', description: '5 שיעורים בלי טעויות', value: (d) => d.perfectLessons, goal: 5 },
  { id: 'gradcap', emoji: '🎓', title: 'כובע סיום', slot: 'head', description: 'לסיים יחידה שלמה', value: unitsDone, goal: 1 },
  { id: 'medal', emoji: '🏅', title: 'מדליה', slot: 'neck', description: 'לצבור 1,000 נקודות', value: (d) => d.xp, goal: 1000 },
  { id: 'books', emoji: '📚', title: 'ערימת ספרים', slot: 'hand', description: 'לסיים 20 שיעורים', value: (d) => d.completedLessonIds.length, goal: 20 },
  { id: 'crown', emoji: '👑', title: 'כתר', slot: 'head', description: '30 ימים ברצף', value: (d) => d.bestStreak, goal: 30 },
];

export const isItemUnlocked = (item: LeoItem, d: LearnerData) => item.value(d) >= item.goal;

// פריטים שנפתחו אבל עוד לא ראו אותם (בשביל "✨ פריט חדש")
export function newLeoItems(d: LearnerData): LeoItem[] {
  return leoItems.filter((i) => isItemUnlocked(i, d) && !d.leoSeen.includes(i.id));
}

// מה ליאו לובש עכשיו (רק פריטים שבאמת נפתחו)
export function wornItems(d: LearnerData): Partial<Record<LeoSlot, string>> {
  const worn: Partial<Record<LeoSlot, string>> = {};
  for (const [slot, id] of Object.entries(d.leoItems) as [LeoSlot, string][]) {
    const item = leoItems.find((i) => i.id === id);
    if (item && isItemUnlocked(item, d)) worn[slot] = item.emoji;
  }
  return worn;
}
