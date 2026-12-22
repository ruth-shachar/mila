import type { UnitContent } from '../types';
import { lesson as l1 } from '../lessons/b1-u2-l1';
import { lesson as l2 } from '../lessons/b1-u2-l2';
import { lesson as l3 } from '../lessons/b1-u2-l3';
import { lesson as l4 } from '../lessons/b1-u2-l4';

// רמה B1, יחידה 2. בסיפור: שבוע קשה בבית הקפה: תאונה, הזמנה לא נכונה, רעיונות חדשים וסוף טוב.
export const unit: UnitContent = {
  id: 'b1-u2',
  level: 'B1',
  number: 2,
  title: 'בעיה בעבודה',
  goal: 'לספר מה קרה, להתנצל ולהציע פתרון, ולהביע דעה בנימוס',
  lessons: [l1, l2, l3, l4],
};
