import type { Level } from '../types';
import { a1Topics } from './a1';
import { a2Topics } from './a2';
import { b1Topics } from './b1';
import type { BankTopic } from './types';

export type { BankTopic } from './types';

// כל הנושאים בבנק. רמה חדשה = קובץ חדש (למשל a2.ts) + להוסיף אותו כאן.
export const bankTopics: BankTopic[] = [...a1Topics, ...a2Topics, ...b1Topics];

const order: Level[] = ['A1', 'A2', 'B1'];

// הנושאים שמתאימים לרמה: הרמה עצמה וכל הרמות שלפניה
export function topicsUpTo(level: Level): BankTopic[] {
  const max = order.indexOf(level);
  return bankTopics.filter((t) => order.indexOf(t.level) <= max);
}
