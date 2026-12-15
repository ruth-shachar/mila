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

// תרגיל בניית משפט: משפט בעברית, ובונים אותו באנגלית ממילים מעורבבות.
export type OrderExercise = {
  type: 'order';
  id: string;
  prompt: string; // ההוראה, למשל "בנו את המשפט באנגלית"
  sentence: string; // המשפט בעברית
  answer: string[]; // המילים באנגלית, בסדר הנכון
  extras?: string[]; // מילים "מבלבלות" שלא שייכות למשפט (לא חובה)
};

// תרגיל האזנה: שומעים מילה או משפט באנגלית ובוחרים מה שמעו.
export type ListenExercise = {
  type: 'listen';
  id: string;
  prompt: string; // ההוראה, למשל "מה שמעת?"
  audio: string; // הטקסט באנגלית שמושמע
  options: string[]; // התשובות לבחירה
  correctIndex: number; // המיקום של התשובה הנכונה ברשימה (מתחיל מ-0)
};

// תרגיל התאמת זוגות: מחברים כל מילה באנגלית לתרגום שלה בעברית.
export type MatchExercise = {
  type: 'match';
  id: string;
  prompt: string; // ההוראה, למשל "התאימו כל מילה לתרגום שלה"
  pairs: { en: string; he: string }[]; // הזוגות הנכונים (מומלץ 3–5)
};

// תרגיל השלמת משפט: משפט באנגלית עם מקום ריק (___), ובוחרים מה חסר.
export type FillExercise = {
  type: 'fill';
  id: string;
  prompt: string; // ההוראה, למשל "השלימו את המשפט"
  sentence: string; // המשפט באנגלית, עם ___ במקום החסר. למשל "I ___ from Israel."
  translation?: string; // תרגום לעברית, כרמז (לא חובה)
  options: string[]; // המילים לבחירה
  correctIndex: number; // המיקום של התשובה הנכונה ברשימה (מתחיל מ-0)
  explanation?: string; // הסבר קצר בעברית שמופיע אחרי הבדיקה
};

// הסימן למקום הריק במשפט
export const BLANK = '___';

// כל סוגי התרגילים שהמנוע מכיר.
// סוג חדש = טיפוס חדש למעלה + להוסיף אותו כאן עם | ("או").
export type Exercise =
  | ChoiceExercise
  | OrderExercise
  | ListenExercise
  | MatchExercise
  | FillExercise;

// הסבר שמופיע אחרי הבדיקה, אם יש לתרגיל כזה
export function getExplanation(exercise: Exercise): string | undefined {
  return exercise.type === 'fill' ? exercise.explanation : undefined;
}

// כל הזוגות כטקסט אחד, למשל "Hello = שלום · Goodbye = להתראות"
const pairsText = (exercise: MatchExercise) =>
  exercise.pairs.map((p) => `${p.en} = ${p.he}`).join(' · ');

// מה שואלים בתרגיל (המילה או המשפט), להצגה במשוב.
export function getQuestionText(exercise: Exercise): string {
  switch (exercise.type) {
    case 'choice':
      return exercise.word;
    case 'order':
      return exercise.sentence;
    case 'listen':
      return exercise.audio;
    case 'match':
      return pairsText(exercise);
    case 'fill':
      // השאלה זהה לתשובה, כדי שהמשוב יציג רק את המשפט המלא (ולא "x = x")
      return getAnswerText(exercise);
  }
}

// שיעור = שם + רשימת תרגילים שעוברים עליהם לפי הסדר.
export type LessonContent = {
  id: string;
  title: string;
  subtitle: string; // מה לומדים בשיעור, מוצג ברשימת השיעורים
  exercises: Exercise[];
};

// הרמות לפי הסולם האירופי (CEFR): A1 מתחילים, A2 בסיסי, B1 בינוני.
export type Level = 'A1' | 'A2' | 'B1';

// יחידה = כמה שיעורים סביב נושא אחד, עם מטרה ברורה.
export type UnitContent = {
  id: string;
  level: Level;
  number: number; // מספר היחידה בתוך הרמה
  title: string;
  goal: string; // "עכשיו אני יכול/ה..." מה יודעים לעשות בסוף היחידה
  lessons: LessonContent[];
};

// הטקסט של התשובה הנכונה, להצגה במשוב אחרי הבדיקה.
export function getAnswerText(exercise: Exercise): string {
  switch (exercise.type) {
    case 'choice':
      return exercise.options[exercise.correctIndex];
    case 'order':
      return exercise.answer.join(' ');
    case 'listen':
      return exercise.options[exercise.correctIndex];
    case 'match':
      return pairsText(exercise);
    case 'fill':
      // המשפט המלא, עם התשובה הנכונה במקום הריק
      return exercise.sentence.replace(BLANK, exercise.options[exercise.correctIndex]);
  }
}
