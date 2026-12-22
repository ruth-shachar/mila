import type { Level, LessonContent } from '../types';
import { a1Grammar } from './a1';
import { a2Grammar } from './a2';
import { b1Grammar } from './b1';
import { b2Grammar } from './b2';
import { c1Grammar } from './c1';
import { extraGrammar } from './extra';

// קורס הדקדוק: נושאים לכל רמה, מהבסיס ועד רמה גבוהה.
// כל נושא הוא שיעור רגיל (טיפ + תרגילים), ונפתח במסך השיעור הרגיל.
export const grammarByLevel: Record<Level, LessonContent[]> = {
  A1: [...a1Grammar, ...extraGrammar.A1],
  A2: [...a2Grammar, ...extraGrammar.A2],
  B1: [...b1Grammar, ...extraGrammar.B1],
  B2: [...b2Grammar, ...extraGrammar.B2],
  C1: [...c1Grammar, ...extraGrammar.C1],
};

export const allGrammar: LessonContent[] = Object.values(grammarByLevel).flat();

export function grammarFor(level: Level): LessonContent[] {
  return grammarByLevel[level];
}
