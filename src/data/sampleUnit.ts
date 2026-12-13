// מצבים אפשריים של שיעור
export type LessonStatus = 'done' | 'current' | 'locked';

export type Lesson = {
  id: string;
  title: string; // שם השיעור בעברית
  subtitle: string; // מה לומדים בו
  status: LessonStatus;
};

// יחידת דוגמה, עד שיהיה לנו תוכן אמיתי (שלב 2).
export const sampleUnit = {
  number: 1,
  title: 'היכרות ראשונה',
  lessons: [
    { id: 'u1-l1', title: 'שלום!', subtitle: 'Hello, Hi, Goodbye', status: 'done' },
    { id: 'u1-l2', title: 'מי אני', subtitle: 'I am, My name is', status: 'done' },
    { id: 'u1-l3', title: 'מספרים 1–10', subtitle: 'one, two, three…', status: 'current' },
    { id: 'u1-l4', title: 'צבעים', subtitle: 'red, blue, green…', status: 'locked' },
    { id: 'u1-l5', title: 'חזרה על היחידה', subtitle: 'תרגול של כל מה שלמדנו', status: 'locked' },
  ] as Lesson[],
};
