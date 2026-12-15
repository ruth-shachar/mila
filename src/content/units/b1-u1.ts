import type { UnitContent } from '../types';
import { lesson as l1 } from '../lessons/b1-u1-l1';
import { lesson as l2 } from '../lessons/b1-u1-l2';
import { lesson as l3 } from '../lessons/b1-u1-l3';
import { lesson as l4 } from '../lessons/b1-u1-l4';

// רמה B1, יחידה 1. בסיפור: נועה מתחילה לעבוד ב-The Corner Café.
export const unit: UnitContent = {
  id: 'b1-u1',
  level: 'B1',
  number: 1,
  title: 'עבודה ראשונה',
  goal: 'לדבר על ניסיון, לפנות בנימוס ללקוחות ולתת עצות',
  lessons: [l1, l2, l3, l4],
};
