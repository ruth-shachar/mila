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

// תרגיל דיבור: קוראים משפט באנגלית בקול, והאפליקציה בודקת מה שמעה.
export type SpeakExercise = {
  type: 'speak';
  id: string;
  prompt: string; // ההוראה, למשל "הקריאו את המשפט בקול"
  sentence: string; // המשפט באנגלית
  translation?: string; // תרגום לעברית
};

// תרגיל סרטון: סצנה מונפשת שבה הדמויות מדברות (עם קול וכתוביות), ואחריה שאלות.
// show = תמונה שקופצת במרכז המסך בזמן השורה (למשל 🍰 כשמדברים על עוגה)
export type VideoLine = { speaker: string; text: string; translation: string; show?: string };
export type VideoExercise = {
  type: 'video';
  id: string;
  prompt: string; // ההוראה, למשל "צפו בסרטון וענו על השאלות"
  title: string; // שם הסרטון
  place: string; // אימוג'י של המקום, מופיע ליד השם. למשל "🏠"
  props?: string[]; // חפצים בחדר (רקע), למשל ["🛋️", "🪴"]
  lines: VideoLine[];
  questions: StoryQuestion[];
};

// תרגיל תמונה: רואים תמונה (אימוג'י) ובוחרים את המילה באנגלית.
export type PictureExercise = {
  type: 'picture';
  id: string;
  prompt: string; // ההוראה, למשל "מה רואים בתמונה?"
  emoji: string; // התמונה
  options: string[]; // המילים לבחירה
  correctIndex: number;
};

// הסימן למקום הריק במשפט
export const BLANK = '___';

// שורה בדיאלוג: או שמישהו אחר אומר משהו, או שהלומד/ת בוחר/ת מה לענות.
export type DialogueLine =
  | { kind: 'say'; speaker: string; text: string; translation?: string }
  | { kind: 'choose'; options: string[]; correctIndex: number };

// תרגיל דיאלוג: שיחה קצרה בבועות, ובכל פעם שמגיע תורך בוחרים תשובה.
export type DialogueExercise = {
  type: 'dialogue';
  id: string;
  prompt: string; // ההוראה, למשל "בחרו מה לענות"
  scene?: string; // איפה השיחה מתרחשת, למשל "☕ בבית קפה"
  lines: DialogueLine[];
};

// שאלת הבנה על סיפור
export type StoryQuestion = {
  question: string; // השאלה (בעברית)
  options: string[];
  correctIndex: number;
};

// תרגיל סיפור קצר: קטע באנגלית (אפשר גם לשמוע), ואחריו שאלות הבנה.
export type StoryExercise = {
  type: 'story';
  id: string;
  prompt: string; // ההוראה, למשל "קראו או הקשיבו, וענו על השאלות"
  title: string; // כותרת הסיפור
  text: string; // הסיפור באנגלית
  translation?: string; // תרגום לעברית (מוסתר עד שלוחצים)
  questions: StoryQuestion[];
};

// נקודה אחת בטיפ: משפט קצר בעברית, ודוגמה באנגלית בשורה נפרדת מתחתיו.
// כך לא מערבבים עברית ואנגלית בפסקה אחת ארוכה, וקל לקרוא.
export type TipPoint = {
  text: string; // ההסבר בעברית (מילה או שתיים באנגלית זה בסדר)
  example?: string; // דוגמה באנגלית (לא חובה)
};

// טיפ קצר שמופיע בתחילת שיעור, לפני התרגילים
export type LessonTip = {
  title: string;
  points: TipPoint[]; // 2–4 נקודות קצרות
  examples?: { en: string; he: string }[]; // משפטים לדוגמה עם תרגום והשמעה
};

// כל סוגי התרגילים שהמנוע מכיר.
// סוג חדש = טיפוס חדש למעלה + להוסיף אותו כאן עם | ("או").
// ---------- שלבי לימוד (לא שאלות) ----------
// כרטיסים שמלמדים משהו בין השאלות. אין בהם בדיקה: קוראים, מקשיבים וממשיכים.

// כרטיס הסבר: כלל אחד, עם דוגמה (ואפשר כמה דוגמאות עם תרגום)
export type LearnExercise = {
  type: 'learn';
  id: string;
  title: string;
  emoji?: string;
  text: string;
  // נקודות ממוספרות (כמו בטיפים): כל נקודה מתחילה בעברית, והדוגמה באנגלית בשורה נפרדת
  points?: { text: string; example?: string }[];
  example?: string; // דוגמה באנגלית (עם השמעה)
  examples?: { en: string; he: string }[];
};

// כרטיסי מילים חדשות: תמונה, מילה והשמעה. לחיצה הופכת את הכרטיס ומראה תרגום.
export type WordsExercise = {
  type: 'words';
  id: string;
  title: string;
  words: { en: string; he: string; emoji?: string }[];
};

// "הידעת?": עובדה מעניינת על בריטניה או על השפה
export type FactExercise = {
  type: 'fact';
  id: string;
  emoji: string;
  title: string;
  text: string;
  en?: string; // מילה או ביטוי באנגלית (עם השמעה)
};

// האם השלב הוא שלב לימוד (ולא שאלה)
export const isTeaching = (e: Exercise): e is LearnExercise | WordsExercise | FactExercise =>
  e.type === 'learn' || e.type === 'words' || e.type === 'fact';

