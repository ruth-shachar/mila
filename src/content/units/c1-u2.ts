import type { UnitContent } from '../types';
import { lesson as l1 } from '../lessons/c1-u2-l1';
import { lesson as l2 } from '../lessons/c1-u2-l2';
import { lesson as l3 } from '../lessons/c1-u2-l3';
import { lesson as l4 } from '../lessons/c1-u2-l4';

// רמה C1, יחידה 2. בסיפור: יזם רוצה להפוך את הספרייה השכונתית לדירות יוקרה, ונועה חוקרת.
export const unit: UnitContent = {
  id: 'c1-u2',
  level: 'C1',
  number: 2,
  title: 'הכתבה הגדולה',
  goal: 'לדווח במדויק מה אנשים אמרו, לכתוב בזהירות ובסגנון רשמי, ולדבר על "מה היה קורה אילו"',
  lessons: [l1, l2, l3, l4],
};
