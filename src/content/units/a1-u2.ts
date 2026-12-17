import type { UnitContent } from '../types';
import { lesson as l1 } from '../lessons/a1-u2-l1';
import { lesson as l2 } from '../lessons/a1-u2-l2';
import { lesson as l3 } from '../lessons/a1-u2-l3';
import { lesson as l4 } from '../lessons/a1-u2-l4';
import { lesson as l5 } from '../lessons/a1-u2-l5';

// רמה A1, יחידה 2. בסיפור: נועה מציגה את המשפחה שלה (אמא, אבא ואיתי) ומזמינה את סאם וסבתא רות לארוחת שישי.
export const unit: UnitContent = {
  id: 'a1-u2',
  level: 'A1',
  number: 2,
  title: 'המשפחה של נועה',
  goal: 'להציג את המשפחה שלי, להגיד של מי משהו, ולתאר איך אנשים נראים',
  lessons: [l1, l2, l3, l4, l5],
};
