import { shuffleExercise } from './shuffleAnswers';
import { LEVELS, type ChoiceExercise, type FillExercise, type Level } from './types';

// שאלה במבחן המיון: תרגיל רגיל (בחירה או השלמה) + לאיזו רמה הוא שייך
export type PlacementQuestion = { level: Level; exercise: ChoiceExercise | FillExercise };

// 20 שאלות: 4 לכל רמה, מ-A1 ועד C1.
export const placementQuestions: PlacementQuestion[] = [
  // ---------- A1 ----------
  {
    level: 'A1',
    exercise: {
      type: 'choice', id: 'p1', prompt: 'מה הפירוש בעברית?', word: 'Good morning',
      options: ['לילה טוב', 'בוקר טוב', 'להתראות', 'תודה'], correctIndex: 1,
    },
  },
  {
    level: 'A1',
    exercise: {
      type: 'fill', id: 'p2', prompt: 'השלימו את המשפט', sentence: 'I ___ from Israel.',
      options: ['am', 'is', 'are'], correctIndex: 0,
    },
  },
  {
    level: 'A1',
    exercise: {
      type: 'choice', id: 'p3', prompt: 'איך אומרים באנגלית?', word: 'כלב אדום',
      options: ['a dog red', 'a red dog', 'red a dog', 'the dog is'], correctIndex: 1,
    },
  },
  {
    level: 'A1',
    exercise: {
      type: 'fill', id: 'p4', prompt: 'השלימו את המשפט', sentence: 'She ___ ten years old.',
      options: ['am', 'are', 'is'], correctIndex: 2,
    },
  },
  // ---------- A2 ----------
  {
    level: 'A2',
    exercise: {
      type: 'fill', id: 'p5', prompt: 'השלימו את המשפט', sentence: 'Yesterday we ___ to the beach.',
      options: ['go', 'went', 'gone'], correctIndex: 1,
    },
  },
  {
    level: 'A2',
    exercise: {
      type: 'fill', id: 'p6', prompt: 'השלימו את המשפט', sentence: 'He ___ like coffee.',
      options: ["don't", "doesn't", "isn't"], correctIndex: 1,
    },
  },
  {
    level: 'A2',
    exercise: {
      type: 'fill', id: 'p7', prompt: 'השלימו את המשפט', sentence: '___ you see the movie last night?',
      options: ['Do', 'Were', 'Did'], correctIndex: 2,
    },
  },
  {
    level: 'A2',
    exercise: {
      type: 'choice', id: 'p8', prompt: 'מה הפירוש בעברית?', word: 'I usually wake up early.',
      options: [
        'התעוררתי מוקדם היום.',
        'אני בדרך כלל מתעורר/ת מוקדם.',
        'אני אף פעם לא מתעורר/ת מוקדם.',
        'אני תמיד מאחר/ת.',
      ],
      correctIndex: 1,
    },
  },
  // ---------- B1 ----------
  {
    level: 'B1',
    exercise: {
      type: 'fill', id: 'p9', prompt: 'השלימו את המשפט', sentence: 'I have lived here ___ 2020.',
      options: ['for', 'since', 'from'], correctIndex: 1,
    },
  },
  {
    level: 'B1',
    exercise: {
      type: 'fill', id: 'p10', prompt: 'השלימו את המשפט', sentence: 'If it ___ tomorrow, we will stay at home.',
      options: ['rains', 'will rain', 'rained'], correctIndex: 0,
    },
  },
  {
    level: 'B1',
    exercise: {
      type: 'fill', id: 'p11', prompt: 'השלימו את המשפט', sentence: 'Have you ever ___ to Paris?',
      options: ['went', 'go', 'been'], correctIndex: 2,
    },
  },
  {
    level: 'B1',
    exercise: {
      type: 'fill', id: 'p12', prompt: 'השלימו את המשפט', sentence: 'You should ___ more water.',
      options: ['drink', 'to drink', 'drinking'], correctIndex: 0,
    },
  },
  // ---------- B2 ----------
  {
    level: 'B2',
    exercise: {
      type: 'fill', id: 'p13', prompt: 'השלימו את המשפט', sentence: 'If I ___ you, I would talk to her.',
      options: ['am', 'were', 'will be'], correctIndex: 1,
    },
  },
  {
    level: 'B2',
    exercise: {
      type: 'fill', id: 'p14', prompt: 'השלימו את המשפט', sentence: 'The museum ___ built in 1850.',
      options: ['is', 'was', 'has'], correctIndex: 1,
    },
  },
  {
    level: 'B2',
    exercise: {
      type: 'fill', id: 'p15', prompt: 'השלימו את המשפט', sentence: '"I will come later." → She said she ___ come later.',
      options: ['will', 'would', 'can'], correctIndex: 1,
    },
  },
  {
    level: 'B2',
    exercise: {
      type: 'fill', id: 'p16', prompt: 'השלימו את המשפט', sentence: 'If we had left earlier, we ___ missed the train.',
      options: ["wouldn't have", "didn't", "won't"], correctIndex: 0,
    },
  },
  // ---------- C1 ----------
  {
    level: 'C1',
    exercise: {
      type: 'fill', id: 'p17', prompt: 'השלימו את המשפט', sentence: 'Never ___ I seen such a mess!',
      options: ['have', 'did', 'was'], correctIndex: 0,
    },
  },
  {
    level: 'C1',
    exercise: {
      type: 'fill', id: 'p18', prompt: 'השלימו את המשפט', sentence: "My keys aren't here. Someone ___ have taken them by mistake.",
      options: ['must', 'should', 'would'], correctIndex: 0,
    },
  },
  {
    level: 'C1',
    exercise: {
      type: 'fill', id: 'p19', prompt: 'השלימו את המשפט', sentence: 'I wish I ___ to her yesterday.',
      options: ['talked', 'had talked', 'have talked'], correctIndex: 1,
    },
  },
  {
    level: 'C1',
    exercise: {
      type: 'choice', id: 'p20', prompt: 'מה הפירוש בעברית?', word: 'It was Sam who told me.',
      options: ['סאם אמר לי שזה היה.', 'זה היה סאם שסיפר לי.', 'סאם יספר לי.', 'לא סאם סיפר לי.'], correctIndex: 1,
    },
  },
];