// פודקאסט: שיחה ארוכה בלי תמונה (רק קול), ואחריה שאלות הבנה. מתרגל הבנת הנשמע אמיתית.
export type PodcastExercise = {
  type: 'podcast';
  id: string;
  prompt: string;
  title: string;
  lines: VideoLine[];
  questions: StoryQuestion[];
};

// תרגיל כתיבה: משפט בעברית, ומקלידים אותו באנגלית (כולל אותיות גדולות וסימני פיסוק).
export type WriteExercise = {
  type: 'write';
  id: string;
  prompt: string; // ההוראה, למשל "כתבו באנגלית"
  sentence: string; // המשפט בעברית
  answers: string[]; // תשובות נכונות (הראשונה מוצגת במשוב)
  hint?: string; // רמז קטן (לא חובה)
};

export type Exercise =
  | LearnExercise
  | WordsExercise
  | FactExercise
  | ChoiceExercise
  | OrderExercise
  | ListenExercise
  | MatchExercise
  | FillExercise
  | DialogueExercise
  | StoryExercise
  | SpeakExercise
  | PictureExercise
  | VideoExercise
  | WriteExercise
  | PodcastExercise;

// התשובות הנכונות של הדיאלוג או של שאלות הסיפור, מחוברות בנקודה
const dialogueAnswers = (exercise: DialogueExercise) =>
  exercise.lines
    .map((line) => (line.kind === 'choose' ? line.options[line.correctIndex] : null))
    .filter((text) => text !== null)
    .join(' · ');
const storyAnswers = (exercise: StoryExercise | VideoExercise | PodcastExercise) =>
  exercise.questions.map((q) => q.options[q.correctIndex]).join(' · ');

// הסבר שמופיע אחרי הבדיקה, אם יש לתרגיל כזה
export function getExplanation(exercise: Exercise): string | undefined {
  return exercise.type === 'fill' ? exercise.explanation : undefined;
}

// כל הזוגות כטקסט אחד, למשל "Hello = שלום · Goodbye = להתראות"
const pairsText = (exercise: MatchExercise) =>
  exercise.pairs.map((p) => `${p.en} = ${p.he}`).join(' · ');

// התשובות הנכונות כרשימה, כל תשובה בשורה משלה (למשוב). בדיאלוג ובסיפור יש כמה תשובות.
export function getAnswerLines(exercise: Exercise): string[] {
  switch (exercise.type) {
    case 'dialogue':
      return exercise.lines.flatMap((line) => (line.kind === 'choose' ? [line.options[line.correctIndex]] : []));
    case 'story':
    case 'video':
    case 'podcast':
      return exercise.questions.map((q) => q.options[q.correctIndex]);
    case 'match':
      return exercise.pairs.map((p) => `${p.en} = ${p.he}`);
    default:
      return [getAnswerText(exercise)].filter(Boolean);
  }
}

// מה שואלים בתרגיל (המילה או המשפט), להצגה במשוב.
export function getQuestionText(exercise: Exercise): string {
  switch (exercise.type) {
    case 'choice':
      return exercise.word;
    case 'order':
    case 'write':
      return exercise.sentence;
    case 'listen':
      return exercise.audio;
    case 'picture':
      return exercise.emoji;
    case 'learn':
    case 'words':
    case 'fact':
      return '';
    case 'match':
      return pairsText(exercise);
    case 'fill':
      // השאלה זהה לתשובה, כדי שהמשוב יציג רק את המשפט המלא (ולא "x = x")
      return getAnswerText(exercise);
    case 'dialogue':
    case 'story':
    case 'video':
    case 'podcast':
    case 'speak':
      return getAnswerText(exercise);
  }
}

// שיעור = שם + רשימת תרגילים שעוברים עליהם לפי הסדר.
export type LessonContent = {
  id: string;
  title: string;
  subtitle: string; // מה לומדים בשיעור, מוצג ברשימת השיעורים
  tip?: LessonTip; // הסבר קצר לפני התרגילים (לא חובה)
  exercises: Exercise[];
};

// הרמות לפי הסולם האירופי (CEFR): A1 מתחילים, A2 בסיסי, B1 בינוני, B2 מתקדם, C1 מתקדם מאוד.
export type Level = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';

// כל הרמות לפי הסדר, מהקלה לקשה
export const LEVELS: Level[] = ['A1', 'A2', 'B1', 'B2', 'C1'];

// האם רמה a נמוכה מרמה b
export const levelBelow = (a: Level, b: Level) => LEVELS.indexOf(a) < LEVELS.indexOf(b);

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
    case 'picture':
      return exercise.options[exercise.correctIndex];
    case 'learn':
    case 'words':
    case 'fact':
      return '';
    case 'match':
      return pairsText(exercise);
    case 'fill':
      // המשפט המלא, עם התשובה הנכונה במקום הריק
      return exercise.sentence.replace(BLANK, exercise.options[exercise.correctIndex]);
    case 'dialogue':
      return dialogueAnswers(exercise);
    case 'story':
    case 'video':
    case 'podcast':
      return storyAnswers(exercise);
    case 'speak':
      return exercise.sentence;
    case 'write':
      return exercise.answers[0];
  }
}
