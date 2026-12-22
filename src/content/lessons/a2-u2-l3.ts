import type { LessonContent } from '../types';

// A2 · יחידה 2 · שיעור 3: זה יותר זול!
// בסיפור: נועה וסבתא רות משוות בין דוכנים, וסבתא יודעת להתמקח.
export const lesson: LessonContent = {
  id: 'a2-u2-l3',
  title: 'זה יותר זול!',
  subtitle: 'cheaper, bigger, more expensive, the best',
  tip: {
    title: 'משווים: יותר… והכי…',
    points: [
      { text: 'מילה קצרה: מוסיפים er, ו-than ("מ-"):', example: 'This bag is cheaper than that one.' },
      { text: 'מילה ארוכה: more לפניה:', example: 'The red one is more expensive.' },
      { text: 'הכי: the + est, או the most:', example: 'the cheapest · the most beautiful' },
      { text: 'יוצאי דופן שחייבים לזכור:', example: 'good → better → the best' },
    ],
    examples: [
      { en: 'These apples are bigger.', he: 'התפוחים האלה גדולים יותר.' },
      { en: 'Grandma makes the best cake.', he: 'סבתא מכינה את העוגה הכי טובה.' },
      { en: 'It is more expensive than in Israel.', he: 'זה יקר יותר מבישראל.' },
    ],
  },
  exercises: [
    {
      type: 'video',
      id: 'a2-u2-l3-e1',
      prompt: 'צפו בסרטון וענו על השאלות',
      title: 'Cheaper is better!',
      place: '💷',
      props: ['🍎', '👜', '🍎'],
      lines: [
        { speaker: 'Noa', text: 'Look, the apples here are bigger.', translation: 'תראי, התפוחים פה גדולים יותר.', show: '🍎⬆️' },
        { speaker: 'Grandma Ruth', text: 'Yes, but they are more expensive.', translation: 'כן, אבל הם יקרים יותר.', show: '💷💷' },
        { speaker: 'Grandma Ruth', text: 'That stall is cheaper. And the apples are sweeter!', translation: 'הדוכן ההוא זול יותר. והתפוחים מתוקים יותר!' },
        { speaker: 'Noa', text: 'How do you know?', translation: 'איך את יודעת?' },
        { speaker: 'Grandma Ruth', text: "I've been coming here for fifty years, dear. I know the best stalls.", translation: 'אני באה לכאן כבר חמישים שנה, יקירתי. אני מכירה את הדוכנים הכי טובים.', show: '👵⭐' },
      ],
      questions: [
        { question: 'מה הבעיה עם התפוחים הגדולים?', options: ['הם יקרים יותר', 'הם קטנים', 'הם חמוצים'], correctIndex: 0 },
        { question: 'כמה זמן סבתא רות באה לשוק?', options: ['חמש שנים', 'חמישים שנה', 'שנה אחת'], correctIndex: 1 },
      ],
    },
    {
      type: 'match',
      id: 'a2-u2-l3-e2',
      prompt: 'התאימו כל מילה לתרגום שלה',
      pairs: [
        { en: 'cheaper', he: 'זול יותר' },
        { en: 'bigger', he: 'גדול יותר' },
        { en: 'better', he: 'טוב יותר' },
        { en: 'the best', he: 'הכי טוב' },
        { en: 'more expensive', he: 'יקר יותר' },
      ],
    },
    {
      type: 'fill',
      id: 'a2-u2-l3-e3',
      prompt: 'השלימו את המשפט',
      sentence: 'This stall is ___ than that one.',
      translation: 'הדוכן הזה זול יותר מההוא.',
      options: ['cheap', 'cheaper', 'cheapest'],
      correctIndex: 1,
      explanation: 'השוואה בין שניים: cheap + er + than.',
    },
    {
      type: 'fill',
      id: 'a2-u2-l3-e4',
      prompt: 'השלימו את המשפט',
      sentence: 'London is ___ expensive than Tel Aviv.',
      translation: 'לונדון יקרה יותר מתל אביב.',
      options: ['more', 'most', 'very'],
      correctIndex: 0,
      explanation: 'expensive מילה ארוכה, אז more.',
    },
    {
      type: 'fill',
      id: 'a2-u2-l3-e5',
      prompt: 'השלימו את המשפט',
      sentence: 'Grandma Ruth makes the ___ cake in London.',
      translation: 'סבתא רות מכינה את העוגה הכי טובה בלונדון.',
      options: ['good', 'better', 'best'],
      correctIndex: 2,
      explanation: 'good יוצא דופן: הכי טוב = the best.',
    },
    {
      type: 'choice',
      id: 'a2-u2-l3-e6',
      prompt: 'איך אומרים באנגלית?',
      word: 'התיק הזה יפה יותר.',
      options: ['This bag is beautifuler.', 'This bag is more beautiful.', 'This bag is most beautiful.', 'This bag is beautiful than.'],
      correctIndex: 1,
    },
    {
      type: 'order',
      id: 'a2-u2-l3-e7',
      prompt: 'בנו את המשפט באנגלית',
      sentence: 'התפוחים האלה גדולים יותר.',
      answer: ['These', 'apples', 'are', 'bigger.'],
      extras: ['more'],
    },
    {
      type: 'speak',
      id: 'a2-u2-l3-e8',
      prompt: 'הקריאו את המשפט בקול',
      sentence: 'This stall is cheaper than that one.',
      translation: 'הדוכן הזה זול יותר מההוא.',
    },
  ],
};
