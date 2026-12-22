import type { LessonContent } from '../types';

// A1 · יחידה 4 · שיעור 2: איך מגיעים?
// בסיפור: נועה וסאם הולכים לאיבוד ושואלים עובר אורח איך מגיעים.
export const lesson: LessonContent = {
  id: 'a1-u4-l2',
  title: 'איך מגיעים?',
  subtitle: 'turn left · go straight on',
  tip: {
    title: 'מסבירים את הדרך',
    points: [
      { text: 'כשמסבירים דרך, מתחילים ישר בפועל (בלי you):', example: 'Turn left. · Go straight on.' },
      { text: 'ימינה ושמאלה:', example: 'turn right · turn left' },
      { text: 'ישר:', example: 'Go straight on.' },
      { text: 'שואלים בנימוס:', example: 'Excuse me, how do I get to the station?' },
    ],
    examples: [
      { en: 'Excuse me, how do I get to the park?', he: 'סליחה, איך מגיעים לפארק?' },
      { en: 'Go straight on and turn right.', he: 'לכו ישר ופנו ימינה.' },
      { en: "It's on your left.", he: 'זה משמאלך.' },
    ],
  },
  exercises: [
    {
      type: 'video',
      id: 'a1-u4-l2-e1',
      prompt: 'צפו בסרטון וענו על השאלות',
      title: 'We are lost',
      place: '🏙️',
      props: ['🚦', '🗺️', '🏪'],
      lines: [
        { speaker: 'Sam', text: "Noa, I think we're lost.", translation: 'נועה, אני חושב שהלכנו לאיבוד.', show: '😅' },
        { speaker: 'Noa', text: 'Excuse me, how do I get to the station?', translation: 'סליחה, איך מגיעים לתחנה?', show: '🚉' },
        { speaker: 'Stranger', text: 'Go straight on and turn left at the bank.', translation: 'לכו ישר ופנו שמאלה ליד הבנק.', show: '⬆️⬅️' },
        { speaker: 'Stranger', text: "The station is on your right.", translation: 'התחנה מימינכם.', show: '➡️' },
        { speaker: 'Noa', text: 'Thank you very much!', translation: 'תודה רבה!', show: '🙏' },
      ],
      questions: [
        { question: 'לאן נועה וסאם רוצים להגיע?', options: ['לפארק', 'לתחנה', 'לבנק'], correctIndex: 1 },
        { question: 'איפה פונים שמאלה?', options: ['ליד הבנק', 'ליד הפארק', 'ליד החנות'], correctIndex: 0 },
      ],
    },
    {
      type: 'match',
      id: 'a1-u4-l2-e2',
      prompt: 'התאימו כל מילה לתרגום שלה',
      pairs: [
        { en: 'turn left', he: 'לפנות שמאלה' },
        { en: 'turn right', he: 'לפנות ימינה' },
        { en: 'go straight on', he: 'להמשיך ישר' },
        { en: 'lost', he: 'אבוד' },
        { en: 'excuse me', he: 'סליחה' },
      ],
    },
    {
      type: 'picture',
      id: 'a1-u4-l2-e3',
      prompt: 'מה אומר החץ?',
      emoji: '⬅️',
      options: ['Turn right.', 'Turn left.', 'Go straight on.'],
      correctIndex: 1,
    },
    {
      type: 'fill',
      id: 'a1-u4-l2-e4',
      prompt: 'השלימו את המשפט',
      sentence: 'Go straight ___ and turn right.',
      translation: 'לכו ישר ופנו ימינה.',
      options: ['in', 'on', 'at'],
      correctIndex: 1,
      explanation: 'הביטוי הוא go straight on.',
    },
    {
      type: 'fill',
      id: 'a1-u4-l2-e5',
      prompt: 'השלימו את המשפט',
      sentence: 'Excuse me, how do I ___ to the park?',
      translation: 'סליחה, איך מגיעים לפארק?',
      options: ['go', 'get', 'turn'],
      correctIndex: 1,
      explanation: 'מגיעים = get to.',
    },
    {
      type: 'dialogue',
      id: 'a1-u4-l2-e6',
      prompt: 'השלימו את השיחה',
      lines: [
        { kind: 'say', speaker: 'Sam', text: 'Excuse me, where is the bus stop?', translation: 'סליחה, איפה התחנה של האוטובוס?' },
        { kind: 'choose', options: ["Turn right. It's on your left.", 'I am a bus.', 'Yes, I do.'], correctIndex: 0 },
        { kind: 'say', speaker: 'Sam', text: 'Thank you!', translation: 'תודה!' },
        { kind: 'choose', options: ["You're welcome!", 'Turn left!', 'Goodbye, bus!'], correctIndex: 0 },
      ],
    },
    {
      type: 'write',
      id: 'a1-u4-l2-e7',
      prompt: 'כתבו את המשפט באנגלית',
      sentence: 'פנו שמאלה.',
      answers: ['Turn left.'],
    },
    {
      type: 'listen',
      id: 'a1-u4-l2-e8',
      prompt: 'הקשיבו ובחרו מה שמעתם',
      audio: 'Go straight on and turn left.',
      options: ['Go straight on and turn left.', 'Go straight on and turn right.', 'Turn left and go home.'],
      correctIndex: 0,
    },
    {
      type: 'speak',
      id: 'a1-u4-l2-e9',
      prompt: 'הקריאו את המשפט בקול',
      sentence: 'Excuse me, how do I get to the station?',
      translation: 'סליחה, איך מגיעים לתחנה?',
    },
  ],
};
