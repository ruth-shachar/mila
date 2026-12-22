import type { LessonContent } from '../types';

// A2 · יחידה 3 · שיעור 2: הזמנות
// בסיפור: נועה מזמינה את החברים של סאם. מישהו מסכים, ומישהו לא יכול לבוא.
export const lesson: LessonContent = {
  id: 'a2-u3-l2',
  title: 'הזמנות',
  subtitle: 'Would you like to…? · I’d love to',
  tip: {
    title: 'מזמינים, מסכימים ומסרבים בנימוס',
    points: [
      { text: 'הזמנה מנומסת: Would you like to ואז פועל:', example: 'Would you like to come to a party?' },
      { text: 'מסכימים בשמחה:', example: "I'd love to! · Sure, sounds great!" },
      { text: 'מסרבים בנימוס: קודם מצטערים, ואז נותנים סיבה:', example: "I'm sorry, I can't. I'm visiting my aunt." },
      { text: 'שימו לב: I’d love to זה קיצור של I would love to.', example: "I'd love to = I would love to" },
    ],
    examples: [
      { en: 'Would you like to come?', he: 'את/ה רוצה לבוא?' },
      { en: "I'd love to!", he: 'אשמח מאוד!' },
      { en: "Sorry, I can't make it.", he: 'סליחה, אני לא אוכל להגיע.' },
    ],
  },
  exercises: [
    {
      type: 'video',
      id: 'a2-u3-l2-e1',
      prompt: 'צפו בסרטון וענו על השאלות',
      title: 'Invitations',
      place: '📱',
      props: ['🏫', '🎒', '📅'],
      lines: [
        { speaker: 'Noa', text: "Would you like to come to Sam's surprise party on Saturday?", translation: 'את רוצה לבוא למסיבת ההפתעה של סאם בשבת?', show: '🎉' },
        { speaker: 'Lily', text: "I'd love to! What time does it start?", translation: 'אשמח מאוד! באיזו שעה זה מתחיל?', show: '🕓' },
        { speaker: 'Noa', text: "At four o'clock, in Grandma Ruth's garden.", translation: 'בארבע, בגינה של סבתא רות.', show: '🏡' },
        { speaker: 'Itai', text: "I'm sorry, I can't come. I have a football match.", translation: 'אני מצטער, אני לא יכול לבוא. יש לי משחק כדורגל.', show: '⚽' },
        { speaker: 'Noa', text: "Itai, you're my brother. You live here!", translation: 'איתי, אתה אח שלי. אתה גר פה!', show: '😂' },
      ],
      questions: [
        { question: 'באיזו שעה מתחילה המסיבה?', options: ['בשתיים', 'בארבע', 'בשש'], correctIndex: 1 },
        { question: 'למה איתי אומר שהוא לא יכול לבוא?', options: ['יש לו משחק כדורגל', 'הוא חולה', 'הוא אצל סבתא'], correctIndex: 0 },
      ],
    },
    {
      type: 'match',
      id: 'a2-u3-l2-e2',
      prompt: 'התאימו כל מילה לתרגום שלה',
      pairs: [
        { en: 'party', he: 'מסיבה' },
        { en: 'garden', he: 'גינה' },
        { en: 'start', he: 'להתחיל' },
        { en: 'match', he: 'משחק (תחרות)' },
        { en: 'sorry', he: 'מצטער/ת' },
      ],
    },
    {
      type: 'fill',
      id: 'a2-u3-l2-e3',
      prompt: 'השלימו את המשפט',
      sentence: 'Would you like ___ to the cinema?',
      translation: 'את/ה רוצה לבוא לקולנוע?',
      options: ['come', 'to come', 'coming'],
      correctIndex: 1,
      explanation: 'אחרי would like בא to ופועל.',
    },
    {
      type: 'fill',
      id: 'a2-u3-l2-e4',
      prompt: 'השלימו את המשפט',
      sentence: "I'd ___ to come!",
      translation: 'אשמח מאוד לבוא!',
      options: ['love', 'loving', 'loves'],
      correctIndex: 0,
      explanation: "אחרי I'd (I would) בא הפועל בצורה הבסיסית.",
    },
    {
      type: 'dialogue',
      id: 'a2-u3-l2-e5',
      prompt: 'השלימו את השיחה',
      lines: [
        { kind: 'say', speaker: 'Sam', text: 'Would you like to play football tomorrow?', translation: 'את רוצה לשחק כדורגל מחר?' },
        { kind: 'choose', options: ["I'm sorry, I can't. I have a lot of homework.", 'No.', 'Yes, I would like football.'], correctIndex: 0 },
        { kind: 'say', speaker: 'Sam', text: 'No problem. Maybe next week?', translation: 'אין בעיה. אולי בשבוע הבא?' },
        { kind: 'choose', options: ['Sure, sounds great!', 'I am football.', 'Maybe yesterday.'], correctIndex: 0 },
      ],
    },
    {
      type: 'write',
      id: 'a2-u3-l2-e6',
      prompt: 'כתבו את המשפט באנגלית',
      sentence: 'את/ה רוצה לבוא למסיבה שלי?',
      answers: ['Would you like to come to my party?', 'Do you want to come to my party?'],
      hint: 'התחילו ב-Would',
    },
    {
      type: 'order',
      id: 'a2-u3-l2-e7',
      prompt: 'בנו את המשפט באנגלית',
      sentence: 'סליחה, אני לא יכול/ה לבוא.',
      answer: ["Sorry,", 'I', "can't", 'come.'],
      extras: ["don't"],
    },
    {
      type: 'listen',
      id: 'a2-u3-l2-e8',
      prompt: 'הקשיבו ובחרו מה שמעתם',
      audio: 'What time does it start?',
      options: ['What time does it start?', 'What time is it?', 'When does it stop?'],
      correctIndex: 0,
    },
    {
      type: 'speak',
      id: 'a2-u3-l2-e9',
      prompt: 'הקריאו את המשפט בקול',
      sentence: "I'd love to! What time does it start?",
      translation: 'אשמח מאוד! באיזו שעה זה מתחיל?',
    },
  ],
};
