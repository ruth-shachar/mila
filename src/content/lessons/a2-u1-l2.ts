import type { LessonContent } from '../types';

// A2 · יחידה 1 · שיעור 2: מה עשית אתמול? עבר פשוט.
// בסיפור: נועה כותבת לאמא שלה על היום הראשון בבית הספר.
export const lesson: LessonContent = {
  id: 'a2-u1-l2',
  title: 'מה עשית אתמול?',
  subtitle: 'עבר פשוט: played, went, saw, ate',
  tip: {
    title: 'זמן עבר פשוט',
    points: [
      { text: 'לרוב הפעלים מוסיפים ed בעבר:', example: 'play → played' },
      { text: 'הפעלים הכי נפוצים הם חריגים, ופשוט צריך להכיר אותם:', example: 'go → went · see → saw · eat → ate' },
      { text: 'החדשות הטובות: בעבר אין s ל-he ול-she.', example: 'She went home.' },
    ],
    examples: [
      { en: 'Yesterday I played football.', he: 'אתמול שיחקתי כדורגל.' },
      { en: 'We went to the park.', he: 'הלכנו לפארק.' },
      { en: 'She ate pizza.', he: 'היא אכלה פיצה.' },
    ],
  },
  exercises: [
    {
      type: 'video',
      id: 'a2-u1-l2-v1',
      prompt: 'צפו בסרטון וענו על השאלות',
      title: "A message to Mum",
      place: "📱",
      props: ["🏫","📚","⚽"],
      lines: [
        { speaker: "Noa", text: "Hi Mum! Today I went to my new school.", translation: "היי אמא! היום הלכתי לבית הספר החדש שלי.", show: "🏫" },
        { speaker: "Noa", text: "I met a lot of students. They were very nice.", translation: "פגשתי הרבה תלמידים. הם היו מאוד נחמדים.", show: "👋" },
        { speaker: "Mum", text: "Great! What did you eat?", translation: "מעולה! מה אכלת?" },
        { speaker: "Noa", text: "I ate a sandwich. Sam ate two!", translation: "אכלתי כריך. סאם אכל שניים!", show: "🥪🥪" },
        { speaker: "Sam", text: "And after school we played football!", translation: "ואחרי בית הספר שיחקנו כדורגל!", show: "⚽" },
      ],
      questions: [
        { question: "מה נועה אכלה?", options: ["כריך","פיצה","דג"], correctIndex: 0 },
        { question: "מה הם עשו אחרי בית הספר?", options: ["שיחקו כדורגל","הלכו לקולנוע","ישנו"], correctIndex: 0 },
      ],
    },
    {
      type: 'match',
      id: 'a2-u1-l2-e1',
      prompt: 'התאימו כל פועל בעבר לתרגום שלו',
      pairs: [
        { en: 'went', he: 'הלכתי' },
        { en: 'saw', he: 'ראיתי' },
        { en: 'ate', he: 'אכלתי' },
        { en: 'played', he: 'שיחקתי' },
        { en: 'bought', he: 'קניתי' },
      ],
    },
    {
      type: 'fill',
      id: 'a2-u1-l2-e2',
      prompt: 'השלימו את המשפט',
      sentence: 'Yesterday I ___ to the cinema.',
      translation: 'אתמול הלכתי לקולנוע.',
      options: ['go', 'went', 'goed'],
      correctIndex: 1,
      explanation: 'go הוא פועל חריג: בעבר went. המילה goed לא קיימת!',
    },
    {
      type: 'fill',
      id: 'a2-u1-l2-e3',
      prompt: 'השלימו את המשפט',
      sentence: 'Sam ___ football after school yesterday.',
      translation: 'סאם שיחק כדורגל אחרי בית הספר אתמול.',
      options: ['play', 'plays', 'played'],
      correctIndex: 2,
      explanation: 'yesterday = אתמול, ולכן עבר. play הוא פועל רגיל: מוסיפים ed.',
    },
    {
      // want מול went: מבלבל מאוד בשמיעה
      type: 'listen',
      id: 'a2-u1-l2-e4',
      prompt: 'הקשיבו ובחרו מה שמעתם',
      audio: 'We went to the park.',
      options: ['We want to the park.', 'We go to the park.', 'We went to the park.'],
      correctIndex: 2,
    },
    {
      type: 'story',
      id: 'a2-u1-l2-e5',
      prompt: 'קראו או הקשיבו, וענו על השאלות',
      title: 'A message to Mom',
      text: 'Hi Mom! School was great today. I met my new teacher, Mr. Brown. He is very nice. At lunch, I sat with Sam and his friends. We ate pizza and laughed a lot. After school, we went to the park. I am tired but happy!',
      translation: 'היי אמא! היה מעולה היום בבית הספר. הכרתי את המורה החדש שלי, מר בראון. הוא מאוד נחמד. בצהריים ישבתי עם סאם והחברים שלו. אכלנו פיצה וצחקנו הרבה. אחרי הלימודים הלכנו לפארק. אני עייפה אבל מאושרת!',
      questions: [
        { question: 'מי המורה החדש של נועה?', options: ['Sam', 'Mr. Brown', 'Mr. Green'], correctIndex: 1 },
        { question: 'מה הם אכלו בצהריים?', options: ['פיצה', 'עוגה', 'סלט'], correctIndex: 0 },
        { question: 'לאן הם הלכו אחרי הלימודים?', options: ['לקולנוע', 'הביתה', 'לפארק'], correctIndex: 2 },
      ],
    },
    {
      type: 'order',
      id: 'a2-u1-l2-e6',
      prompt: 'בנו את המשפט באנגלית',
      sentence: 'ראיתי את סאם אתמול.',
      answer: ['I', 'saw', 'Sam', 'yesterday.'],
      extras: ['see'],
    },
    {
      type: 'speak',
      id: 'a2-u1-l2-e7',
      prompt: 'הקריאו את המשפט בקול',
      sentence: 'Yesterday I played football.',
      translation: 'אתמול שיחקתי כדורגל.',
    },
  ],
};
