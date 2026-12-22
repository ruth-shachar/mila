import { LEVELS, type Level } from '../types';
import { a1Topics } from './a1';
import { a2Topics } from './a2';
import { b1Topics } from './b1';
import { b2Topics } from './b2';
import { c1Topics } from './c1';
import { b2MoreTopics } from './b2-more';
import { c1MoreTopics } from './c1-more';
import type { BankTopic } from './types';

export type { BankTopic } from './types';

// כל הנושאים בבנק. רמה חדשה = קובץ חדש (למשל a2.ts) + להוסיף אותו כאן.
export const bankTopics: BankTopic[] = [...a1Topics, ...a2Topics, ...b1Topics, ...b2Topics, ...b2MoreTopics, ...c1Topics, ...c1MoreTopics];


// הנושאים שמתאימים לרמה: הרמה עצמה וכל הרמות שלפניה
export function topicsUpTo(level: Level): BankTopic[] {
  const max = LEVELS.indexOf(level);
  return bankTopics.filter((t) => LEVELS.indexOf(t.level) <= max);
}
