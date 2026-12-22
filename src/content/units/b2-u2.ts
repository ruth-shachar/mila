import type { UnitContent } from '../types';
import { lesson as l1 } from '../lessons/b2-u2-l1';
import { lesson as l2 } from '../lessons/b2-u2-l2';
import { lesson as l3 } from '../lessons/b2-u2-l3';
import { lesson as l4 } from '../lessons/b2-u2-l4';

// רמה B2, יחידה 2. בסיפור: נועה ופרייה בתחרות הדיבייט, מהאיחור לאימון הראשון ועד הגמר הארצי.
export const unit: UnitContent = {
  id: 'b2-u2',
  level: 'B2',
  number: 2,
  title: 'ויכוח בכיתה',
  goal: 'לספר מה קרה לפני משהו אחר, לדבר על מה שהיה יכול לקרות, ולהתווכח בצורה משכנעת ומנומסת',
  lessons: [l1, l2, l3, l4],
};
