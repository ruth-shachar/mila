import { levelBelow, type Exercise, type Level, type LessonContent, type UnitContent } from './types';
import { allGrammar } from './grammar';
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

// יחידת הסיפור שבה מתחילים ברמה מסוימת: הראשונה ברמה, ואם עוד אין יחידות ברמה הזו
// (למשל B2), היחידה האחרונה שיש מתחתיה
export function storyUnitFor(level: Level): UnitContent {
  const atLevel = units.find((u) => u.level === level);
  if (atLevel) return atLevel;
  const below = units.filter((u) => levelBelow(u.level, level));
  return below[below.length - 1] ?? units[0];
}

// מחזיר שיעור לפי המזהה שלו, מכל היחידות, או undefined אם עוד לא כתבנו אותו.
export function getLesson(id: string): LessonContent | undefined {
  for (const unit of units) {
    const lesson = unit.lessons.find((l) => l.id === id);
    if (lesson) return lesson;
  }
  // גם נושאי הדקדוק הם שיעורים
  return allGrammar.find((l) => l.id === id);
}

// מחזיר תרגיל לפי המזהה שלו, מכל השיעורים (משמש את מסך החזרה)
export function getExercise(id: string): Exercise | undefined {
  for (const lesson of [...units.flatMap((u) => u.lessons), ...allGrammar]) {
    const exercise = lesson.exercises.find((e) => e.id === id);
    if (exercise) return exercise;
  }
  return undefined;
}
