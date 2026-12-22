import type { UnitContent } from '../types';
import { lesson as l1 } from '../lessons/a2-u3-l1';
import { lesson as l2 } from '../lessons/a2-u3-l2';
import { lesson as l3 } from '../lessons/a2-u3-l3';
import { lesson as l4 } from '../lessons/a2-u3-l4';

// רמה A2, יחידה 3. בסיפור: נועה וסבתא רות מתכננות מסיבת הפתעה ליום ההולדת של סאם.
export const unit: UnitContent = {
  id: 'a2-u3',
  level: 'A2',
  number: 3,
  title: 'יום הולדת לסאם',
  goal: 'לדבר על תוכניות, להזמין ולסרב בנימוס, להשוות בין דברים ולספר מה קרה',
  lessons: [l1, l2, l3, l4],
};
