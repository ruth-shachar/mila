import type { UnitContent } from '../types';
import { lesson as l1 } from '../lessons/a2-u1-l1';
import { lesson as l2 } from '../lessons/a2-u1-l2';
import { lesson as l3 } from '../lessons/a2-u1-l3';
import { lesson as l4 } from '../lessons/a2-u1-l4';

// רמה A2, יחידה 1. בסיפור: נועה מתחילה ללמוד בבית ספר בלונדון.
export const unit: UnitContent = {
  id: 'a2-u1',
  level: 'A2',
  number: 1,
  title: 'בית ספר חדש',
  goal: 'לתאר את סדר היום, לספר מה עשיתי אתמול ולהגיד מה אני לא אוהב/ת',
  lessons: [l1, l2, l3, l4],
};
