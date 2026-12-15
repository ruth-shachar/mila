import type { LessonContent } from '../types';

// B1 · יחידה 1 · שיעור 1: ראיון עבודה. Present perfect לניסיון.
// בסיפור: נועה מתראיינת לעבודה בבית הקפה השכונתי.
export const lesson: LessonContent = {
  id: 'b1-u1-l1',
  title: 'ראיון עבודה',
  subtitle: 'Present perfect: I have worked, Have you ever…?',
  tip: {
    title: 'I have worked או I worked?',
    points: [
      {
        text: 'כדי לספר על ניסיון, בלי להגיד מתי, משתמשים ב-have או has ועוד הצורה השלישית של הפועל:',
        example: "I've worked in a shop.",
      },
      { text: 'כך גם שואלים אם מישהו עשה משהו אי פעם:', example: 'Have you ever been to London?' },
      { text: 'אבל ברגע שאומרים מתי (למשל last year או yesterday), עוברים לעבר פשוט:', example: 'I worked there last summer.' },
    ],
    examples: [
      { en: "I've worked in a shop.", he: 'עבדתי בחנות (יש לי ניסיון).' },
      { en: 'Have you ever been to London?', he: 'היית פעם בלונדון?' },
      { en: 'I worked there last summer.', he: 'עבדתי שם בקיץ שעבר.' },
    ],
  },
  exercises: [
    {
      type: 'fill',
      id: 'b1-u1-l1-e1',
      prompt: 'השלימו את המשפט',
      sentence: 'I ___ never worked in a café before.',
      translation: 'אף פעם לא עבדתי בבית קפה.',
      options: ['have', 'has', 'did'],
      correctIndex: 0,
      explanation: 'אחרי I, you, we, they: have. אחרי he, she, it: has.',
    },
    {
      type: 'fill',
      id: 'b1-u1-l1-e2',
      prompt: 'השלימו את המשפט',
      sentence: 'Have you ever ___ coffee for customers?',
      translation: 'הכנת פעם קפה ללקוחות?',
      options: ['make', 'made', 'making'],
      correctIndex: 1,
      explanation: 'אחרי have/has באה הצורה השלישית של הפועל: make → made → made.',
    },
    {
      type: 'fill',
      id: 'b1-u1-l1-e3',
      prompt: 'השלימו את המשפט',
      sentence: 'I ___ in Tel Aviv last year.',
      translation: 'גרתי בתל אביב בשנה שעברה.',
      options: ['have lived', 'lived', 'live'],
      correctIndex: 1,
      explanation: 'last year הוא זמן מוגדר בעבר, ולכן עבר פשוט (lived) ולא present perfect.',
    },
    {
      type: 'dialogue',
      id: 'b1-u1-l1-e4',
      prompt: 'את/ה נועה. בחרו מה לענות',
      scene: '☕ ראיון עבודה ב-The Corner Café. המנהלת: Kate',
      lines: [
        { kind: 'say', speaker: 'Kate', text: 'So, Noa, have you ever worked before?', translation: 'אז, נועה, עבדת פעם?' },
        { kind: 'choose', options: ['No, I never work before.', "No, but I've helped at my uncle's shop.", 'Yes, I have work last year.'], correctIndex: 1 },
        { kind: 'say', speaker: 'Kate', text: 'Good. Why do you want this job?', translation: 'יופי. למה את רוצה את העבודה הזו?' },
        { kind: 'choose', options: ["Because I'd like to practise my English and meet people.", 'Because I want practise English and meet people.', 'Because I am wanting money.'], correctIndex: 0 },
        { kind: 'say', speaker: 'Kate', text: 'Great answer. Can you start on Saturday?', translation: 'תשובה מצוינת. את יכולה להתחיל בשבת?' },
        { kind: 'choose', options: ['Sure, I can to start Saturday!', 'Sure, I start in Saturday!', 'Sure, I can start on Saturday!'], correctIndex: 2 },
        { kind: 'say', speaker: 'Kate', text: 'Welcome to the team!', translation: 'ברוכה הבאה לצוות!' },
      ],
    },
    {
      type: 'order',
      id: 'b1-u1-l1-e5',
      prompt: 'בנו את השאלה באנגלית',
      sentence: 'היית פעם בלונדון?',
      answer: ['Have', 'you', 'ever', 'been', 'to', 'London?'],
      extras: ['in'],
    },
    {
      type: 'choice',
      id: 'b1-u1-l1-e6',
      prompt: 'מה הפירוש בעברית?',
      word: "I've just finished.",
      options: ['רק אני סיימתי.', 'בדיוק סיימתי.', 'אני אסיים עכשיו.', 'סיימתי לגמרי.'],
      correctIndex: 1,
    },
    {
      type: 'listen',
      id: 'b1-u1-l1-e7',
      prompt: 'הקשיבו ובחרו מה שמעתם',
      audio: 'Have you ever been abroad?',
      options: ['Have you ever seen a board?', 'Have you never been abroad?', 'Have you ever been abroad?'],
      correctIndex: 2,
    },
    {
      type: 'speak',
      id: 'b1-u1-l1-e8',
      prompt: 'הקריאו את המשפט בקול',
      sentence: 'Have you ever been to London?',
      translation: 'היית פעם בלונדון?',
    },
  ],
};
