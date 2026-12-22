import type { UnitContent } from '../types';
import { lesson as l1 } from '../lessons/b2-u3-l1';
import { lesson as l2 } from '../lessons/b2-u3-l2';
import { lesson as l3 } from '../lessons/b2-u3-l3';
import { lesson as l4 } from '../lessons/b2-u3-l4';

// רמה B2, יחידה 3. בסיפור: נועה מגישה מועמדות להתמחות בעיתון בלונדון, ומתראיינת אצל מרטין.
export const unit: UnitContent = {
  id: 'b2-u3',
  level: 'B2',
  number: 3,
  title: 'ראיון לעבודה',
  goal: 'לספר על ניסיון שנמשך עד היום, לשאול בנימוס בראיון, לנחש מה קורה ולהשתמש בביטויים מעולם העבודה',
  lessons: [l1, l2, l3, l4],
};
