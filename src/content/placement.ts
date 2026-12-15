import type { ChoiceExercise, FillExercise, Level } from './types';

// שאלה במבחן המיון: תרגיל רגיל (בחירה או השלמה) + לאיזו רמה הוא שייך
export type PlacementQuestion = { level: Level; exercise: ChoiceExercise | FillExercise };

// 12 שאלות: 4 לכל רמה, מהקל לקשה.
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
];

// הרמה לפי התוצאות: עוברים רמה אם עונים נכון על 3 מתוך 4 לפחות.
// מי שעבר את A1 ואת A2 מתחיל ב-B1.
export function getPlacementLevel(correctByLevel: Record<Level, number>): Level {
  if (correctByLevel.A1 < 3) return 'A1';
  if (correctByLevel.A2 < 3) return 'A2';
  return 'B1';
}
