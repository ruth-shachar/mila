import type { Exercise, LessonContent, LessonTip } from '../types';

// עזרים לכתיבת נושאי דקדוק בקצרה. כל נושא = שיעור רגיל (טיפ + תרגילים),
// והמזהים של התרגילים נוצרים לבד: g-a1-be-e1, g-a1-be-e2...

// תרגיל בלי מזהה (המזהה יתווסף לבד)
type NoId<T> = T extends unknown ? Omit<T, 'id'> : never;
type Draft = NoId<Exercise>;

// טיפ: כותרת, נקודות [הסבר, דוגמה] ודוגמאות [אנגלית, עברית]
export function tip(title: string, points: [string, string?][], examples: [string, string][]): LessonTip {
  return {
    title,
    points: points.map(([text, example]) => (example ? { text, example } : { text })),
    examples: examples.map(([en, he]) => ({ en, he })),
  };
}

// השלמת משפט (עם תרגום ותמיד עם הסבר קצר)
export const fill = (
  sentence: string,
  translation: string,
  options: string[],
  correctIndex: number,
  explanation: string,
): Draft => ({ type: 'fill', prompt: 'השלימו את המשפט', sentence, translation, options, correctIndex, explanation });

// בחירה: משפט בעברית, ובוחרים איך אומרים אותו נכון באנגלית
export const choose = (he: string, options: string[], correctIndex: number): Draft => ({
  type: 'choice',
  prompt: 'איך אומרים באנגלית?',
  word: he,
  options,
  correctIndex,
});

// בניית משפט מהמילים
export const order = (he: string, en: string, extras?: string[]): Draft => ({
  type: 'order',
  prompt: 'בנו את המשפט באנגלית',
  sentence: he,
  answer: en.split(' '),
  extras,
});

// האזנה: שומעים משפט ובוחרים מה שמעו
export const listen = (audio: string, options: string[], correctIndex: number): Draft => ({
  type: 'listen',
  prompt: 'הקשיבו ובחרו מה שמעתם',
  audio,
  options,
  correctIndex,
});

// אמירה בקול
export const speak = (sentence: string, translation: string): Draft => ({
  type: 'speak',
  prompt: 'הקריאו את המשפט בקול',
  sentence,
  translation,
});

// נושא דקדוק שלם
export function topic(
  id: string,
  title: string,
  subtitle: string,
  lessonTip: LessonTip,
  exercises: Draft[],
): LessonContent {
  return {
    id,
    title,
    subtitle,
    tip: lessonTip,
    exercises: exercises.map((e, i) => ({ ...e, id: `${id}-e${i + 1}` }) as Exercise),
  };
}
