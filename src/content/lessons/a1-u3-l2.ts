import type { LessonContent } from '../types';

// A1 · יחידה 3 · שיעור 2: איפה ליאו?
// בסיפור: ליאו שוב נעלם, וכולם מחפשים אותו בבית.
export const lesson: LessonContent = {
  id: 'a1-u3-l2',
  title: 'איפה ליאו?',
  subtitle: 'in, on, under, next to',
  tip: {
    title: 'איפה זה? in, on, under, next to',
    points: [
      { text: 'in = בתוך', example: 'Leo is in the box.' },
      { text: 'on = על', example: 'Leo is on the sofa.' },
      { text: 'under = מתחת', example: 'Leo is under the bed.' },
      { text: 'next to = ליד', example: 'Leo is next to the door.' },
      { text: 'שואלים "איפה?" עם Where is:', example: 'Where is Leo?' },
    ],
    examples: [
      { en: 'Where is Leo?', he: 'איפה ליאו?' },
      { en: 'He is under the table.', he: 'הוא מתחת לשולחן.' },
      { en: 'The book is on the chair.', he: 'הספר על הכיסא.' },
    ],
  },
  exercises: [
    {
      type: 'video',
      id: 'a1-u3-l2-e1',
      prompt: 'צפו בסרטון וענו על השאלות',
      title: 'Where is Leo?',
      place: '🔍',
      props: ['🛏️', '📦', '🪑'],
      lines: [
        { speaker: 'Sam', text: 'Where is Leo?', translation: 'איפה ליאו?', show: '❓🐱' },
        { speaker: 'Noa', text: 'Is he under the bed?', translation: 'הוא מתחת למיטה?', show: '🛏️' },
        { speaker: 'Sam', text: 'No, he is not under the bed.', translation: 'לא, הוא לא מתחת למיטה.' },
        { speaker: 'Grandma Ruth', text: 'Is he in the box?', translation: 'הוא בתוך הארגז?', show: '📦' },
        { speaker: 'Leo', text: 'Meow!', translation: 'מיאו!' },
        { speaker: 'Noa', text: 'Yes! He is in the box!', translation: 'כן! הוא בתוך הארגז!', show: '📦🐱' },
      ],
      questions: [
        { question: 'איפה ליאו לא היה?', options: ['מתחת למיטה', 'בתוך הארגז'], correctIndex: 0 },
        { question: 'איפה מצאו את ליאו?', options: ['על הספה', 'בתוך הארגז', 'ליד הדלת'], correctIndex: 1 },
      ],
    },
    {
      type: 'match',
      id: 'a1-u3-l2-e2',
      prompt: 'התאימו כל מילה לתרגום שלה',
      pairs: [
        { en: 'in', he: 'בתוך' },
        { en: 'on', he: 'על' },
        { en: 'under', he: 'מתחת' },
        { en: 'next to', he: 'ליד' },
      ],
    },
    {
      type: 'picture',
      id: 'a1-u3-l2-e3',
      prompt: 'מה רואים בתמונה?',
      emoji: '🐱📦',
      options: ['Leo is in the box.', 'Leo is under the box.', 'Leo is next to the box.'],
      correctIndex: 0,
    },
    {
      type: 'fill',
      id: 'a1-u3-l2-e4',
      prompt: 'השלימו את המשפט',
      sentence: 'Leo is sleeping ___ the sofa.',
      translation: 'ליאו ישן על הספה.',
      options: ['on', 'under', 'in'],
      correctIndex: 0,
      explanation: '"על" = on.',
    },
    {
      type: 'fill',
      id: 'a1-u3-l2-e5',
      prompt: 'השלימו את המשפט',
      sentence: 'My bag is ___ the table.',
      translation: 'התיק שלי מתחת לשולחן.',
      options: ['on', 'under', 'next'],
      correctIndex: 1,
      explanation: '"מתחת" = under.',
    },
    {
      type: 'order',
      id: 'a1-u3-l2-e6',
      prompt: 'בנו את המשפט באנגלית',
      sentence: 'החתול ליד הדלת.',
      answer: ['The', 'cat', 'is', 'next', 'to', 'the', 'door.'],
      extras: ['on'],
    },
    {
      type: 'dialogue',
      id: 'a1-u3-l2-e7',
      prompt: 'את/ה נועה. בחרו מה לענות',
      scene: '🔑 סבתא רות מחפשת משהו',
      lines: [
        { kind: 'say', speaker: 'Grandma Ruth', text: 'Noa, where are my glasses?', translation: 'נועה, איפה המשקפיים שלי?' },
        { kind: 'choose', options: ["They're on your head!", "They're my head!", 'Where is head?'], correctIndex: 0 },
        { kind: 'say', speaker: 'Grandma Ruth', text: 'Oh! Thank you, dear. And my keys?', translation: 'אה! תודה, יקירתי. והמפתחות שלי?' },
        { kind: 'choose', options: ["They're under Leo.", "They're Leo.", 'Leo is keys.'], correctIndex: 0 },
        { kind: 'say', speaker: 'Leo', text: 'Meow!', translation: 'מיאו!' },
      ],
    },
    {
      type: 'speak',
      id: 'a1-u3-l2-e8',
      prompt: 'הקריאו את המשפט בקול',
      sentence: 'Where is Leo?',
      translation: 'איפה ליאו?',
    },
  ],
};
