import { units } from '../content';
import { testIdFor } from '../content/tests';
import type { Level } from '../content/types';
import type { LearnerData } from './progress';

// תעודות: תעודה על רמה מתקבלת כשעוברים את מבחני כל היחידות ברמה.
export function certificateStatus(data: LearnerData, level: Level) {
  const levelUnits = units.filter((u) => u.level === level);
  const passed = levelUnits.filter((u) => data.completedLessonIds.includes(testIdFor(u.id))).length;
  return { passed, total: levelUnits.length, earned: levelUnits.length > 0 && passed === levelUnits.length };
}
