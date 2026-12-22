import type { UnitContent } from '../types';
import { lesson as l1 } from '../lessons/a1-u4-l1';
import { lesson as l2 } from '../lessons/a1-u4-l2';
import { lesson as l3 } from '../lessons/a1-u4-l3';
import { lesson as l4 } from '../lessons/a1-u4-l4';

// רמה A1, יחידה 4. בסיפור: נועה וסאם נוסעים לבד למרכז לונדון בפעם הראשונה.
export const unit: UnitContent = {
  id: 'a1-u4',
  level: 'A1',
  number: 4,
  title: 'יום בעיר הגדולה',
  goal: 'לשאול איפה משהו נמצא, להבין הסבר דרך, לקנות כרטיס ולהגיד מה השעה',
  lessons: [l1, l2, l3, l4],
};
