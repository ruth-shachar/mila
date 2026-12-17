import type { LessonContent } from '../types';

// A1 · יחידה 1 · שיעור 3: מספרים 1–10
// בסיפור: נועה מכירה את ליאו, החתול של סבתא רות.
export const lesson: LessonContent = {
  id: 'u1-l3',
  title: 'מספרים 1–10',
  subtitle: 'one to ten, How old are you?',
  tip: {
    title: 'בן/בת כמה את/ה?',
    points: [
      { text: 'כדי לשאול בן/בת כמה מישהו, אומרים (מילולית: "כמה זקן את/ה?"):', example: 'How old are you?' },
      { text: "עונים עם I'm ומספר:", example: "I'm ten." },
      { text: 'אפשר להוסיף years old בסוף, אבל לא חייבים:', example: "I'm ten years old." },
    ],
    examples: [
      { en: 'How old are you?', he: 'בן/בת כמה את/ה?' },
      { en: "I'm ten years old.", he: 'אני בן/בת עשר.' },
      { en: 'Leo is two.', he: 'ליאו בן שנתיים.' },
    ],
  },
  exercises: [
    {
      type: 'video',
      id: 'u1-l3-v1',
      prompt: 'צפו בסרטון וענו על השאלות',
      title: "How old are you?",
      place: "🎂",
      props: ["🎈","🎁","🎈"],
      lines: [
        { speaker: "Sam", text: "How old are you, Noa?", translation: "בת כמה את, נועה?" },
        { speaker: "Noa", text: "I'm sixteen. And you?", translation: "אני בת שש-עשרה. ואתה?", show: "1️⃣6️⃣" },
        { speaker: "Sam", text: "I'm sixteen too!", translation: "גם אני בן שש-עשרה!" },
        { speaker: "Noa", text: "And how old is Leo?", translation: "ובן כמה ליאו?" },
        { speaker: "Sam", text: "Leo is two.", translation: "ליאו בן שנתיים.", show: "🐱 2️⃣" },
        { speaker: "Leo", text: "Meow!", translation: "מיאו!" },
      ],
      questions: [
        { question: "בת כמה נועה?", options: ["15","16","2"], correctIndex: 1 },
        { question: "בן כמה ליאו?", options: ["שנתיים","שש-עשרה","עשר"], correctIndex: 0 },
      ],
    },
    {
      type: 'match',
      id: 'u1-l3-e1',
      prompt: 'התאימו כל מספר לתרגום שלו',
      pairs: [
        { en: 'one', he: 'אחת' },
        { en: 'three', he: 'שלוש' },
        { en: 'five', he: 'חמש' },
        { en: 'eight', he: 'שמונה' },
        { en: 'ten', he: 'עשר' },
      ],
    },
    {
      type: 'choice',
      id: 'u1-l3-e2',
      prompt: 'איך אומרים באנגלית?',
      word: '3',
      options: ['two', 'three', 'tree', 'ten'],
      correctIndex: 1,
    },
    {
      // three מול tree: הבדל שדוברי עברית מתקשים לשמוע
      type: 'listen',
      id: 'u1-l3-e3',
      prompt: 'הקשיבו ובחרו מה שמעתם',
      audio: 'three',
      options: ['tree', 'free', 'three', 'tea'],
      correctIndex: 2,
    },
    {
      type: 'listen',
      id: 'u1-l3-e4',
      prompt: 'הקשיבו ובחרו מה שמעתם',
      audio: 'seven',
      options: ['seven', 'eleven', 'seventy', 'ten'],
      correctIndex: 0,
    },
    {
      type: 'fill',
      id: 'u1-l3-e5',
      prompt: 'השלימו את המשפט',
      sentence: 'Leo ___ two years old.',
      translation: 'ליאו בן שנתיים.',
      options: ['am', 'is', 'are'],
      correctIndex: 1,
      explanation: 'על מישהו אחד (he, she, it, או שם כמו Leo) משתמשים ב-is.',
    },
    {
      type: 'story',
      id: 'u1-l3-e6',
      prompt: 'קראו או הקשיבו, וענו על השאלות',
      title: 'Leo the cat',
      text: 'This is Leo. Leo is a cat. He is two years old. He has four white feet and a black tail. Leo eats three times a day!',
      translation: 'זה ליאו. ליאו הוא חתול. הוא בן שנתיים. יש לו ארבע רגליים לבנות וזנב שחור. ליאו אוכל שלוש פעמים ביום!',
      questions: [
        { question: 'מי זה ליאו?', options: ['כלב', 'חתול', 'ציפור'], correctIndex: 1 },
        { question: 'בן כמה ליאו?', options: ['2', '4', '3'], correctIndex: 0 },
        { question: 'כמה פעמים ביום ליאו אוכל?', options: ['פעם אחת', 'שלוש', 'ארבע'], correctIndex: 1 },
      ],
    },
    {
      type: 'order',
      id: 'u1-l3-e7',
      prompt: 'בנו את המשפט באנגלית',
      sentence: 'אני בן/בת עשר.',
      answer: ["I'm", 'ten', 'years', 'old.'],
      extras: ['have'],
    },
    {
      type: 'speak',
      id: 'u1-l3-e8',
      prompt: 'הקריאו את המשפט בקול',
      sentence: "I'm sixteen years old.",
      translation: 'אני בן/בת 16.',
    },
  ],
};
