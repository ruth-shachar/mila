import type { LessonContent } from '../types';

// B1 · יחידה 1 · שיעור 4: חזרה. סאם בא לבית הקפה "לתרגל" את נועה.
export const lesson: LessonContent = {
  id: 'b1-u1-l4',
  title: 'סוף שבוע מוצלח',
  subtitle: 'חזרה על היחידה: סיפור ושיחה',
  exercises: [
    {
      type: 'story',
      id: 'b1-u1-l4-e1',
      prompt: 'קראו או הקשיבו, וענו על השאלות',
      title: "A message from Sam",
      text: "Hey Noa! I've heard you had a hard day at the café. Don't worry, I've had worse days! Last summer I worked at a pizza place, and I dropped a whole pizza on my boss's shoes. If you want, I'll come to the café on Sunday and order the most complicated drink on the menu. Just for practice!",
      translation: 'היי נועה! שמעתי שהיה לך יום קשה בבית הקפה. אל תדאגי, היו לי ימים גרועים יותר! בקיץ שעבר עבדתי בפיצרייה, והפלתי פיצה שלמה על הנעליים של הבוס שלי. אם את רוצה, אבוא לבית הקפה ביום ראשון ואזמין את המשקה הכי מסובך בתפריט. רק בשביל התרגול!',
      questions: [
        { question: 'מה סאם הפיל?', options: ['כוס קפה', 'פיצה שלמה', 'עוגה'], correctIndex: 1 },
        { question: 'איפה סאם עבד בקיץ שעבר?', options: ['בבית קפה', 'במאפייה', 'בפיצרייה'], correctIndex: 2 },
        { question: 'מה סאם מציע לעשות ביום ראשון?', options: ['לבוא ולהזמין משקה מסובך', 'לעבוד במקומה', 'ללכת לפארק'], correctIndex: 0 },
      ],
    },
    {
      type: 'dialogue',
      id: 'b1-u1-l4-e2',
      prompt: 'את/ה נועה. בחרו מה לענות',
      scene: '☕ יום ראשון. סאם בא לבית הקפה',
      lines: [
        { kind: 'say', speaker: 'Sam', text: 'Good morning! Could I have a large oat milk caramel latte with extra foam, please?', translation: 'בוקר טוב! אפשר לקבל לאטה קרמל גדול עם חלב שיבולת שועל וקצף נוסף, בבקשה?' },
        { kind: 'choose', options: ['Of course. You would like else?', 'Of course. Would you like anything else?', 'Of course. What else you want?'], correctIndex: 1 },
        { kind: 'say', speaker: 'Sam', text: 'Hmm... Have you got any apple cake?', translation: 'הממ... יש לכם עוגת תפוחים?' },
        { kind: 'choose', options: ["I'm afraid we've sold out. You should try the carrot cake.", "I'm afraid we haven't got never.", 'No cake. Bye.'], correctIndex: 0 },
        { kind: 'say', speaker: 'Sam', text: "Perfect. You're a natural, Noa!", translation: 'מושלם. נולדת לזה, נועה!' },
      ],
    },
    {
      type: 'fill',
      id: 'b1-u1-l4-e3',
      prompt: 'השלימו את המשפט',
      sentence: 'She ___ worked here since March.',
      translation: 'היא עובדת כאן מאז מרץ.',
      options: ['has', 'have', 'is'],
      correctIndex: 0,
      explanation: 'since = מאז. עם since משתמשים ב-present perfect, ועל she: has. שימו לב שבעברית אומרים "עובדת" (הווה).',
    },
    {
      type: 'fill',
      id: 'b1-u1-l4-e4',
      prompt: 'השלימו את המשפט',
      sentence: "If you ___ the carrot cake, you'll love it.",
      translation: 'אם תטעם/י את עוגת הגזר, תאהב/י אותה.',
      options: ['try', 'will try', 'tried'],
      correctIndex: 0,
      explanation: 'אחרי if: הווה (try), גם כשמדברים על העתיד.',
    },
    {
      type: 'match',
      id: 'b1-u1-l4-e5',
      prompt: 'חזרה: התאימו כל מילה לתרגום שלה',
      pairs: [
        { en: 'since', he: 'מאז' },
        { en: 'already', he: 'כבר' },
        { en: 'just', he: 'הרגע, בדיוק' },
        { en: 'ever', he: 'אי פעם' },
        { en: 'yet', he: 'עדיין (בשאלה ושלילה)' },
      ],
    },
    {
      type: 'order',
      id: 'b1-u1-l4-e6',
      prompt: 'בנו את המשפט באנגלית',
      sentence: 'כבר סיימתי את המשמרת שלי.',
      answer: ["I've", 'already', 'finished', 'my', 'shift.'],
      extras: ['did'],
    },
    {
      type: 'speak',
      id: 'b1-u1-l4-e7',
      prompt: 'הקריאו את המשפט בקול',
      sentence: "I've already finished my shift.",
      translation: 'כבר סיימתי את המשמרת שלי.',
    },
  ],
};
