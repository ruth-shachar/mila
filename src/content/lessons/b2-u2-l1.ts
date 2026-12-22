import type { LessonContent } from '../types';

// B2 · יחידה 2 · שיעור 1: כשהגעתי, הם כבר התחילו
// בסיפור: נועה מאחרת לאימון הדיבייט הראשון, וכשהיא מגיעה כולם כבר באמצע.
export const lesson: LessonContent = {
  id: 'b2-u2-l1',
  title: 'כשהגעתי, הם כבר התחילו',
  subtitle: 'Past Perfect: had started, had left',
  tip: {
    title: 'Past Perfect: העבר של העבר',
    points: [
      { text: 'כשמספרים על העבר, ורוצים להגיד שמשהו קרה עוד לפני כן, משתמשים ב-had וצורה שלישית:', example: 'When I arrived, they had already started.' },
      { text: 'הפעולה הראשונה (המוקדמת) ב-had, והשנייה ב-Past Simple:', example: 'The bus had left before I got to the station.' },
      { text: 'מילים שבאות הרבה עם הזמן הזה:', example: 'already · just · before · by the time' },
    ],
    examples: [
      { en: 'By the time we got there, the shop had closed.', he: 'עד שהגענו, החנות כבר נסגרה.' },
      { en: 'She had never spoken in public before.', he: 'היא אף פעם לא דיברה מול קהל לפני כן.' },
      { en: 'I realised I had forgotten my notes.', he: 'הבנתי ששכחתי את הרשימות שלי.' },
    ],
  },
  exercises: [
    {
      type: 'video',
      id: 'b2-u2-l1-e1',
      prompt: 'צפו בסרטון וענו על השאלות',
      title: 'Late for practice',
      place: '🏛️',
      props: ['📋', '⏰', '🎤'],
      lines: [
        { speaker: 'Noa', text: "Sorry I'm late! The bus had already left when I got to the stop.", translation: 'סליחה שאיחרתי! האוטובוס כבר יצא כשהגעתי לתחנה.', show: '🚌💨' },
        { speaker: 'Priya', text: "Don't worry. We had just started when you came in.", translation: 'אל תדאגי. בדיוק התחלנו כשנכנסת.', show: '⏰' },
        { speaker: 'Noa', text: 'Oh no, I realised I had left my notes at home!', translation: 'אוי לא, הבנתי שהשארתי את הרשימות שלי בבית!', show: '📝🏠' },
        { speaker: 'Priya', text: "It's fine. I had printed an extra copy, just in case.", translation: 'זה בסדר. הדפסתי עותק נוסף, ליתר ביטחון.', show: '📄' },
        { speaker: 'Noa', text: "Priya, you're a lifesaver!", translation: 'פרייה, הצלת אותי!', show: '🛟' },
      ],
      questions: [
        { question: 'למה נועה איחרה?', options: ['האוטובוס כבר יצא', 'היא קמה מאוחר', 'היא הלכה לאיבוד'], correctIndex: 0 },
        { question: 'מה פרייה עשתה מראש?', options: ['הזמינה מונית', 'הדפיסה עותק נוסף', 'כתבה את הנאום'], correctIndex: 1 },
      ],
    },
    {
      type: 'fill',
      id: 'b2-u2-l1-e2',
      prompt: 'השלימו את המשפט',
      sentence: 'When I arrived, the debate ___ already started.',
      translation: 'כשהגעתי, הוויכוח כבר התחיל.',
      options: ['has', 'had', 'was'],
      correctIndex: 1,
      explanation: 'קרה לפני שהגעתי: had + צורה שלישית.',
    },
    {
      type: 'fill',
      id: 'b2-u2-l1-e3',
      prompt: 'השלימו את המשפט',
      sentence: 'She realised she had ___ her keys.',
      translation: 'היא הבינה שהיא שכחה את המפתחות.',
      options: ['forgot', 'forgotten', 'forget'],
      correctIndex: 1,
      explanation: 'אחרי had באה הצורה השלישית: forgotten.',
    },
    {
      type: 'fill',
      id: 'b2-u2-l1-e4',
      prompt: 'השלימו את המשפט',
      sentence: 'By the time we got there, the shop ___.',
      translation: 'עד שהגענו, החנות כבר נסגרה.',
      options: ['closed', 'had closed', 'has closed'],
      correctIndex: 1,
      explanation: 'By the time + עבר → הפעולה המוקדמת ב-had closed.',
    },
    {
      type: 'choice',
      id: 'b2-u2-l1-e5',
      prompt: 'איך אומרים באנגלית?',
      word: 'היא אף פעם לא דיברה מול קהל לפני כן.',
      options: [
        'She never spoke in public before.',
        'She had never spoken in public before.',
        'She has never spoke in public before.',
        'She had never speak in public before.',
      ],
      correctIndex: 1,
    },
    {
      type: 'order',
      id: 'b2-u2-l1-e6',
      prompt: 'בנו את המשפט באנגלית',
      sentence: 'האוטובוס כבר יצא כשהגעתי.',
      answer: ['The', 'bus', 'had', 'already', 'left', 'when', 'I', 'arrived.'],
      extras: ['has'],
    },
    {
      type: 'listen',
      id: 'b2-u2-l1-e7',
      prompt: 'הקשיבו ובחרו מה שמעתם',
      audio: 'We had just started when you came in.',
      options: ['We had just started when you came in.', 'We have just started when you came in.', 'We just started when you come in.'],
      correctIndex: 0,
    },
    {
      type: 'speak',
      id: 'b2-u2-l1-e8',
      prompt: 'הקריאו את המשפט בקול',
      sentence: 'When I arrived, they had already started.',
      translation: 'כשהגעתי, הם כבר התחילו.',
    },
  ],
};
