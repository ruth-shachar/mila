import type { UnitContent } from '../types';
import { lesson as l1 } from '../lessons/a2-u2-l1';
import { lesson as l2 } from '../lessons/a2-u2-l2';
import { lesson as l3 } from '../lessons/a2-u2-l3';
import { lesson as l4 } from '../lessons/a2-u2-l4';
import { lesson as l5 } from '../lessons/a2-u2-l5';

// רמה A2, יחידה 2. בסיפור: יום בשוק עם סבתא רות, סאם עובד בדוכן פירות, וארוחה גדולה בערב.
export const unit: UnitContent = {
  id: 'a2-u2',
  level: 'A2',
  number: 2,
  title: 'קניות בשוק',
  goal: 'לקנות בחנות ובשוק, לשאול על מחירים, להשוות ולבקש בנימוס',
  lessons: [l1, l2, l3, l4, l5],
};
