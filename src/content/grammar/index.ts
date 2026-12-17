import type { Level, LessonContent } from '../types';
import { a1Grammar } from './a1';
import { a2Grammar } from './a2';
import { b1Grammar } from './b1';
import { b2Grammar } from './b2';
import { c1Grammar } from './c1';

// קורס הדקדוק: נושאים לכל רמה, מהבסיס ועד רמה גבוהה.
// כל נושא הוא שיעור רגיל (טיפ + תרגילים), ונפתח במסך השיעור הרגיל.
export const grammarByLevel: Record<Level, LessonContent[]> = {
  A1: a1Grammar,
  A2: a2Grammar,
  B1: b1Grammar,
  B2: b2Grammar,
  C1: c1Grammar,
};

export const allGrammar: LessonContent[] = Object.values(grammarByLevel).flat();

export function grammarFor(level: Level): LessonContent[] {
  return grammarByLevel[level];
}
