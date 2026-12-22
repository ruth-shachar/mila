import type { UnitContent } from '../types';
import { lesson as l1 } from '../lessons/c1-u1-l1';
import { lesson as l2 } from '../lessons/c1-u1-l2';
import { lesson as l3 } from '../lessons/c1-u1-l3';
import { lesson as l4 } from '../lessons/c1-u1-l4';

// רמה C1, יחידה 1. בסיפור: שנים אחר כך, נועה כתבת בעיתון בלונדון, עם העורך מרטין. הכתבה הגדולה: המאפייה שהשכונה הצילה.
export const unit: UnitContent = {
  id: 'c1-u1',
  level: 'C1',
  number: 1,
  title: 'ישיבת מערכת',
  goal: 'להסיק מסקנות על העבר, לבטא חרטות ומשאלות, ולכתוב בעוצמה ובדיוק',
  lessons: [l1, l2, l3, l4],
};
