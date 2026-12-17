import type { Exercise, Level, LessonContent, UnitContent } from './types';
import { unit as a1u1 } from './units/a1-u1';
import { unit as a1u2 } from './units/a1-u2';
import { unit as a1u3 } from './units/a1-u3';
import { unit as a2u1 } from './units/a2-u1';
import { unit as b1u1 } from './units/b1-u1';

// "ספרייה" של כל התוכן: רמות ← יחידות ← שיעורים ← תרגילים.
// יחידה חדשה = קובץ חדש בתיקייה units + שורה אחת כאן (לפי הסדר).
// שיעור חדש = קובץ חדש בתיקייה lessons + להוסיף אותו לקובץ היחידה שלו.
export const units: UnitContent[] = [a1u1, a1u2, a1u3, a2u1, b1u1];

// מחזיר יחידה לפי המזהה שלה
export function getUnit(id: string): UnitContent | undefined {
  return units.find((u) => u.id === id);
}

// היחידה הראשונה ברמה מסוימת (לשם מגיעים אחרי מבחן המיון)
export function getFirstUnitOfLevel(level: Level): UnitContent {
  return units.find((u) => u.level === level) ?? units[0];
}

// מחזיר שיעור לפי המזהה שלו, מכל היחידות, או undefined אם עוד לא כתבנו אותו.
export function getLesson(id: string): LessonContent | undefined {
  for (const unit of units) {
    const lesson = unit.lessons.find((l) => l.id === id);
    if (lesson) return lesson;
  }
  return undefined;
}

// מחזיר תרגיל לפי המזהה שלו, מכל השיעורים (משמש את מסך החזרה)
export function getExercise(id: string): Exercise | undefined {
  for (const unit of units) {
    for (const lesson of unit.lessons) {
      const exercise = lesson.exercises.find((e) => e.id === id);
      if (exercise) return exercise;
    }
  }
  return undefined;
}
