// תרגיל בחירה: שאלה, כמה תשובות, ואיזו מהן נכונה.
export type ChoiceExercise = {
  id: string;
  prompt: string; // ההוראה, למשל "איך אומרים באנגלית?"
  word: string; // המילה שמתרגמים
  options: string[]; // התשובות לבחירה
  correctIndex: number; // המיקום של התשובה הנכונה ברשימה (מתחיל מ-0)
};

// תרגיל דוגמה אחד, עד שיהיה לנו מנוע שיעורים (שלב 2).
export const sampleExercise: ChoiceExercise = {
  id: 'u1-l1-e1',
  prompt: 'איך אומרים באנגלית?',
  word: 'שלום',
  options: ['Thank you', 'Hello', 'Goodbye', 'Please'],
  correctIndex: 1, // Hello
};
