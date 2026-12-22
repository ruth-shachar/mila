import type { UnitContent } from '../types';
import { lesson as l1 } from '../lessons/b2-u1-l1';
import { lesson as l2 } from '../lessons/b2-u1-l2';
import { lesson as l3 } from '../lessons/b2-u1-l3';
import { lesson as l4 } from '../lessons/b2-u1-l4';

// רמה B2, יחידה 1. בסיפור: נועה מתחילה ללמוד באוניברסיטה באדינבורו, עם השותפה החדשה פרייה.
export const unit: UnitContent = {
  id: 'b2-u1',
  level: 'B2',
  number: 1,
  title: 'שבוע ראשון באוניברסיטה',
  goal: 'לספר מה אחרים אמרו, לדבר על הרגלים מהעבר, לדמיין ולתת עצות, ולהציג בצורה רשמית',
  lessons: [l1, l2, l3, l4],
};
