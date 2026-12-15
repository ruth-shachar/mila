// סוגי הנתונים של תוכן השיעורים.
// כל שיעור חדש שנכתוב חייב להתאים לצורה הזו, ו-TypeScript יתריע אם שכחנו משהו.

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
