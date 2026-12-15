import type { UnitContent } from '../types';
import { lesson as l1 } from '../lessons/u1-l1';
import { lesson as l2 } from '../lessons/u1-l2';
import { lesson as l3 } from '../lessons/u1-l3';
import { lesson as l4 } from '../lessons/u1-l4';
import { lesson as l5 } from '../lessons/u1-l5';

// רמה A1, יחידה 1. בסיפור: נועה עוברת לגור בלונדון ומכירה את סאם, סבתא רות וליאו.
export const unit: UnitContent = {
  id: 'a1-u1',
  level: 'A1',
  number: 1,
  title: 'היכרות ראשונה',
  goal: 'להגיד שלום, להציג את עצמי, לספור עד 10 ולתאר צבעים',
  lessons: [l1, l2, l3, l4, l5], // הסדר כאן = הסדר במסך הבית
};
