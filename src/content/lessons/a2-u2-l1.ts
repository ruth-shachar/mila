import type { LessonContent } from '../types';

// A2 · יחידה 2 · שיעור 1: בשוק
// בסיפור: נועה וסבתא רות הולכות לשוק הגדול בלונדון.
export const lesson: LessonContent = {
  id: 'a2-u2-l1',
  title: 'בשוק',
  subtitle: 'some, any · Is there any…?',
  tip: {
    title: 'some או any?',
    points: [
      { text: 'some = קצת / כמה. במשפט רגיל (חיובי):', example: 'We need some apples.' },
      { text: 'any = בשאלות ובשלילה:', example: "Are there any eggs? · There isn't any milk." },
      { text: 'כשמציעים משהו, משתמשים דווקא ב-some, גם בשאלה:', example: 'Would you like some tea?' },
    ],
    examples: [
      { en: 'There are some tomatoes.', he: 'יש כמה עגבניות.' },
      { en: "We don't have any bread.", he: 'אין לנו לחם בכלל.' },
      { en: 'Is there any cheese?', he: 'יש גבינה?' },
    ],
  },
  exercises: [
    {
      type: 'video',
      id: 'a2-u2-l1-e1',
      prompt: 'צפו בסרטון וענו על השאלות',
      title: 'At the market',
      place: '🧺',
      props: ['🍅', '🧀', '🍞'],
      lines: [
        { speaker: 'Grandma Ruth', text: "Let's see. We need some tomatoes and some cheese.", translation: 'בואי נראה. אנחנו צריכות כמה עגבניות וקצת גבינה.', show: '🍅🧀' },
        { speaker: 'Noa', text: 'Is there any bread at home?', translation: 'יש לחם בבית?', show: '🍞❓' },
        { speaker: 'Grandma Ruth', text: "No, there isn't any. Sam ate it all!", translation: 'לא, אין בכלל. סאם אכל הכול!', show: '😋' },
        { speaker: 'Noa', text: 'Then we need some bread too.', translation: 'אז אנחנו צריכות גם לחם.' },
        { speaker: 'Grandma Ruth', text: 'And some fish for Leo, of course.', translation: 'וקצת דג לליאו, כמובן.', show: '🐟🐱' },
      ],
      questions: [
        { question: 'למה אין לחם בבית?', options: ['סאם אכל הכול', 'ליאו אכל אותו', 'שכחו לקנות'], correctIndex: 0 },
        { question: 'מה קונים בשביל ליאו?', options: ['גבינה', 'דג', 'לחם'], correctIndex: 1 },
      ],
    },
    {
      type: 'match',
      id: 'a2-u2-l1-e2',
      prompt: 'התאימו כל מילה לתרגום שלה',
      pairs: [
        { en: 'market', he: 'שוק' },
        { en: 'tomatoes', he: 'עגבניות' },
        { en: 'cheese', he: 'גבינה' },
        { en: 'bread', he: 'לחם' },
        { en: 'vegetables', he: 'ירקות' },
      ],
    },
    {
      type: 'fill',
      id: 'a2-u2-l1-e3',
      prompt: 'השלימו את המשפט',
      sentence: 'We need ___ apples for the cake.',
      translation: 'אנחנו צריכים כמה תפוחים לעוגה.',
      options: ['some', 'any', 'a'],
      correctIndex: 0,
      explanation: 'משפט חיובי (צריכים) = some.',
    },
    {
      type: 'fill',
      id: 'a2-u2-l1-e4',
      prompt: 'השלימו את המשפט',
      sentence: 'Are there ___ eggs in the fridge?',
      translation: 'יש ביצים במקרר?',
      options: ['some', 'any', 'an'],
      correctIndex: 1,
      explanation: 'שאלה = any.',
    },
    {
      type: 'fill',
      id: 'a2-u2-l1-e5',
      prompt: 'השלימו את המשפט',
      sentence: "Sorry, there isn't ___ milk.",
      translation: 'סליחה, אין חלב בכלל.',
      options: ['some', 'any', 'many'],
      correctIndex: 1,
      explanation: 'שלילה (isn\'t) = any.',
    },
    {
      type: 'order',
      id: 'a2-u2-l1-e6',
      prompt: 'בנו את המשפט באנגלית',
      sentence: 'את/ה רוצה קצת תה?',
      answer: ['Would', 'you', 'like', 'some', 'tea?'],
      extras: ['any'],
    },
    {
      type: 'listen',
      id: 'a2-u2-l1-e7',
      prompt: 'הקשיבו ובחרו מה שמעתם',
      audio: "There isn't any bread.",
      options: ["There isn't any bread.", 'There is some bread.', "There aren't any bananas."],
      correctIndex: 0,
    },
    {
      type: 'speak',
      id: 'a2-u2-l1-e8',
      prompt: 'הקריאו את המשפט בקול',
      sentence: 'We need some tomatoes and some cheese.',
      translation: 'אנחנו צריכים כמה עגבניות וקצת גבינה.',
    },
  ],
};
