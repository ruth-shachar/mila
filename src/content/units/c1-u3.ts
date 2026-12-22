import type { UnitContent } from '../types';
import { lesson as l1 } from '../lessons/c1-u3-l1';
import { lesson as l2 } from '../lessons/c1-u3-l2';
import { lesson as l3 } from '../lessons/c1-u3-l3';
import { lesson as l4 } from '../lessons/c1-u3-l4';

// רמה C1, יחידה 3. בסיפור: הספרייה נפתחת מחדש, ונועה נואמת בטקס מול כל השכונה.
export const unit: UnitContent = {
  id: 'c1-u3',
  level: 'C1',
  number: 3,
  title: 'נאום',
  goal: 'לכתוב ולשאת נאום משכנע, להדגיש רגשות, לדבר בסגנון רשמי ולנהל שיחת חולין אחרי אירוע',
  lessons: [l1, l2, l3, l4],
};
