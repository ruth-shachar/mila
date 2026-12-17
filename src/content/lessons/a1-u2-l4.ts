import type { LessonContent } from '../types';

// A1 · יחידה 2 · שיעור 4: איך הם נראים?
// בסיפור: סבתא רות שואלת איך נראית המשפחה של נועה.
export const lesson: LessonContent = {
  id: 'a1-u2-l4',
  title: 'איך הם נראים?',
  subtitle: 'tall, short · brown eyes, long hair',
  tip: {
    title: 'מתארים אנשים',
    points: [
      { text: 'גובה מתארים עם is. "אבא שלי גבוה" זה:', example: 'My dad is tall.' },
      { text: 'שיער ועיניים מתארים עם has, והתיאור בא לפני המילה. "יש לה עיניים חומות" זה:', example: 'She has brown eyes.' },
      { text: 'hair ("שיער") תמיד ביחיד, בלי s. "יש לו שיער ארוך" זה:', example: 'He has long hair.' },
    ],
    examples: [
      { en: 'Itai is short.', he: 'איתי נמוך.' },
      { en: 'Mum has long black hair.', he: 'לאמא יש שיער שחור ארוך.' },
      { en: 'Sam has blue eyes.', he: 'לסאם יש עיניים כחולות.' },
    ],
  },
  exercises: [
    {
      type: 'match',
      id: 'a1-u2-l4-e1',
      prompt: 'התאימו כל מילה לתרגום שלה',
      pairs: [
        { en: 'tall', he: 'גבוה' },
        { en: 'short', he: 'נמוך / קצר' },
        { en: 'long', he: 'ארוך' },
        { en: 'hair', he: 'שיער' },
        { en: 'eyes', he: 'עיניים' },
      ],
    },
    {
      type: 'choice',
      id: 'a1-u2-l4-e2',
      prompt: 'איך אומרים באנגלית?',
      word: 'יש לה עיניים חומות.',
      options: ['She has eyes brown.', 'She has brown eyes.', 'She is brown eyes.', 'She have brown eyes.'],
      correctIndex: 1,
    },
    {
      type: 'fill',
      id: 'a1-u2-l4-e3',
      prompt: 'השלימו את המשפט',
      sentence: 'My dad ___ very tall.',
      translation: 'אבא שלי גבוה מאוד.',
      options: ['has', 'is', 'have'],
      correctIndex: 1,
      explanation: 'גובה מתארים עם is: My dad is tall.',
    },
    {
      type: 'fill',
      id: 'a1-u2-l4-e4',
      prompt: 'השלימו את המשפט',
      sentence: 'Mum has long black ___.',
      translation: 'לאמא יש שיער שחור ארוך.',
      options: ['hairs', 'hair', 'a hair'],
      correctIndex: 1,
      explanation: 'hair תמיד ביחיד: long hair (ולא hairs).',
    },
    {
      type: 'listen',
      id: 'a1-u2-l4-e5',
      prompt: 'הקשיבו ובחרו מה שמעתם',
      audio: 'Sam has blue eyes.',
      options: ['Sam has blue eyes.', 'Sam has two eyes.', 'Sam is blue.'],
      correctIndex: 0,
    },
    {
      type: 'order',
      id: 'a1-u2-l4-e6',
      prompt: 'בנו את המשפט באנגלית',
      sentence: 'לאיתי יש שיער קצר.',
      answer: ['Itai', 'has', 'short', 'hair.'],
      extras: ['is'],
    },
    {
      type: 'story',
      id: 'a1-u2-l4-e7',
      prompt: 'קראו או הקשיבו, וענו על השאלות',
      title: "Noa's family",
      text: 'My dad is very tall. He has short brown hair. My mum has long black hair and green eyes. My little brother, Itai, is eight. He is short and very funny. He has a football. He plays all day!',
      translation: 'אבא שלי גבוה מאוד. יש לו שיער חום קצר. לאמא שלי יש שיער שחור ארוך ועיניים ירוקות. אחי הקטן, איתי, בן שמונה. הוא נמוך ומאוד מצחיק. יש לו כדורגל. הוא משחק כל היום!',
      questions: [
        { question: 'מי גבוה מאוד?', options: ['Mum', 'Dad', 'Itai'], correctIndex: 1 },
        { question: 'איזה צבע העיניים של אמא?', options: ['ירוקות', 'חומות', 'כחולות'], correctIndex: 0 },
        { question: 'בן כמה איתי?', options: ['שש', 'שמונה', 'עשר'], correctIndex: 1 },
      ],
    },
    {
      type: 'speak',
      id: 'a1-u2-l4-e8',
      prompt: 'הקריאו את המשפט בקול',
      sentence: 'My dad is very tall.',
      translation: 'אבא שלי גבוה מאוד.',
    },
  ],
};
