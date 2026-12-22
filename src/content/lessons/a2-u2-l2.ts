import type { LessonContent } from '../types';

// A2 · יחידה 2 · שיעור 2: כמה זה עולה?
// בסיפור: נועה קונה פירות בדוכן של מוכר מצחיק.
export const lesson: LessonContent = {
  id: 'a2-u2-l2',
  title: 'כמה זה עולה?',
  subtitle: 'How much is…? · pounds and pence',
  tip: {
    title: 'שואלים על מחיר',
    points: [
      { text: 'על דבר אחד שואלים How much is:', example: 'How much is this bag?' },
      { text: 'על כמה דברים (רבים) שואלים How much are:', example: 'How much are the apples?' },
      { text: 'בבריטניה משלמים בפאונד (£) ובפני (p). 100 פני = פאונד אחד. אומרים:', example: '£2.50 = two pounds fifty' },
    ],
    examples: [
      { en: 'How much is it?', he: 'כמה זה עולה?' },
      { en: "It's three pounds.", he: 'זה שלושה פאונד.' },
      { en: 'Can I pay by card?', he: 'אפשר לשלם בכרטיס?' },
    ],
  },
  exercises: [
    {
      type: 'video',
      id: 'a2-u2-l2-e1',
      prompt: 'צפו בסרטון וענו על השאלות',
      title: 'The fruit stall',
      place: '🍓',
      props: ['🍎', '🍌', '🍓'],
      lines: [
        { speaker: 'Noa', text: 'Excuse me, how much are the strawberries?', translation: 'סליחה, כמה עולים התותים?', show: '🍓' },
        { speaker: 'Sam', text: "They're three pounds a box. Fresh today!", translation: 'שלושה פאונד לקופסה. טריים מהיום!', show: '£3' },
        { speaker: 'Noa', text: 'Sam?! What are you doing here?', translation: 'סאם?! מה אתה עושה פה?' },
        { speaker: 'Sam', text: 'I work here on Saturdays. How much do you want?', translation: 'אני עובד פה בשבתות. כמה את רוצה?', show: '🧑‍🌾' },
        { speaker: 'Noa', text: 'Two boxes, please. Can I pay by card?', translation: 'שתי קופסאות, בבקשה. אפשר לשלם בכרטיס?', show: '💳' },
        { speaker: 'Sam', text: "Of course. That's six pounds, please.", translation: 'בטח. זה שישה פאונד, בבקשה.', show: '£6' },
      ],
      questions: [
        { question: 'כמה עולה קופסת תותים?', options: ['שני פאונד', 'שלושה פאונד', 'שישה פאונד'], correctIndex: 1 },
        { question: 'איך נועה משלמת?', options: ['במזומן', 'בכרטיס', 'היא לא משלמת'], correctIndex: 1 },
      ],
    },
    {
      type: 'match',
      id: 'a2-u2-l2-e2',
      prompt: 'התאימו כל מילה לתרגום שלה',
      pairs: [
        { en: 'price', he: 'מחיר' },
        { en: 'pay', he: 'לשלם' },
        { en: 'cash', he: 'מזומן' },
        { en: 'change', he: 'עודף' },
        { en: 'receipt', he: 'קבלה' },
      ],
    },
    {
      type: 'fill',
      id: 'a2-u2-l2-e3',
      prompt: 'השלימו את המשפט',
      sentence: 'How much ___ this bag?',
      translation: 'כמה עולה התיק הזה?',
      options: ['is', 'are', 'do'],
      correctIndex: 0,
      explanation: 'תיק אחד = How much is.',
    },
    {
      type: 'fill',
      id: 'a2-u2-l2-e4',
      prompt: 'השלימו את המשפט',
      sentence: 'How much ___ the bananas?',
      translation: 'כמה עולות הבננות?',
      options: ['is', 'are', 'does'],
      correctIndex: 1,
      explanation: 'בננות (רבים) = How much are.',
    },
    {
      type: 'listen',
      id: 'a2-u2-l2-e5',
      prompt: 'הקשיבו ובחרו את המחיר ששמעתם',
      audio: "That's four pounds fifty.",
      options: ['£4.50', '£5.40', '£14.50'],
      correctIndex: 0,
    },
    {
      type: 'dialogue',
      id: 'a2-u2-l2-e6',
      prompt: 'את/ה נועה. בחרו מה לענות',
      scene: '🧀 בדוכן הגבינות',
      lines: [
        { kind: 'say', speaker: 'Seller', text: 'Hello! Can I help you?', translation: 'שלום! אפשר לעזור?' },
        { kind: 'choose', options: ['How much is this cheese?', 'How many is this cheese?', 'How much are this cheese?'], correctIndex: 0 },
        { kind: 'say', speaker: 'Seller', text: "It's five pounds.", translation: 'זה חמישה פאונד.' },
        { kind: 'choose', options: ["OK, I'll take it. Here you are.", 'OK, I take it five.', 'No, I am cheese.'], correctIndex: 0 },
        { kind: 'say', speaker: 'Seller', text: 'Thank you! Here is your change.', translation: 'תודה! הנה העודף שלך.' },
      ],
    },
    {
      type: 'order',
      id: 'a2-u2-l2-e7',
      prompt: 'בנו את המשפט באנגלית',
      sentence: 'אפשר לשלם במזומן?',
      answer: ['Can', 'I', 'pay', 'in', 'cash?'],
      extras: ['by'],
    },
    {
      type: 'speak',
      id: 'a2-u2-l2-e8',
      prompt: 'הקריאו את המשפט בקול',
      sentence: 'How much are the strawberries?',
      translation: 'כמה עולים התותים?',
    },
  ],
};
