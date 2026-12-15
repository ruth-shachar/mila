import type { LessonContent } from '../types';

// A1 · יחידה 1 · שיעור 1: שלום!
// בסיפור: נועה נוחתת בלונדון ופוגשת את סאם, השכן החדש.
export const lesson: LessonContent = {
  id: 'u1-l1',
  title: 'שלום!',
  subtitle: 'Hello, Hi, Goodbye, Thank you',
  tip: {
    title: 'Hello או Hi?',
    points: [
      { text: 'שתי המילים אומרות "שלום". Hi קלילה יותר, ומתאימה לחברים.', example: 'Hi, Sam!' },
      { text: 'בבוקר, עד הצהריים, אומרים:', example: 'Good morning!' },
      { text: 'כשנפרדים אומרים:', example: 'Goodbye! / Bye!' },
    ],
    examples: [
      { en: 'Hello!', he: 'שלום!' },
      { en: 'Hi, Sam!', he: 'היי, סאם!' },
      { en: 'Good morning!', he: 'בוקר טוב!' },
      { en: 'Goodbye!', he: 'להתראות!' },
    ],
  },
  exercises: [
    {
      type: 'choice',
      id: 'u1-l1-e1',
      prompt: 'איך אומרים באנגלית?',
      word: 'שלום',
      options: ['Thank you', 'Hello', 'Goodbye', 'Please'],
      correctIndex: 1,
    },
    {
      type: 'listen',
      id: 'u1-l1-e2',
      prompt: 'הקשיבו ובחרו מה שמעתם',
      audio: 'Good morning',
      options: ['Good night', 'Goodbye', 'Good morning', 'Good luck'],
      correctIndex: 2,
    },
    {
      type: 'choice',
      id: 'u1-l1-e3',
      prompt: 'מה הפירוש בעברית?',
      word: 'Thank you',
      options: ['בבקשה', 'סליחה', 'תודה', 'שלום'],
      correctIndex: 2,
    },
    {
      type: 'dialogue',
      id: 'u1-l1-e4',
      prompt: 'את/ה נועה. בחרו מה לענות',
      scene: '🛬 נועה נוחתת בלונדון. סאם, השכן החדש, מחכה בחוץ.',
      lines: [
        { kind: 'say', speaker: 'Sam', text: 'Hi! Are you Noa?', translation: 'היי! את נועה?' },
        { kind: 'choose', options: ['Yes! Hi!', 'Goodbye!', 'Thank you!'], correctIndex: 0 },
        { kind: 'say', speaker: 'Sam', text: "Welcome to London! I'm Sam.", translation: 'ברוכה הבאה ללונדון! אני סאם.' },
        { kind: 'choose', options: ['Good night, Sam!', 'Hello, Sam!', 'Please, Sam!'], correctIndex: 1 },
        { kind: 'say', speaker: 'Sam', text: 'This is for you. A map of London!', translation: 'זה בשבילך. מפה של לונדון!' },
        { kind: 'choose', options: ['Hello!', 'Goodbye!', 'Thank you!'], correctIndex: 2 },
      ],
    },
    {
      type: 'match',
      id: 'u1-l1-e5',
      prompt: 'התאימו כל מילה לתרגום שלה',
      pairs: [
        { en: 'Hello', he: 'שלום' },
        { en: 'Goodbye', he: 'להתראות' },
        { en: 'Thank you', he: 'תודה' },
        { en: 'Please', he: 'בבקשה' },
        { en: 'Good morning', he: 'בוקר טוב' },
      ],
    },
    {
      type: 'order',
      id: 'u1-l1-e6',
      prompt: 'בנו את המשפט באנגלית',
      sentence: 'בוקר טוב, סאם!',
      answer: ['Good', 'morning,', 'Sam!'],
      extras: ['night,'],
    },
    {
      type: 'fill',
      id: 'u1-l1-e7',
      prompt: 'השלימו את המשפט',
      sentence: '___, Noa! See you tomorrow.',
      translation: 'להתראות, נועה! נתראה מחר.',
      options: ['Hello', 'Goodbye', 'Please'],
      correctIndex: 1,
      explanation: 'כשנפרדים אומרים Goodbye (או Bye). את Hello אומרים כשנפגשים.',
    },
    {
      type: 'speak',
      id: 'u1-l1-e8',
      prompt: 'הקריאו את המשפט בקול',
      sentence: 'Good morning, Sam!',
      translation: 'בוקר טוב, סאם!',
    },
  ],
};
