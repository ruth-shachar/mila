import type { LessonContent } from '../types';

// A1 · יחידה 2 · שיעור 5: ארוחת שישי
// בסיפור: המשפחה של נועה מזמינה את סאם וסבתא רות לארוחת שישי. שיעור סיכום של היחידה.
export const lesson: LessonContent = {
  id: 'a1-u2-l5',
  title: 'ארוחת שישי',
  subtitle: 'סיכום: משפחה, שלי/שלו, have/has',
  tip: {
    title: 'מזמינים ומציגים',
    points: [
      { text: 'מזמינים מישהו להיכנס:', example: 'Come in, please!' },
      { text: 'מציגים שני אנשים אחד לשני:', example: 'Mum, this is Sam. Sam, this is my mum.' },
      { text: 'ומי שמציגים לו עונה:', example: 'Nice to meet you!' },
    ],
    examples: [
      { en: 'Come in, please!', he: 'בבקשה, היכנסו!' },
      { en: 'Dad, this is Grandma Ruth.', he: 'אבא, זאת סבתא רות.' },
      { en: 'Nice to meet you!', he: 'נעים להכיר!' },
    ],
  },
  exercises: [
    {
      type: 'story',
      id: 'a1-u2-l5-e1',
      prompt: 'קראו או הקשיבו, וענו על השאלות',
      title: 'Friday dinner',
      text: "It's Friday. Noa's family has dinner with Sam and Grandma Ruth. Mum makes chicken and rice. Grandma Ruth has a big chocolate cake. Itai and Sam talk about football all evening. And Leo? Leo has the chicken!",
      translation: 'יום שישי. המשפחה של נועה אוכלת ארוחת ערב עם סאם וסבתא רות. אמא מכינה עוף ואורז. לסבתא רות יש עוגת שוקולד גדולה. איתי וסאם מדברים על כדורגל כל הערב. וליאו? ליאו לקח את העוף!',
      questions: [
        { question: 'מה אמא מכינה?', options: ['עוף ואורז', 'עוגת שוקולד', 'פיצה'], correctIndex: 0 },
        { question: 'על מה איתי וסאם מדברים?', options: ['על אוכל', 'על כדורגל', 'על ליאו'], correctIndex: 1 },
        { question: 'מי לוקח את העוף?', options: ['סאם', 'סבתא רות', 'ליאו'], correctIndex: 2 },
      ],
    },
    {
      type: 'dialogue',
      id: 'a1-u2-l5-e2',
      prompt: 'את/ה נועה. בחרו מה לענות',
      scene: '🚪 סאם וסבתא רות בדלת',
      lines: [
        { kind: 'say', speaker: 'Sam', text: 'Hi, Noa! We have cake!', translation: 'היי, נועה! יש לנו עוגה!' },
        { kind: 'choose', options: ['Come in, please!', 'Goodbye, please!', 'I am cake!'], correctIndex: 0 },
        { kind: 'say', speaker: 'Grandma Ruth', text: 'Thank you, dear.', translation: 'תודה, יקירתי.' },
        { kind: 'choose', options: ['Grandma Ruth, this is my mum.', 'Grandma Ruth, this my is mum.', 'Grandma Ruth, I am your mum.'], correctIndex: 0 },
        { kind: 'say', speaker: 'Mum', text: 'Nice to meet you, Ruth!', translation: 'נעים להכיר, רות!' },
      ],
    },
    {
      type: 'fill',
      id: 'a1-u2-l5-e3',
      prompt: 'השלימו את המשפט',
      sentence: 'Grandma Ruth ___ a big chocolate cake.',
      translation: 'לסבתא רות יש עוגת שוקולד גדולה.',
      options: ['have', 'has', 'is'],
      correctIndex: 1,
      explanation: 'סבתא רות היא אדם אחד (she), אז has.',
    },
    {
      type: 'fill',
      id: 'a1-u2-l5-e4',
      prompt: 'השלימו את המשפט',
      sentence: 'Itai loves ___ football.',
      translation: 'איתי אוהב את הכדורגל שלו.',
      options: ['her', 'his', 'my'],
      correctIndex: 1,
      explanation: 'איתי הוא בן, אז "שלו" = his.',
    },
    {
      type: 'match',
      id: 'a1-u2-l5-e5',
      prompt: 'התאימו כל מילה לתרגום שלה',
      pairs: [
        { en: 'dinner', he: 'ארוחת ערב' },
        { en: 'chicken', he: 'עוף' },
        { en: 'rice', he: 'אורז' },
        { en: 'cake', he: 'עוגה' },
      ],
    },
    {
      type: 'order',
      id: 'a1-u2-l5-e6',
      prompt: 'בנו את המשפט באנגלית',
      sentence: 'סאם, זאת אמא שלי.',
      answer: ['Sam,', 'this', 'is', 'my', 'mum.'],
      extras: ['me'],
    },
    {
      type: 'listen',
      id: 'a1-u2-l5-e7',
      prompt: 'הקשיבו ובחרו מה שמעתם',
      audio: 'Nice to meet you!',
      options: ['Nice to meet you!', 'Nice to eat you!', 'Nice to see you!'],
      correctIndex: 0,
    },
    {
      type: 'speak',
      id: 'a1-u2-l5-e8',
      prompt: 'הקריאו את המשפט בקול',
      sentence: 'Come in, please!',
      translation: 'בבקשה, היכנסו!',
    },
  ],
};
