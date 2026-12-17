import type { LessonContent } from '../types';

// A1 · יחידה 2 · שיעור 1: המשפחה שלי
// בסיפור: נועה מראה לסאם תמונה של המשפחה שלה.
export const lesson: LessonContent = {
  id: 'a1-u2-l1',
  title: 'המשפחה שלי',
  subtitle: 'mum, dad, brother… This is my mum.',
  tip: {
    title: 'מציגים מישהו: This is',
    points: [
      { text: 'כשמראים או מציגים מישהו אחד, אומרים This is. "זאת אמא שלי" זה:', example: 'This is my mum.' },
      { text: 'המילה my ("שלי") באה לפני המילה, הפוך מעברית. "אח שלי" זה:', example: 'my brother' },
      { text: 'בבריטניה אומרים mum ו-dad. אלה המילים היום-יומיות ל"אמא" ו"אבא".', example: 'Mum and Dad' },
    ],
    examples: [
      { en: 'This is my dad.', he: 'זה אבא שלי.' },
      { en: 'This is my little brother.', he: 'זה אחי הקטן.' },
      { en: 'My family is in London.', he: 'המשפחה שלי בלונדון.' },
    ],
  },
  exercises: [
    {
      type: 'video',
      id: 'a1-u2-l1-e9',
      prompt: 'צפו בסרטון וענו על השאלות',
      title: "Noa's photo",
      place: '📱',
      props: ["🖼️","🛋️","🪴"],
      lines: [
        { speaker: "Sam", text: "Noa, what is that photo?", translation: "נועה, מה התמונה הזאת?" },
        { speaker: "Noa", text: "This is my family in Israel.", translation: "זאת המשפחה שלי בישראל.", show: "👨‍👩‍👧‍👦" },
        { speaker: "Noa", text: "This is my mum, and this is my dad.", translation: "זאת אמא שלי, וזה אבא שלי.", show: "👩 👨" },
        { speaker: "Sam", text: "And who is the boy?", translation: "ומי הילד?" },
        { speaker: "Noa", text: "That is my little brother, Itai.", translation: "זה אחי הקטן, איתי.", show: "🧒⚽" },
        { speaker: "Leo", text: "Meow!", translation: "מיאו!" },
        { speaker: "Sam", text: "Leo wants to be in the photo too!", translation: "ליאו רוצה להיות בתמונה גם!", show: "🐱📸" },
      ],
      questions: [
        { question: "מה נועה מראה לסאם?", options: ["תמונה של המשפחה","תמונה של ליאו","תמונה של לונדון"], correctIndex: 0 },
        { question: "מי הילד בתמונה?", options: ["סאם","איתי","אבא"], correctIndex: 1 },
      ],
    },
    {
      type: 'match',
      id: 'a1-u2-l1-e1',
      prompt: 'התאימו כל מילה לתרגום שלה',
      pairs: [
        { en: 'mum', he: 'אמא' },
        { en: 'dad', he: 'אבא' },
        { en: 'brother', he: 'אח' },
        { en: 'sister', he: 'אחות' },
        { en: 'family', he: 'משפחה' },
      ],
    },
    {
      type: 'choice',
      id: 'a1-u2-l1-e2',
      prompt: 'איך אומרים באנגלית?',
      word: 'זאת אמא שלי.',
      options: ['This is mum my.', 'This is my mum.', 'My this is mum.', 'Is this my mum.'],
      correctIndex: 1,
    },
    {
      type: 'listen',
      id: 'a1-u2-l1-e3',
      prompt: 'הקשיבו ובחרו מה שמעתם',
      audio: 'This is my brother.',
      options: ['This is my mother.', 'This is my brother.', 'This is my father.'],
      correctIndex: 1,
    },
    {
      type: 'order',
      id: 'a1-u2-l1-e4',
      prompt: 'בנו את המשפט באנגלית',
      sentence: 'זה אבא שלי.',
      answer: ['This', 'is', 'my', 'dad.'],
      extras: ['me'],
    },
    {
      type: 'fill',
      id: 'a1-u2-l1-e5',
      prompt: 'השלימו את המשפט',
      sentence: 'Sam, this is ___ sister.',
      translation: 'סאם, זאת אחותי.',
      options: ['me', 'my', 'I'],
      correctIndex: 1,
      explanation: 'my = שלי. היא באה לפני המילה: my sister. אי אפשר להגיד me sister.',
    },
    {
      type: 'dialogue',
      id: 'a1-u2-l1-e6',
      prompt: 'את/ה נועה. בחרו מה לענות',
      scene: '📷 נועה מראה לסאם תמונה בטלפון',
      lines: [
        { kind: 'say', speaker: 'Sam', text: 'Who is this?', translation: 'מי זה?' },
        { kind: 'choose', options: ['This is my dad.', 'I am dad.', 'Dad is this my.'], correctIndex: 0 },
        { kind: 'say', speaker: 'Sam', text: 'And the boy with the football?', translation: 'והילד עם הכדורגל?' },
        { kind: 'choose', options: ["That's my mum.", "That's my little brother, Itai.", "That's a cat."], correctIndex: 1 },
        { kind: 'say', speaker: 'Sam', text: 'Cool! He likes football, like me!', translation: 'מגניב! הוא אוהב כדורגל, כמוני!' },
      ],
    },
    {
      type: 'choice',
      id: 'a1-u2-l1-e7',
      prompt: 'מה הפירוש בעברית?',
      word: 'my family',
      options: ['המשפחה שלך', 'המשפחה שלי', 'הבית שלי', 'אמא שלי'],
      correctIndex: 1,
    },
    {
      type: 'speak',
      id: 'a1-u2-l1-e8',
      prompt: 'הקריאו את המשפט בקול',
      sentence: 'This is my family.',
      translation: 'זאת המשפחה שלי.',
    },
  ],
};
