import type { LessonContent } from '../types';

// B1 · יחידה 2 · שיעור 4: סוף טוב (סיכום היחידה)
// בסיפור: הרעיון של נועה מצליח, וקייט מחליטה לתת לה אחריות חדשה.
export const lesson: LessonContent = {
  id: 'b1-u2-l4',
  title: 'סוף טוב',
  subtitle: 'סיכום: Past Continuous, התנצלות, הבעת דעה',
  tip: {
    title: 'סיכום היחידה',
    points: [
      { text: 'מה היה באמצע לקרות:', example: 'I was making a cake when Kate called.' },
      { text: 'מתנצלים ומציעים:', example: "I'm sorry about that. Shall I help?" },
      { text: 'מביעים דעה ומסכימים או לא:', example: 'In my opinion… · I agree. · I see your point, but…' },
    ],
    examples: [
      { en: 'While I was working, it started to snow.', he: 'בזמן שעבדתי, התחיל לרדת שלג.' },
      { en: "That's a great idea!", he: 'זה רעיון מעולה!' },
      { en: "I'll do my best.", he: 'אעשה כמיטב יכולתי.' },
    ],
  },
  exercises: [
    {
      type: 'video',
      id: 'b1-u2-l4-e1',
      prompt: 'צפו בסרטון וענו על השאלות',
      title: 'Good news',
      place: '🎉',
      props: ['🌱', '🍰', '☕'],
      lines: [
        { speaker: 'Kate', text: 'Noa, the vegan cakes were a huge success!', translation: 'נועה, העוגות הטבעוניות היו הצלחה ענקית!', show: '🌱🍰📈' },
        { speaker: 'Noa', text: "Really? That's amazing!", translation: 'באמת? זה מדהים!' },
        { speaker: 'Kate', text: 'While you were on holiday, we sold forty cakes.', translation: 'בזמן שהיית בחופשה, מכרנו ארבעים עוגות.', show: '4️⃣0️⃣' },
        { speaker: 'Kate', text: 'In my opinion, you should be in charge of the menu.', translation: 'לדעתי, את צריכה להיות אחראית על התפריט.', show: '📋' },
        { speaker: 'Noa', text: "Thank you, Kate! I'll do my best.", translation: 'תודה, קייט! אעשה כמיטב יכולתי.', show: '😊' },
        { speaker: 'Sam', text: 'And can we have a football screen now?', translation: 'ועכשיו אפשר מסך כדורגל?', show: '📺' },
        { speaker: 'Kate', text: 'No, Sam!', translation: 'לא, סאם!' },
      ],
      questions: [
        { question: 'כמה עוגות מכרו?', options: ['ארבע', 'ארבעים', 'ארבע מאות'], correctIndex: 1 },
        { question: 'על מה נועה תהיה אחראית?', options: ['על התפריט', 'על הקופה', 'על הניקיון'], correctIndex: 0 },
      ],
    },
    {
      type: 'story',
      id: 'b1-u2-l4-e2',
      prompt: 'קראו או הקשיבו, וענו על השאלות',
      title: 'A difficult week',
      text: "It was a difficult week at The Corner Café. On Monday, Noa was carrying a tray when a dog ran in, and she dropped everything. On Wednesday, she gave a customer the wrong order, but she apologised and fixed it right away. Then Kate asked for new ideas. Noa suggested vegan cakes, and Kate agreed. In the end, the week had a happy ending: the cakes were a big success.",
      translation: 'זה היה שבוע קשה בקורנר קפה. ביום שני נועה סחבה מגש כשכלב רץ פנימה, והיא הפילה הכול. ביום רביעי היא נתנה ללקוח הזמנה לא נכונה, אבל היא התנצלה ותיקנה את זה מיד. אחר כך קייט ביקשה רעיונות חדשים. נועה הציעה עוגות טבעוניות, וקייט הסכימה. בסוף, לשבוע היה סוף טוב: העוגות היו הצלחה גדולה.',
      questions: [
        { question: 'מה קרה ביום שני?', options: ['נועה הפילה מגש', 'נועה איחרה', 'בית הקפה היה סגור'], correctIndex: 0 },
        { question: 'מה נועה עשתה כשטעתה בהזמנה?', options: ['התעלמה', 'התנצלה ותיקנה מיד', 'קראה לסאם'], correctIndex: 1 },
      ],
    },
    {
      type: 'fill',
      id: 'b1-u2-l4-e3',
      prompt: 'השלימו את המשפט',
      sentence: 'While Noa ___ on holiday, they sold forty cakes.',
      translation: 'בזמן שנועה הייתה בחופשה, הם מכרו ארבעים עוגות.',
      options: ['was', 'were', 'is'],
      correctIndex: 0,
      explanation: 'נועה = she, אז was.',
    },
    {
      type: 'fill',
      id: 'b1-u2-l4-e4',
      prompt: 'השלימו את המשפט',
      sentence: "I'm sorry ___ the mistake.",
      translation: 'אני מצטער/ת על הטעות.',
      options: ['about', 'to', 'at'],
      correctIndex: 0,
      explanation: 'sorry about + שם (the mistake).',
    },
    {
      type: 'choice',
      id: 'b1-u2-l4-e5',
      prompt: 'איך אומרים באנגלית?',
      word: 'אני מסכים/ה, זה רעיון מעולה!',
      options: ["I agree, that's a great idea!", "I am agree, it's great idea!", 'I agreeing, great idea that!', "I'm agreed, idea is great!"],
      correctIndex: 0,
    },
    {
      type: 'order',
      id: 'b1-u2-l4-e6',
      prompt: 'בנו את המשפט באנגלית',
      sentence: 'אעשה כמיטב יכולתי.',
      answer: ["I'll", 'do', 'my', 'best.'],
      extras: ['make'],
    },
    {
      type: 'speak',
      id: 'b1-u2-l4-e7',
      prompt: 'הקריאו את המשפט בקול',
      sentence: 'In my opinion, it was a very good week.',
      translation: 'לדעתי, זה היה שבוע טוב מאוד.',
    },
  ],
};
