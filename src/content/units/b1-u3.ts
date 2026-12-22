import type { UnitContent } from '../types';
import { lesson as l1 } from '../lessons/b1-u3-l1';
import { lesson as l2 } from '../lessons/b1-u3-l2';
import { lesson as l3 } from '../lessons/b1-u3-l3';
import { lesson as l4 } from '../lessons/b1-u3-l4';

// רמה B1, יחידה 3. בסיפור: נועה התקבלה לאוניברסיטה באדינבורו, ומתלבטת אם לעזוב את בית הקפה.
export const unit: UnitContent = {
  id: 'b1-u3',
  level: 'B1',
  number: 3,
  title: 'החלטות גדולות',
  goal: 'לספר מה כבר קרה ומה עוד לא, לתת ולבקש עצות, לשקול בעד ונגד ולהבטיח הבטחות',
  lessons: [l1, l2, l3, l4],
};
