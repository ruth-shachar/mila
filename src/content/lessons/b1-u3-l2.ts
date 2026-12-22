import type { LessonContent } from '../types';

// B1 · יחידה 3 · שיעור 2: עצות מכולם
// בסיפור: כל המשפחה (והשכנים) נותנים לנועה עצות. כל אחד חושב משהו אחר.
export const lesson: LessonContent = {
  id: 'b1-u3-l2',
  title: 'עצות מכולם',
  subtitle: "should · ought to · If I were you, I'd…",
  tip: {
    title: 'נותנים עצות',
    points: [
      { text: 'הכי נפוץ: should או shouldn’t, ואחריהם פועל בלי to:', example: 'You should follow your dream.' },
      { text: 'אותו דבר, קצת יותר רשמי: ought to:', example: 'You ought to talk to Kate.' },
      { text: 'עצה אישית במיוחד, "אם הייתי במקומך":', example: "If I were you, I'd take the place." },
      { text: 'כשמבקשים עצה:', example: 'What do you think I should do?' },
    ],
    examples: [
      { en: "You shouldn't decide too quickly.", he: 'לא כדאי לך להחליט מהר מדי.' },
      { en: "If I were you, I'd go.", he: 'אם הייתי במקומך, הייתי נוסעת.' },
      { en: 'What should I do?', he: 'מה כדאי לי לעשות?' },
    ],
  },
  exercises: [
    {
      type: 'video',
      id: 'b1-u3-l2-e1',
      prompt: 'צפו בסרטון וענו על השאלות',
      title: 'Everyone has an opinion',
      place: '🍽️',
      props: ['🫖', '🍰', '🪑'],
      lines: [
        { speaker: 'Noa', text: 'I love the café, but I also want to study. What do you think I should do?', translation: 'אני אוהבת את בית הקפה, אבל אני גם רוצה ללמוד. מה אתם חושבים שכדאי לי לעשות?', show: '🤔' },
        { speaker: 'Dad', text: 'You should follow your dream. Opportunities like this don’t come twice.', translation: 'כדאי לך ללכת אחרי החלום שלך. הזדמנויות כאלה לא באות פעמיים.', show: '🌟' },
        { speaker: 'Grandma Ruth', text: "If I were you, I'd go. Edinburgh is beautiful.", translation: 'אם הייתי במקומך, הייתי נוסעת. אדינבורו יפהפייה.', show: '🏰' },
        { speaker: 'Itai', text: "You shouldn't go! Who will make my pancakes?", translation: 'את לא צריכה לנסוע! מי יכין לי פנקייקים?', show: '🥞' },
        { speaker: 'Sam', text: 'You ought to ask Kate. Maybe you can work there in the summer.', translation: 'כדאי שתשאלי את קייט. אולי תוכלי לעבוד שם בקיץ.', show: '☀️' },
      ],
      questions: [
        { question: 'למה איתי לא רוצה שנועה תיסע?', options: ['הוא יתגעגע לפנקייקים שלה', 'הוא פוחד לבד', 'הוא רוצה את החדר שלה'], correctIndex: 0 },
        { question: 'מה סאם מציע?', options: ['לא לנסוע', 'לשאול את קייט על עבודה בקיץ', 'לנסוע מחר'], correctIndex: 1 },
      ],
    },
    {
      type: 'match',
      id: 'b1-u3-l2-e2',
      prompt: 'התאימו כל מילה לתרגום שלה',
      pairs: [
        { en: 'advice', he: 'עצה' },
        { en: 'dream', he: 'חלום' },
        { en: 'opportunity', he: 'הזדמנות' },
        { en: 'follow', he: 'ללכת אחרי' },
        { en: 'opinion', he: 'דעה' },
      ],
    },
    {
      type: 'fill',
      id: 'b1-u3-l2-e3',
      prompt: 'השלימו את המשפט',
      sentence: 'You should ___ to Kate first.',
      translation: 'כדאי לך לדבר קודם עם קייט.',
      options: ['talk', 'to talk', 'talking'],
      correctIndex: 0,
      explanation: 'אחרי should בא פועל בלי to.',
    },
    {
      type: 'fill',
      id: 'b1-u3-l2-e4',
      prompt: 'השלימו את המשפט',
      sentence: 'You ought ___ more about the course.',
      translation: 'כדאי לך לקרוא עוד על הקורס.',
      options: ['read', 'to read', 'reading'],
      correctIndex: 1,
      explanation: 'אחרי ought תמיד בא to.',
    },
    {
      type: 'fill',
      id: 'b1-u3-l2-e5',
      prompt: 'השלימו את המשפט',
      sentence: "If I ___ you, I'd go.",
      translation: 'אם הייתי במקומך, הייתי נוסע/ת.',
      options: ['was', 'were', 'am'],
      correctIndex: 1,
      explanation: 'בביטוי הקבוע אומרים If I were you.',
    },
    {
      type: 'dialogue',
      id: 'b1-u3-l2-e6',
      prompt: 'השלימו את השיחה',
      lines: [
        { kind: 'say', speaker: 'Sam', text: "I can't sleep. I have a big exam tomorrow.", translation: 'אני לא מצליח לישון. יש לי מבחן גדול מחר.' },
        { kind: 'choose', options: ['You should drink some warm milk and relax.', 'You should to sleep.', 'If I am you, I sleep.'], correctIndex: 0 },
        { kind: 'say', speaker: 'Sam', text: 'Should I study a bit more?', translation: 'כדאי לי ללמוד עוד קצת?' },
        { kind: 'choose', options: ["No, you shouldn't. You need to rest.", 'Yes, you ought study.', 'No, you not should.'], correctIndex: 0 },
      ],
    },
    {
      type: 'write',
      id: 'b1-u3-l2-e7',
      prompt: 'כתבו את המשפט באנגלית',
      sentence: 'מה כדאי לי לעשות?',
      answers: ['What should I do?'],
    },
    {
      type: 'listen',
      id: 'b1-u3-l2-e8',
      prompt: 'הקשיבו ובחרו מה שמעתם',
      audio: "If I were you, I'd go.",
      options: ["If I were you, I'd go.", "If you were me, you'd go.", "If I go, I'll tell you."],
      correctIndex: 0,
    },
    {
      type: 'speak',
      id: 'b1-u3-l2-e9',
      prompt: 'הקריאו את המשפט בקול',
      sentence: 'What do you think I should do?',
      translation: 'מה את/ה חושב/ת שכדאי לי לעשות?',
    },
  ],
};
