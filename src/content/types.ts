// סוגי הנתונים של תוכן השיעורים.
// כל שיעור חדש שנכתוב חייב להתאים לצורה הזו, ו-TypeScript יתריע אם שכחנו משהו.

// תרגיל בחירה: שאלה, כמה תשובות, ואיזו מהן נכונה.
export type ChoiceExercise = {
  type: 'choice'; // סוג התרגיל. ככה המנוע יודע איזה מסך להציג
  id: string;
  prompt: string; // ההוראה, למשל "איך אומרים באנגלית?"
  word: string; // המילה שמתרגמים
  options: string[]; // התשובות לבחירה
  correctIndex: number; // המיקום של התשובה הנכונה ברשימה (מתחיל מ-0)
};

// כל סוגי התרגילים שהמנוע מכיר.
// סוג חדש = טיפוס חדש למעלה + להוסיף אותו כאן עם | ("או").
export type Exercise = ChoiceExercise;

// שיעור = שם + רשימת תרגילים שעוברים עליהם לפי הסדר.
export type LessonContent = {
  id: string;
  title: string;
  exercises: Exercise[];
};

// הטקסט של התשובה הנכונה, להצגה במשוב אחרי הבדיקה.
export function getAnswerText(exercise: Exercise): string {
  switch (exercise.type) {
    case 'choice':
      return exercise.options[exercise.correctIndex];
  }
}
