import type { LessonContent } from '../types';

// A1 · יחידה 2 · שיעור 3: יש לי
// בסיפור: סאם ונועה משווים: מי יש לו אחים, חיות ומה עוד.
export const lesson: LessonContent = {
  id: 'a1-u2-l3',
  title: 'יש לי',
  subtitle: 'I have… · She has…',
  tip: {
    title: 'have ו-has',
    points: [
      { text: 'באנגלית אין "יש לי". אומרים "אני מחזיק/ה": I have.', example: 'I have a brother.' },
      { text: 'עם he, she ו-it (ועם שם של אדם אחד) have הופך ל-has:', example: 'Sam has a grandma.' },
      { text: 'עם I, you, we ו-they נשאר have:', example: 'We have a cat.' },
    ],
    examples: [
      { en: 'I have a little brother.', he: 'יש לי אח קטן.' },
      { en: 'She has two sisters.', he: 'יש לה שתי אחיות.' },
      { en: 'Leo has a pink nose.', he: 'לליאו יש אף ורוד.' },
    ],
  },
  exercises: [
    {
      type: 'fill',
      id: 'a1-u2-l3-e1',
      prompt: 'השלימו את המשפט',
      sentence: 'I ___ a little brother.',
      translation: 'יש לי אח קטן.',
      options: ['has', 'have', 'am'],
      correctIndex: 1,
      explanation: 'עם I תמיד have.',
    },
    {
      type: 'fill',
      id: 'a1-u2-l3-e2',
      prompt: 'השלימו את המשפט',
      sentence: 'Sam ___ a funny grandma.',
      translation: 'לסאם יש סבתא מצחיקה.',
      options: ['have', 'is', 'has'],
      correctIndex: 2,
      explanation: 'סאם הוא אדם אחד (he), אז have הופך ל-has.',
    },
    {
      type: 'choice',
      id: 'a1-u2-l3-e3',
      prompt: 'איך אומרים באנגלית?',
      word: 'יש לנו חתול.',
      options: ['We has a cat.', 'We have a cat.', 'Us have a cat.', 'There is us a cat.'],
      correctIndex: 1,
    },
    {
      type: 'listen',
      id: 'a1-u2-l3-e4',
      prompt: 'הקשיבו ובחרו מה שמעתם',
      audio: 'She has two sisters.',
      options: ['She has two sisters.', 'He has two sisters.', 'She has two brothers.'],
      correctIndex: 0,
    },
    {
      type: 'order',
      id: 'a1-u2-l3-e5',
      prompt: 'בנו את המשפט באנגלית',
      sentence: 'לליאו יש אף ורוד.',
      answer: ['Leo', 'has', 'a', 'pink', 'nose.'],
      extras: ['have'],
    },
    {
      type: 'dialogue',
      id: 'a1-u2-l3-e6',
      prompt: 'את/ה נועה. בחרו מה לענות',
      scene: '🏡 נועה וסאם יושבים בגינה',
      lines: [
        { kind: 'say', speaker: 'Sam', text: 'Do you have brothers or sisters?', translation: 'יש לך אחים או אחיות?' },
        { kind: 'choose', options: ['I has one brother.', 'I have one brother.', 'I am one brother.'], correctIndex: 1 },
        { kind: 'say', speaker: 'Sam', text: "I don't. But I have Leo!", translation: 'לי אין. אבל יש לי את ליאו!' },
        { kind: 'choose', options: ["Leo is Grandma Ruth's cat!", 'Leo have a cat!', 'I am Leo!'], correctIndex: 0 },
        { kind: 'say', speaker: 'Sam', text: 'OK, OK. Leo has me!', translation: 'אוקיי, אוקיי. לליאו יש אותי!' },
      ],
    },
    {
      type: 'choice',
      id: 'a1-u2-l3-e7',
      prompt: 'איך אומרים באנגלית?',
      word: 'לסבתא רות יש מטבח גדול.',
      options: ['Grandma Ruth have a big kitchen.', 'Grandma Ruth has a big kitchen.'],
      correctIndex: 1,
    },
    {
      type: 'speak',
      id: 'a1-u2-l3-e8',
      prompt: 'הקריאו את המשפט בקול',
      sentence: 'I have a little brother.',
      translation: 'יש לי אח קטן.',
    },
  ],
};
