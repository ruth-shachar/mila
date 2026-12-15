import type { Level } from '../types';
import { a1Topics } from './a1';
import type { BankTopic } from './types';

export type { BankTopic } from './types';

// כל הנושאים בבנק. רמה חדשה = קובץ חדש (למשל a2.ts) + להוסיף אותו כאן.
export const bankTopics: BankTopic[] = [...a1Topics];

const order: Level[] = ['A1', 'A2', 'B1'];

// הנושאים שמתאימים לרמה: הרמה עצמה וכל הרמות שלפניה
export function topicsUpTo(level: Level): BankTopic[] {
  const max = order.indexOf(level);
  return bankTopics.filter((t) => order.indexOf(t.level) <= max);
}