// ---------- מבחן מסתגל ----------
// בודקים רמה אחת בכל פעם (4 שאלות). עוברים רמה אם עונים נכון על 3 לפחות.
// מתחילים מהרמה שהלומד/ת סימן/ה, עולים כל עוד מצליחים,
// ואם נכשלים מאוד (1 או פחות) ברמה הראשונה, יורדים לבדוק את הרמה שמתחת.
export const PASS_SCORE = 3;

// התשובות מעורבבות, כדי שהתשובה הנכונה לא תהיה תמיד באותו מקום
export function questionsFor(level: Level): PlacementQuestion[] {
  return placementQuestions
    .filter((q) => q.level === level)
    .map((q) => ({ ...q, exercise: shuffleExercise(q.exercise) as ChoiceExercise | FillExercise }));
}

// הרמה המומלצת: הרמה הגבוהה ביותר שעברו (3 מתוך 4 לפחות).
// לא עברו אף רמה: הרמה הכי נמוכה (A1), ממנה מתחילים.
export function recommendedLevel(scores: Partial<Record<Level, number>>): Level {
  const passed = LEVELS.filter((l) => (scores[l] ?? -1) >= PASS_SCORE);
  return passed.length ? passed[passed.length - 1] : LEVELS[0];
}

// scores = כמה נכונות בכל רמה שנבדקה. current = הרמה שסיימו עכשיו.
// מחזיר את הרמה הבאה לבדיקה, או את התוצאה הסופית.
// עברו: עולים לבדוק את הרמה שמעל (אם עוד לא נבדקה).
// נכשלו: אם עוד לא עברו אף רמה מתחת, יורדים לבדוק את הרמה שמתחת.
// התוצאה תמיד רמה שעברו בפועל, ולא רמה שנכשלו בה.
export function nextStep(
  scores: Partial<Record<Level, number>>,
  current: Level,
): { test: Level } | { result: Level } {
  const i = LEVELS.indexOf(current);
  const score = scores[current] ?? 0;
  if (score >= PASS_SCORE) {
    const up = LEVELS[i + 1];
    if (up && scores[up] === undefined) return { test: up };
    return { result: recommendedLevel(scores) };
  }
  const down = LEVELS[i - 1];
  const passedBelow = LEVELS.slice(0, i).some((l) => (scores[l] ?? -1) >= PASS_SCORE);
  if (down && scores[down] === undefined && !passedBelow) return { test: down };
  return { result: recommendedLevel(scores) };
}
