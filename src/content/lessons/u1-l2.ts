import type { LessonContent } from '../types';

// A1 · יחידה 1 · שיעור 2: מי אני
// בסיפור: סאם מכיר לנועה את סבתא רות.
export const lesson: LessonContent = {
  id: 'u1-l2',
  title: 'מי אני',
  subtitle: "My name is, I'm, Where are you from?",
  tip: {
    title: "I am = I'm",
    points: [
      { text: 'בעברית אומרים "אני נועה". באנגלית חייבים להוסיף את המילה am:', example: 'I am Noa.' },
      { text: "בשיחה רגילה מקצרים: I am הופך ל-I'm. הגרש (') מסמן שאות נעלמה.", example: "I'm Noa." },
      { text: 'אותו דבר קורה עם What is:', example: "What's your name?" },
    ],
    examples: [
      { en: "I'm Noa.", he: 'אני נועה.' },
      { en: "I'm from Israel.", he: 'אני מישראל.' },
      { en: "What's your name?", he: "איך קוראים לך? (What is = What's)" },
    ],
  },
  exercises: [
    {
      type: 'choice',
      id: 'u1-l2-e1',
      prompt: 'איך אומרים באנגלית?',
      word: 'קוראים לי…',
      options: ['My name is…', 'I am from…', 'Nice to meet you', 'How are you?'],
      correctIndex: 0,
    },
    {
      type: 'fill',
      id: 'u1-l2-e2',
      prompt: 'השלימו את המשפט',
      sentence: 'I ___ from Israel.',
      translation: 'אני מישראל.',
      options: ['am', 'is', 'are'],
      correctIndex: 0,
      explanation: 'אחרי I תמיד באה המילה am.',
    },
    {
      type: 'fill',
      id: 'u1-l2-e3',
      prompt: 'השלימו את המשפט',
      sentence: 'My name ___ Sam.',
      translation: 'קוראים לי סאם.',
      options: ['am', 'is', 'are'],
      correctIndex: 1,
      explanation: 'My name (השם שלי) הוא דבר אחד, ולכן משתמשים ב-is. בעברית מדלגים על המילה הזו, באנגלית חייבים אותה.',
    },
    {
      type: 'listen',
      id: 'u1-l2-e4',
      prompt: 'הקשיבו ובחרו מה שמעתם',
      audio: 'Nice to meet you',
      options: ['Nice to see you', 'Nice to meet you', 'Nice to eat you'],
      correctIndex: 1,
    },
    {
      type: 'dialogue',
      id: 'u1-l2-e5',
      prompt: 'את/ה נועה. בחרו מה לענות',
      scene: '🏠 סאם מכיר לנועה את סבתא שלו, רות',
      lines: [
        { kind: 'say', speaker: 'Grandma Ruth', text: "Hello, dear! What's your name?", translation: 'שלום, יקירתי! איך קוראים לך?' },
        { kind: 'choose', options: ["I'm Ruth.", 'My name is Noa.', "I'm from London."], correctIndex: 1 },
        { kind: 'say', speaker: 'Grandma Ruth', text: 'Nice to meet you, Noa! Where are you from?', translation: 'נעים להכיר, נועה! מאיפה את?' },
        { kind: 'choose', options: ["I'm from Israel.", "I'm Israel.", 'My name is Israel.'], correctIndex: 0 },
        { kind: 'say', speaker: 'Grandma Ruth', text: 'Israel! How lovely. Come in, come in!', translation: 'ישראל! איזה יופי. היכנסי, היכנסי!' },
        { kind: 'choose', options: ["I'm fine.", 'Goodbye!', 'Thank you!'], correctIndex: 2 },
      ],
    },
    {
      type: 'order',
      id: 'u1-l2-e6',
      prompt: 'בנו את המשפט באנגלית',
      sentence: 'אני מישראל.',
      answer: ["I'm", 'from', 'Israel.'],
      extras: ['am'],
    },
    {
      type: 'choice',
      id: 'u1-l2-e7',
      prompt: 'מה הפירוש בעברית?',
      word: 'Where are you from?',
      options: ['מי את/ה?', 'מאיפה את/ה?', 'איך קוראים לך?', 'מה שלומך?'],
      correctIndex: 1,
    },
    {
      type: 'speak',
      id: 'u1-l2-e8',
      prompt: 'הקריאו את המשפט בקול',
      sentence: 'Nice to meet you.',
      translation: 'נעים להכיר.',
    },
  ],
};
