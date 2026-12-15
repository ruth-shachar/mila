import type { LessonContent } from '../types';

// A2 · יחידה 1 · שיעור 3: לא, תודה. שלילה ושאלות.
// בסיפור: ארוחת צהריים בקפיטריה, ונועה טועמת fish and chips.
export const lesson: LessonContent = {
  id: 'a2-u1-l3',
  title: 'לא, תודה',
  subtitle: "שלילה ושאלות: don't, didn't, Do you…?",
  tip: {
    title: "don't, doesn't, didn't",
    points: [
      { text: 'באנגלית לא אומרים I not like. צריך מילת עזר:', example: "I don't like mushrooms." },
      { text: "על he, she או it משתמשים ב-doesn't:", example: "Leo doesn't like the rain." },
      { text: "בעבר didn't מתאים לכולם, והפועל חוזר לצורה הרגילה (לא didn't went):", example: "We didn't go." },
      { text: 'שאלה מתחילים ב-Do, Does או Did:', example: 'Do you like football?' },
    ],
    examples: [
      { en: "I don't like mushrooms.", he: 'אני לא אוהב/ת פטריות.' },
      { en: "Leo doesn't like the rain.", he: 'ליאו לא אוהב גשם.' },
      { en: "We didn't see the movie.", he: 'לא ראינו את הסרט.' },
      { en: 'Do you like football?', he: 'את/ה אוהב/ת כדורגל?' },
    ],
  },
  exercises: [
    {
      type: 'fill',
      id: 'a2-u1-l3-e1',
      prompt: 'השלימו את המשפט',
      sentence: 'I ___ like mushrooms.',
      translation: 'אני לא אוהב/ת פטריות.',
      options: ['not', "don't", "doesn't"],
      correctIndex: 1,
      explanation: "באנגלית צריך מילת עזר לשלילה: I don't like. 'I not like' זו טעות נפוצה של דוברי עברית.",
    },
    {
      type: 'fill',
      id: 'a2-u1-l3-e2',
      prompt: 'השלימו את המשפט',
      sentence: 'Leo ___ like the rain.',
      translation: 'ליאו לא אוהב גשם.',
      options: ["don't", "doesn't", 'not'],
      correctIndex: 1,
      explanation: "על he/she/it משתמשים ב-doesn't (וה-s עוברת אליה, לכן like בלי s).",
    },
    {
      type: 'fill',
      id: 'a2-u1-l3-e3',
      prompt: 'השלימו את המשפט',
      sentence: "We didn't ___ the bus.",
      translation: 'לא פספסנו את האוטובוס.',
      options: ['miss', 'missed', 'missing'],
      correctIndex: 0,
      explanation: "אחרי didn't הפועל חוזר לצורה הרגילה: didn't miss, ולא didn't missed.",
    },
    {
      type: 'order',
      id: 'a2-u1-l3-e4',
      prompt: 'בנו את השאלה באנגלית',
      sentence: 'את/ה אוהב/ת כדורגל?',
      answer: ['Do', 'you', 'like', 'football?'],
      extras: ['Are'],
    },
    {
      type: 'dialogue',
      id: 'a2-u1-l3-e5',
      prompt: 'את/ה נועה. בחרו מה לענות',
      scene: '🍽️ ארוחת צהריים בקפיטריה',
      lines: [
        { kind: 'say', speaker: 'Sam', text: 'Do you like fish and chips?', translation: "את אוהבת פיש אנד צ'יפס?" },
        { kind: 'choose', options: ["I not know. I didn't tried it.", "I don't know. I never tried it!", "I doesn't know."], correctIndex: 1 },
        { kind: 'say', speaker: 'Sam', text: "What? You didn't try fish and chips? Here, take some!", translation: "מה? לא טעמת פיש אנד צ'יפס? הנה, קחי קצת!" },
        { kind: 'choose', options: ['Thanks! Mmm, I like it!', "Thanks! I liked not.", "No, I don't eat never."], correctIndex: 0 },
        { kind: 'say', speaker: 'Sam', text: 'Welcome to England!', translation: 'ברוכה הבאה לאנגליה!' },
      ],
    },
    {
      type: 'choice',
      id: 'a2-u1-l3-e6',
      prompt: 'מה הפירוש בעברית?',
      word: "I didn't sleep well.",
      options: ['אני לא ישן/ה טוב.', 'לא ישנתי טוב.', 'לא אישן טוב.', 'ישנתי טוב.'],
      correctIndex: 1,
    },
    {
      type: 'speak',
      id: 'a2-u1-l3-e7',
      prompt: 'הקריאו את המשפט בקול',
      sentence: 'Do you like football?',
      translation: 'את/ה אוהב/ת כדורגל?',
    },
  ],
};
