import type { LessonContent } from '../types';

// B1 · יחידה 2 · שיעור 1: מה קרה?
// בסיפור: יום עמוס בבית הקפה, ונועה מפילה מגש שלם.
export const lesson: LessonContent = {
  id: 'b1-u2-l1',
  title: 'מה קרה?',
  subtitle: 'Past Continuous: I was making coffee when…',
  tip: {
    title: 'Past Continuous: מה היה באמצע לקרות',
    points: [
      { text: 'was/were + פועל עם ing, למשהו שהיה באמצע לקרות בעבר:', example: 'I was making coffee.' },
      { text: 'ביחד עם Past Simple: פעולה ארוכה שקרה באמצעה משהו קצר. משתמשים ב-when:', example: 'I was making coffee when the phone rang.' },
      { text: 'while = בזמן ש, לשתי פעולות ארוכות באותו זמן:', example: 'While I was cleaning, Sam was eating.' },
    ],
    examples: [
      { en: 'What were you doing at 8?', he: 'מה עשית בשמונה?' },
      { en: 'It was raining when I left.', he: 'ירד גשם כשיצאתי.' },
      { en: 'They were talking while I was working.', he: 'הם דיברו בזמן שעבדתי.' },
    ],
  },
  exercises: [
    {
      type: 'video',
      id: 'b1-u2-l1-e1',
      prompt: 'צפו בסרטון וענו על השאלות',
      title: 'The busy morning',
      place: '☕',
      props: ['☕', '🥐', '🧾'],
      lines: [
        { speaker: 'Kate', text: 'Noa, what happened? I heard a crash!', translation: 'נועה, מה קרה? שמעתי רעש של משהו נשבר!', show: '💥' },
        { speaker: 'Noa', text: 'I was carrying a tray of cups when a dog ran into the café.', translation: 'סחבתי מגש עם כוסות כשכלב רץ לתוך בית הקפה.', show: '☕☕☕🐕' },
        { speaker: 'Kate', text: 'A dog? Whose dog was it?', translation: 'כלב? של מי הכלב?' },
        { speaker: 'Noa', text: 'A customer was tying it outside, but it escaped.', translation: 'לקוח קשר אותו בחוץ, אבל הוא ברח.' },
        { speaker: 'Kate', text: "Don't worry. While you were cleaning, I made new coffee.", translation: 'אל תדאגי. בזמן שניקית, הכנתי קפה חדש.', show: '🧹☕' },
      ],
      questions: [
        { question: 'מה נועה עשתה כשהכלב נכנס?', options: ['סחבה מגש כוסות', 'הכינה קפה', 'ניקתה את הרצפה'], correctIndex: 0 },
        { question: 'מה קייט עשתה בזמן שנועה ניקתה?', options: ['צעקה', 'הכינה קפה חדש', 'הוציאה את הכלב'], correctIndex: 1 },
      ],
    },
    {
      type: 'fill',
      id: 'b1-u2-l1-e2',
      prompt: 'השלימו את המשפט',
      sentence: 'I ___ making coffee when the phone rang.',
      translation: 'הכנתי קפה כשהטלפון צלצל.',
      options: ['was', 'were', 'am'],
      correctIndex: 0,
      explanation: 'עם I: was + ing.',
    },
    {
      type: 'fill',
      id: 'b1-u2-l1-e3',
      prompt: 'השלימו את המשפט',
      sentence: 'The customers ___ waiting outside.',
      translation: 'הלקוחות חיכו בחוץ.',
      options: ['was', 'were', 'did'],
      correctIndex: 1,
      explanation: 'רבים (הלקוחות): were + ing.',
    },
    {
      type: 'fill',
      id: 'b1-u2-l1-e4',
      prompt: 'השלימו את המשפט',
      sentence: 'I was cleaning the tables when Kate ___ in.',
      translation: 'ניקיתי את השולחנות כשקייט נכנסה.',
      options: ['was coming', 'came', 'comes'],
      correctIndex: 1,
      explanation: 'הפעולה הקצרה שקרתה באמצע = Past Simple (came).',
    },
    {
      type: 'choice',
      id: 'b1-u2-l1-e5',
      prompt: 'איך אומרים באנגלית?',
      word: 'מה עשית אתמול בשמונה בערב?',
      options: ['What did you doing at 8 last night?', 'What were you doing at 8 last night?', 'What was you do at 8 last night?', 'What you were doing at 8 last night?'],
      correctIndex: 1,
    },
    {
      type: 'order',
      id: 'b1-u2-l1-e6',
      prompt: 'בנו את המשפט באנגלית',
      sentence: 'ירד גשם כשיצאתי מהבית.',
      answer: ['It', 'was', 'raining', 'when', 'I', 'left', 'home.'],
      extras: ['while'],
    },
    {
      type: 'listen',
      id: 'b1-u2-l1-e7',
      prompt: 'הקשיבו ובחרו מה שמעתם',
      audio: 'While I was cleaning, Sam was eating.',
      options: ['While I was cleaning, Sam was eating.', 'When I cleaned, Sam ate.', 'While I was eating, Sam was cleaning.'],
      correctIndex: 0,
    },
    {
      type: 'speak',
      id: 'b1-u2-l1-e8',
      prompt: 'הקריאו את המשפט בקול',
      sentence: 'I was carrying a tray when the dog ran in.',
      translation: 'סחבתי מגש כשהכלב רץ פנימה.',
    },
  ],
};
