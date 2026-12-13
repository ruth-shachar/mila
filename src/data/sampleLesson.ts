// תרגיל בחירה: שאלה, כמה תשובות, ואיזו מהן נכונה.
export type ChoiceExercise = {
  id: string;
  prompt: string; // ההוראה, למשל "איך אומרים באנגלית?"
  word: string; // המילה שמתרגמים
  options: string[]; // התשובות לבחירה
  correctIndex: number; // המיקום של התשובה הנכונה ברשימה (מתחיל מ-0)
};

// שיעור = שם + רשימת תרגילים שעוברים עליהם לפי הסדר.
export type LessonContent = {
  id: string;
  title: string;
  exercises: ChoiceExercise[];
};

// שיעור דוגמה, עד שיהיה לנו מנוע שיעורים (שלב 2).
export const sampleLesson: LessonContent = {
  id: 'u1-l1',
  title: 'שלום!',
  exercises: [
    {
      id: 'u1-l1-e1',
      prompt: 'איך אומרים באנגלית?',
      word: 'שלום',
      options: ['Thank you', 'Hello', 'Goodbye', 'Please'],
      correctIndex: 1,
    },
    {
      id: 'u1-l1-e2',
      prompt: 'איך אומרים באנגלית?',
      word: 'להתראות',
      options: ['Goodbye', 'Hello', 'Sorry', 'Yes'],
      correctIndex: 0,
    },
    {
      id: 'u1-l1-e3',
      prompt: 'מה הפירוש בעברית?',
      word: 'Thank you',
      options: ['בבקשה', 'סליחה', 'תודה', 'שלום'],
      correctIndex: 2,
    },
    {
      id: 'u1-l1-e4',
      prompt: 'איך אומרים באנגלית?',
      word: 'בבקשה',
      options: ['Sorry', 'Thank you', 'No', 'Please'],
      correctIndex: 3,
    },
  ],
};
