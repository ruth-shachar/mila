import type { LessonContent, UnitContent } from './types';
import { unit as a1u1 } from './units/a1-u1';

// "ספרייה" של כל התוכן: רמות ← יחידות ← שיעורים ← תרגילים.
// יחידה חדשה = קובץ חדש בתיקייה units + שורה אחת כאן.
// שיעור חדש = קובץ חדש בתיקייה lessons + להוסיף אותו לקובץ היחידה שלו.
export const units: UnitContent[] = [a1u1];

// מחזיר יחידה לפי המזהה שלה
export function getUnit(id: string): UnitContent | undefined {
  return units.find((u) => u.id === id);
}

// מחזיר שיעור לפי המזהה שלו, מכל היחידות, או undefined אם עוד לא כתבנו אותו.
export function getLesson(id: string): LessonContent | undefined {
  for (const unit of units) {
    const lesson = unit.lessons.find((l) => l.id === id);
    if (lesson) return lesson;
  }
  return undefined;
}
