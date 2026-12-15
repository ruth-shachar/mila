import type { LessonContent } from './types';
import { lesson as u1l1 } from './lessons/u1-l1';
import { lesson as u1l2 } from './lessons/u1-l2';
import { lesson as u1l3 } from './lessons/u1-l3';

// "ספרייה" של כל השיעורים שכתבנו, לפי המזהה שלהם.
// שיעור חדש = קובץ חדש בתיקייה lessons + שורה אחת כאן.
const lessons: LessonContent[] = [u1l1, u1l2, u1l3];

// מחזיר את השיעור לפי המזהה, או undefined אם עוד לא כתבנו אותו.
export function getLesson(id: string): LessonContent | undefined {
  return lessons.find((l) => l.id === id);
}
