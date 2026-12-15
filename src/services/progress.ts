import type { UnitContent } from '../content/types';

// מצבים אפשריים של שיעור עבור המשתמש
export type LessonStatus = 'done' | 'current' | 'locked';

// מחשב את המצב של כל שיעור ביחידה לפי השיעורים שהמשתמש כבר סיים:
// done = סיים, current = השיעור הראשון שעוד לא סיים, locked = כל השאר.
// התוכן (מה יש בשיעור) וההתקדמות (מה המשתמש עשה) נשמרים בנפרד.
export function getLessonStatuses(
  unit: UnitContent,
  completedLessonIds: string[],
): Record<string, LessonStatus> {
  const statuses: Record<string, LessonStatus> = {};
  let foundCurrent = false;
  for (const lesson of unit.lessons) {
    if (completedLessonIds.includes(lesson.id)) {
      statuses[lesson.id] = 'done';
    } else if (!foundCurrent) {
      statuses[lesson.id] = 'current';
      foundCurrent = true;
    } else {
      statuses[lesson.id] = 'locked';
    }
  }
  return statuses;
}
