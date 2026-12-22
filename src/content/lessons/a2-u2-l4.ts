import type { LessonContent } from '../types';

// A2 · יחידה 2 · שיעור 4: I'd like…
// בסיפור: נועה, סאם וסבתא רות עוצרים לאכול צהריים בדוכן אוכל בשוק.
export const lesson: LessonContent = {
  id: 'a2-u2-l4',
  title: "I'd like…",
  subtitle: "בקשות מנומסות: I'd like, Could I have…?",
  tip: {
    title: 'מבקשים בנימוס',
    points: [
      { text: "I'd like = I would like = הייתי רוצה. מנומס יותר מ-I want:", example: "I'd like a sandwich, please." },
      { text: 'שאלה מנומסת לבקשה:', example: 'Could I have some water, please?' },
      { text: 'כשמציעים לך משהו, עונים:', example: "Yes, please! · No, thank you." },
    ],
    examples: [
      { en: "I'd like a coffee, please.", he: 'אשמח לקפה, בבקשה.' },
      { en: 'Would you like anything else?', he: 'תרצה/י עוד משהו?' },
      { en: "That's all, thank you.", he: 'זה הכול, תודה.' },
    ],
  },
  exercises: [
    {
      type: 'video',
      id: 'a2-u2-l4-e1',
      prompt: 'צפו בסרטון וענו על השאלות',
      title: 'Lunch at the market',
      place: '🥙',
      props: ['🥪', '🥤', '🍲'],
      lines: [
        { speaker: 'Seller', text: 'Hi there! What would you like?', translation: 'היי! מה תרצו?' },
        { speaker: 'Noa', text: "I'd like a falafel wrap, please.", translation: 'אשמח לפלאפל בלאפה, בבקשה.', show: '🥙' },
        { speaker: 'Sam', text: "Falafel? Like in Israel? I'd like one too!", translation: 'פלאפל? כמו בישראל? גם אני רוצה אחד!' },
        { speaker: 'Grandma Ruth', text: 'Could I have some soup, please?', translation: 'אפשר מרק, בבקשה?', show: '🍲' },
        { speaker: 'Seller', text: 'Would you like anything to drink?', translation: 'תרצו משהו לשתות?', show: '🥤' },
        { speaker: 'Noa', text: "No, thank you. That's all.", translation: 'לא, תודה. זה הכול.' },
      ],
      questions: [
        { question: 'מה נועה מזמינה?', options: ['מרק', 'פלאפל', 'כריך'], correctIndex: 1 },
        { question: 'מה סבתא רות מבקשת?', options: ['מרק', 'שתייה', 'פלאפל'], correctIndex: 0 },
      ],
    },
    {
      type: 'choice',
      id: 'a2-u2-l4-e2',
      prompt: 'איזו בקשה הכי מנומסת?',
      word: 'רוצים כוס מים',
      options: ['Give me water.', 'Could I have some water, please?', 'Water now.', 'I want water.'],
      correctIndex: 1,
    },
    {
      type: 'fill',
      id: 'a2-u2-l4-e3',
      prompt: 'השלימו את המשפט',
      sentence: "I'd ___ a sandwich, please.",
      translation: 'אשמח לכריך, בבקשה.',
      options: ['like', 'want', 'likes'],
      correctIndex: 0,
      explanation: "I'd like = הייתי רוצה (מנומס).",
    },
    {
      type: 'fill',
      id: 'a2-u2-l4-e4',
      prompt: 'השלימו את המשפט',
      sentence: '___ you like anything else?',
      translation: 'תרצה/י עוד משהו?',
      options: ['Do', 'Would', 'Are'],
      correctIndex: 1,
      explanation: 'הצעה מנומסת: Would you like…?',
    },
    {
      type: 'dialogue',
      id: 'a2-u2-l4-e5',
      prompt: 'את/ה נועה. בחרו מה לענות',
      scene: '☕ בדוכן הקפה',
      lines: [
        { kind: 'say', speaker: 'Seller', text: 'Good afternoon! What can I get you?', translation: 'צהריים טובים! מה אפשר להביא לך?' },
        { kind: 'choose', options: ["I'd like a hot chocolate, please.", 'I like hot chocolate.', 'Give hot chocolate.'], correctIndex: 0 },
        { kind: 'say', speaker: 'Seller', text: 'Would you like a cookie with it?', translation: 'תרצי עוגייה ליד?' },
        { kind: 'choose', options: ['Yes, please!', 'Yes, I would cookie.', 'Please yes cookie.'], correctIndex: 0 },
        { kind: 'say', speaker: 'Seller', text: "Lovely. That's three pounds, please.", translation: 'נהדר. זה שלושה פאונד, בבקשה.' },
      ],
    },
    {
      type: 'order',
      id: 'a2-u2-l4-e6',
      prompt: 'בנו את המשפט באנגלית',
      sentence: 'אפשר לקבל את החשבון, בבקשה?',
      answer: ['Could', 'I', 'have', 'the', 'bill,', 'please?'],
      extras: ['give'],
    },
    {
      type: 'listen',
      id: 'a2-u2-l4-e7',
      prompt: 'הקשיבו ובחרו מה שמעתם',
      audio: "That's all, thank you.",
      options: ["That's all, thank you.", "That's tall, thank you.", 'That is a thank you.'],
      correctIndex: 0,
    },
    {
      type: 'speak',
      id: 'a2-u2-l4-e8',
      prompt: 'הקריאו את המשפט בקול',
      sentence: "I'd like a falafel wrap, please.",
      translation: 'אשמח לפלאפל בלאפה, בבקשה.',
    },
  ],
};
