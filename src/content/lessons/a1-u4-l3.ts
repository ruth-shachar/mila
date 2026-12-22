import type { LessonContent } from '../types';

// A1 · יחידה 4 · שיעור 3: כרטיס, בבקשה
// בסיפור: נועה וסאם קונים כרטיסים לאוטובוס האדום, הקומתיים.
export const lesson: LessonContent = {
  id: 'a1-u4-l3',
  title: 'כרטיס, בבקשה',
  subtitle: 'How much is…? · Can I have…?',
  tip: {
    title: 'קונים משהו',
    points: [
      { text: 'שואלים כמה זה עולה, על דבר אחד:', example: 'How much is a ticket?' },
      { text: 'על כמה דברים:', example: 'How much are the tickets?' },
      { text: 'מבקשים בנימוס:', example: 'Can I have two tickets, please?' },
      { text: 'מחירים: קודם הפאונדים, ואז הפני:', example: '£3.50 = three pounds fifty' },
    ],
    examples: [
      { en: 'How much is it?', he: 'כמה זה עולה?' },
      { en: "It's five pounds.", he: 'זה חמישה פאונד.' },
      { en: 'Can I pay by card?', he: 'אפשר לשלם בכרטיס?' },
    ],
  },
  exercises: [
    {
      type: 'video',
      id: 'a1-u4-l3-e1',
      prompt: 'צפו בסרטון וענו על השאלות',
      title: 'Two tickets, please',
      place: '🚌',
      props: ['🎟️', '💷', '🚍'],
      lines: [
        { speaker: 'Noa', text: 'Hello! How much is a ticket for the red bus?', translation: 'שלום! כמה עולה כרטיס לאוטובוס האדום?', show: '🎟️' },
        { speaker: 'Seller', text: "It's twelve pounds fifty.", translation: 'שנים עשר פאונד וחמישים.', show: '💷' },
        { speaker: 'Noa', text: 'Can I have two tickets, please?', translation: 'אפשר לקבל שני כרטיסים, בבקשה?', show: '✌️' },
        { speaker: 'Seller', text: "That's twenty-five pounds, please.", translation: 'זה עשרים וחמישה פאונד, בבקשה.', show: '💳' },
        { speaker: 'Sam', text: 'Can we sit on the top? Please, please!', translation: 'אפשר לשבת למעלה? נו, בבקשה!', show: '🔝' },
      ],
      questions: [
        { question: 'כמה עולה כרטיס אחד?', options: ['£12.50', '£25', '£5'], correctIndex: 0 },
        { question: 'איפה סאם רוצה לשבת?', options: ['מקדימה', 'למעלה', 'ליד החלון'], correctIndex: 1 },
      ],
    },
    {
      type: 'match',
      id: 'a1-u4-l3-e2',
      prompt: 'התאימו כל מילה לתרגום שלה',
      pairs: [
        { en: 'ticket', he: 'כרטיס' },
        { en: 'how much', he: 'כמה (מחיר)' },
        { en: 'pay', he: 'לשלם' },
        { en: 'pound', he: 'פאונד' },
        { en: 'top', he: 'למעלה' },
      ],
    },
    {
      type: 'fill',
      id: 'a1-u4-l3-e3',
      prompt: 'השלימו את המשפט',
      sentence: 'How much ___ a ticket?',
      translation: 'כמה עולה כרטיס?',
      options: ['is', 'are', 'am'],
      correctIndex: 0,
      explanation: 'כרטיס אחד = is.',
    },
    {
      type: 'fill',
      id: 'a1-u4-l3-e4',
      prompt: 'השלימו את המשפט',
      sentence: 'How much ___ the tickets?',
      translation: 'כמה עולים הכרטיסים?',
      options: ['is', 'are', 'be'],
      correctIndex: 1,
      explanation: 'כמה כרטיסים = are.',
    },
    {
      type: 'choice',
      id: 'a1-u4-l3-e5',
      prompt: 'איך אומרים את המחיר?',
      word: '£3.50',
      options: ['three pounds fifty', 'three fifty pounds', 'thirty-five pounds'],
      correctIndex: 0,
    },
    {
      type: 'order',
      id: 'a1-u4-l3-e6',
      prompt: 'בנו את המשפט באנגלית',
      sentence: 'אפשר לקבל שני כרטיסים, בבקשה?',
      answer: ['Can', 'I', 'have', 'two', 'tickets,', 'please?'],
      extras: ['is'],
    },
    {
      type: 'write',
      id: 'a1-u4-l3-e7',
      prompt: 'כתבו את המשפט באנגלית',
      sentence: 'כמה זה עולה?',
      answers: ['How much is it?', 'How much is this?', 'How much does it cost?'],
    },
    {
      type: 'listen',
      id: 'a1-u4-l3-e8',
      prompt: 'הקשיבו ובחרו מה שמעתם',
      audio: "It's twelve pounds fifty.",
      options: ["It's twelve pounds fifty.", "It's twenty pounds fifteen.", "It's two pounds fifty."],
      correctIndex: 0,
    },
    {
      type: 'speak',
      id: 'a1-u4-l3-e9',
      prompt: 'הקריאו את המשפט בקול',
      sentence: 'Can I have two tickets, please?',
      translation: 'אפשר לקבל שני כרטיסים, בבקשה?',
    },
  ],
};
