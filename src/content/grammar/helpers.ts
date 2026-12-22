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

// איזה משפט כתוב נכון? (לכתיב, אותיות גדולות וסימני פיסוק). word = התרגום בעברית
export const which = (he: string, options: string[], correctIndex: number): Draft => ({
  type: 'choice',
  prompt: 'איזה משפט כתוב נכון?',
  word: he,
  options,
  correctIndex,
});

// כתיבה: מקלידים את המשפט באנגלית (אפשר כמה תשובות נכונות)
export const write = (he: string, answers: string | string[], hint?: string): Draft => ({
  type: 'write',
  prompt: 'כתבו את המשפט באנגלית',
  sentence: he,
  answers: Array.isArray(answers) ? answers : [answers],
  hint,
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
  const questions = exercises.map((e, i) => ({ ...e, id: `${id}-e${i + 1}` }) as Exercise);
  // במקום הסבר ארוך אחד בהתחלה: לומדים נקודה, מתרגלים אותה, ואז הנקודה הבאה.
  // כל נקודה בטיפ הופכת לכרטיס הסבר, והתרגילים מתחלקים ביניהם.
  const points = lessonTip.points;
  const perCard = Math.max(1, Math.ceil(questions.length / points.length));
  const steps: Exercise[] = [];
  points.forEach((point, i) => {
    steps.push({
      type: 'learn',
      id: `${id}-l${i + 1}`,
      title: i === 0 ? lessonTip.title : 'ועוד נקודה חשובה',
      emoji: i === 0 ? '📘' : undefined,
      text: point.text,
      example: point.example,
      // הדוגמאות המלאות מופיעות בכרטיס האחרון, כסיכום
      examples: i === points.length - 1 ? lessonTip.examples : undefined,
    });
    steps.push(...questions.slice(i * perCard, (i + 1) * perCard));
  });
  steps.push(...questions.slice(points.length * perCard));
  return { id, title, subtitle, exercises: steps };
}
