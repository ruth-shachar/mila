import type { LessonContent } from '../types';

// A1 · יחידה 3 · שיעור 4: סבתא יודעת לעשות הכול
// בסיפור: מתברר שסבתא רות יודעת לנגן, לבשל ואפילו לשחק כדורגל.
export const lesson: LessonContent = {
  id: 'a1-u3-l4',
  title: 'מה אפשר לעשות?',
  subtitle: "I can… · I can't…",
  tip: {
    title: "can ו-can't",
    points: [
      { text: 'can = יכול/ה או יודע/ת. אחריו בא הפועל, בלי to:', example: 'I can swim.' },
      { text: "לא יכולים: can't", example: "Leo can't swim." },
      { text: 'can לא משתנה: אין s גם עם he ו-she.', example: 'She can cook. (ולא she cans)' },
      { text: 'שואלים: מתחילים ב-Can:', example: 'Can you sing?' },
    ],
    examples: [
      { en: 'Grandma Ruth can play the piano.', he: 'סבתא רות יודעת לנגן בפסנתר.' },
      { en: "I can't cook.", he: 'אני לא יודע/ת לבשל.' },
      { en: 'Can you help me?', he: 'את/ה יכול/ה לעזור לי?' },
    ],
  },
  exercises: [
    {
      type: 'video',
      id: 'a1-u3-l4-e1',
      prompt: 'צפו בסרטון וענו על השאלות',
      title: 'Grandma can!',
      place: '🎹',
      props: ['🎹', '🪴', '⚽'],
      lines: [
        { speaker: 'Noa', text: 'Grandma Ruth, can you play the piano?', translation: 'סבתא רות, את יודעת לנגן בפסנתר?', show: '🎹' },
        { speaker: 'Grandma Ruth', text: 'Yes, I can! And I can sing.', translation: 'כן! ואני גם יודעת לשיר.', show: '🎶' },
        { speaker: 'Sam', text: 'She can play football too!', translation: 'היא יודעת גם לשחק כדורגל!', show: '⚽' },
        { speaker: 'Noa', text: 'Really? I can\'t play football.', translation: 'באמת? אני לא יודעת לשחק כדורגל.' },
        { speaker: 'Grandma Ruth', text: 'No problem. I can teach you!', translation: 'אין בעיה. אני יכולה ללמד אותך!' },
        { speaker: 'Leo', text: 'Meow!', translation: 'מיאו!' },
        { speaker: 'Sam', text: "And Leo can't do anything. He just sleeps!", translation: 'וליאו לא יודע לעשות כלום. הוא רק ישן!', show: '😴' },
      ],
      questions: [
        { question: 'מה סבתא רות יודעת לעשות?', options: ['לנגן ולשיר', 'רק לבשל', 'לשחות'], correctIndex: 0 },
        { question: 'מה נועה לא יודעת לעשות?', options: ['לשיר', 'לשחק כדורגל', 'לבשל'], correctIndex: 1 },
      ],
    },
    {
      type: 'match',
      id: 'a1-u3-l4-e2',
      prompt: 'התאימו כל מילה לתרגום שלה',
      pairs: [
        { en: 'swim', he: 'לשחות' },
        { en: 'sing', he: 'לשיר' },
        { en: 'cook', he: 'לבשל' },
        { en: 'dance', he: 'לרקוד' },
      ],
    },
    {
      type: 'fill',
      id: 'a1-u3-l4-e3',
      prompt: 'השלימו את המשפט',
      sentence: 'Grandma Ruth can ___ the piano.',
      translation: 'סבתא רות יודעת לנגן בפסנתר.',
      options: ['play', 'plays', 'to play'],
      correctIndex: 0,
      explanation: 'אחרי can בא הפועל כמו שהוא: can play (בלי s ובלי to).',
    },
    {
      type: 'choice',
      id: 'a1-u3-l4-e4',
      prompt: 'איך אומרים באנגלית?',
      word: 'ליאו לא יודע לשחות.',
      options: ["Leo can't swim.", "Leo can't swims.", 'Leo not can swim.', "Leo doesn't can swim."],
      correctIndex: 0,
    },
    {
      type: 'order',
      id: 'a1-u3-l4-e5',
      prompt: 'בנו את המשפט באנגלית',
      sentence: 'את/ה יכול/ה לעזור לי?',
      answer: ['Can', 'you', 'help', 'me?'],
      extras: ['to'],
    },
    {
      type: 'dialogue',
      id: 'a1-u3-l4-e6',
      prompt: 'את/ה נועה. בחרו מה לענות',
      scene: '🎤 סאם מתכנן הופעה',
      lines: [
        { kind: 'say', speaker: 'Sam', text: 'Can you sing, Noa?', translation: 'את יודעת לשיר, נועה?' },
        { kind: 'choose', options: ['Yes, I can sing.', 'Yes, I can sings.', 'Yes, I sing can.'], correctIndex: 0 },
        { kind: 'say', speaker: 'Sam', text: 'Great! Can you dance?', translation: 'מעולה! את יודעת לרקוד?' },
        { kind: 'choose', options: ["No, I can't dance.", "No, I don't can dance.", 'No, I not dance can.'], correctIndex: 0 },
        { kind: 'say', speaker: 'Sam', text: "That's OK. I can't dance too!", translation: 'זה בסדר. גם אני לא יודע לרקוד!' },
      ],
    },
    {
      type: 'listen',
      id: 'a1-u3-l4-e7',
      prompt: 'הקשיבו ובחרו מה שמעתם',
      audio: 'I can swim.',
      options: ['I can swim.', "I can't swim.", 'I can sing.'],
      correctIndex: 0,
    },
    {
      type: 'speak',
      id: 'a1-u3-l4-e8',
      prompt: 'הקריאו את המשפט בקול',
      sentence: 'Can you help me, please?',
      translation: 'את/ה יכול/ה לעזור לי, בבקשה?',
    },
  ],
};
