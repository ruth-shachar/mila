import type { LessonContent } from '../types';

// A1 · יחידה 1 · שיעור 4: צבעים
// בסיפור: נועה וסאם בחנות בגדים.
export const lesson: LessonContent = {
  id: 'u1-l4',
  title: 'צבעים',
  subtitle: 'red, blue, green… a red car',
  tip: {
    title: 'הצבע בא קודם',
    points: [
      { text: 'באנגלית הצבע בא לפני הדבר, הפוך מעברית. "מכונית אדומה" זה:', example: 'a red car' },
      { text: 'אבל אחרי is הצבע בא בסוף, בדיוק כמו בעברית. "המכונית אדומה" זה:', example: 'The car is red.' },
    ],
    examples: [
      { en: 'a red car', he: 'מכונית אדומה' },
      { en: 'a black cat', he: 'חתול שחור' },
      { en: 'The sky is blue.', he: 'השמיים כחולים.' },
    ],
  },
  exercises: [
    {
      type: 'video',
      id: 'u1-l4-v1',
      prompt: 'צפו בסרטון וענו על השאלות',
      title: "At the shop",
      place: "🛍️",
      props: ["👕","🪞","👗"],
      lines: [
        { speaker: "Sam", text: "Look! A red T-shirt.", translation: "תראי! חולצה אדומה.", show: "👕" },
        { speaker: "Noa", text: "No, thank you. I like blue.", translation: "לא, תודה. אני אוהבת כחול.", show: "🔵" },
        { speaker: "Sam", text: "OK! Here is a blue T-shirt.", translation: "אוקיי! הנה חולצה כחולה." },
        { speaker: "Noa", text: "Thank you, Sam!", translation: "תודה, סאם!" },
        { speaker: "Sam", text: "And this green hat is for me!", translation: "והכובע הירוק הזה בשבילי!", show: "🧢" },
      ],
      questions: [
        { question: "איזה צבע נועה אוהבת?", options: ["אדום","כחול","ירוק"], correctIndex: 1 },
        { question: "מה סאם לוקח לעצמו?", options: ["כובע ירוק","חולצה אדומה","שמלה"], correctIndex: 0 },
      ],
    },
    {
      type: 'match',
      id: 'u1-l4-e1',
      prompt: 'התאימו כל צבע לתרגום שלו',
      pairs: [
        { en: 'red', he: 'אדום' },
        { en: 'blue', he: 'כחול' },
        { en: 'green', he: 'ירוק' },
        { en: 'yellow', he: 'צהוב' },
        { en: 'black', he: 'שחור' },
      ],
    },
    {
      type: 'choice',
      id: 'u1-l4-e2',
      prompt: 'איך אומרים באנגלית?',
      word: 'לבן',
      options: ['write', 'white', 'what', 'wide'],
      correctIndex: 1,
    },
    {
      // green מול grin: תנועה ארוכה מול קצרה
      type: 'listen',
      id: 'u1-l4-e3',
      prompt: 'הקשיבו ובחרו מה שמעתם',
      audio: 'green',
      options: ['grin', 'cream', 'green', 'grain'],
      correctIndex: 2,
    },
    {
      type: 'order',
      id: 'u1-l4-e4',
      prompt: 'בנו את המשפט באנגלית',
      sentence: 'חתול שחור',
      answer: ['a', 'black', 'cat'],
      extras: ['is'],
    },
    {
      type: 'fill',
      id: 'u1-l4-e5',
      prompt: 'השלימו את המשפט',
      sentence: 'The sky is ___.',
      translation: 'השמיים כחולים.',
      options: ['green', 'blue', 'red'],
      correctIndex: 1,
      explanation: 'blue = כחול. אחרי is הצבע בא בסוף המשפט, בדיוק כמו בעברית.',
    },
    {
      type: 'dialogue',
      id: 'u1-l4-e6',
      prompt: 'את/ה נועה. בחרו מה לענות',
      scene: '🛍️ נועה וסאם בחנות בגדים',
      lines: [
        { kind: 'say', speaker: 'Sam', text: 'Look! A red T-shirt. Do you like it?', translation: 'תראי! חולצה אדומה. את אוהבת אותה?' },
        { kind: 'choose', options: ["Yes, I'm red.", 'No. I like blue.', 'Red is a cat.'], correctIndex: 1 },
        { kind: 'say', speaker: 'Sam', text: "OK! Here's a blue T-shirt.", translation: 'אוקיי! הנה חולצה כחולה.' },
        { kind: 'choose', options: ['Thank you, Sam!', 'Goodbye, blue!', "I'm ten."], correctIndex: 0 },
        { kind: 'say', speaker: 'Sam', text: 'And this green hat is for me!', translation: 'והכובע הירוק הזה בשבילי!' },
      ],
    },
    {
      type: 'choice',
      id: 'u1-l4-e7',
      prompt: 'מה הפירוש בעברית?',
      word: 'a green bag',
      options: ['תיק כחול', 'תיק ירוק', 'דשא ירוק', 'כובע ירוק'],
      correctIndex: 1,
    },
    {
      type: 'speak',
      id: 'u1-l4-e8',
      prompt: 'הקריאו את המשפט בקול',
      sentence: 'The sky is blue.',
      translation: 'השמיים כחולים.',
    },
  ],
};
