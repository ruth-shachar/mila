import type { LessonContent } from '../types';

// A2 · יחידה 2 · שיעור 5: ארוחה לכולם (סיכום היחידה)
// בסיפור: אחרי השוק כולם מבשלים יחד ארוחה גדולה בבית של סבתא רות.
export const lesson: LessonContent = {
  id: 'a2-u2-l5',
  title: 'ארוחה לכולם',
  subtitle: 'סיכום: some/any, מחירים, השוואות, בקשות',
  tip: {
    title: 'סיכום היחידה',
    points: [
      { text: 'some במשפט רגיל, any בשאלה ובשלילה:', example: 'We have some rice, but we don\'t have any oil.' },
      { text: 'מחיר: How much is / are…?', example: 'How much are the tomatoes?' },
      { text: 'השוואה: cheaper than · more expensive · the best', example: 'This is the best soup!' },
      { text: "בקשה מנומסת: I'd like… / Could I have…?", example: 'Could I have some more, please?' },
    ],
    examples: [
      { en: 'Is there any salt?', he: 'יש מלח?' },
      { en: 'This soup is better than yesterday.', he: 'המרק הזה טוב יותר מאתמול.' },
      { en: "I'd like some more, please.", he: 'אשמח לעוד קצת, בבקשה.' },
    ],
  },
  exercises: [
    {
      type: 'video',
      id: 'a2-u2-l5-e1',
      prompt: 'צפו בסרטון וענו על השאלות',
      title: 'Dinner for everyone',
      place: '🍲',
      props: ['🍅', '🥘', '🧂'],
      lines: [
        { speaker: 'Grandma Ruth', text: 'Noa, is there any salt on the table?', translation: 'נועה, יש מלח על השולחן?', show: '🧂❓' },
        { speaker: 'Noa', text: 'Yes, there is some. Here you are.', translation: 'כן, יש. הנה.', show: '🧂' },
        { speaker: 'Sam', text: 'This soup is the best in the world!', translation: 'המרק הזה הכי טוב בעולם!', show: '🍲⭐' },
        { speaker: 'Grandma Ruth', text: "It's better than last week, I think.", translation: 'הוא טוב יותר מבשבוע שעבר, אני חושבת.' },
        { speaker: 'Sam', text: "Could I have some more, please?", translation: 'אפשר עוד קצת, בבקשה?' },
        { speaker: 'Leo', text: 'Meow!', translation: 'מיאו! (גם אני רוצה!)', show: '🐱🍲' },
      ],
      questions: [
        { question: 'מה סבתא רות מחפשת?', options: ['מלח', 'סוכר', 'לחם'], correctIndex: 0 },
        { question: 'מה סאם חושב על המרק?', options: ['שהוא הכי טוב בעולם', 'שהוא חם מדי', 'שהוא לא טעים'], correctIndex: 0 },
      ],
    },
    {
      type: 'story',
      id: 'a2-u2-l5-e2',
      prompt: 'קראו או הקשיבו, וענו על השאלות',
      title: 'A day at the market',
      text: "On Saturday, Noa and Grandma Ruth went to the market. They bought some tomatoes, some cheese and some fresh bread. The strawberries were three pounds a box, but Grandma found a cheaper stall. Sam was working at the fruit stall! In the evening they cooked a big dinner together. Sam said it was the best soup in London.",
      translation: 'בשבת, נועה וסבתא רות הלכו לשוק. הן קנו עגבניות, גבינה ולחם טרי. התותים עלו שלושה פאונד לקופסה, אבל סבתא מצאה דוכן זול יותר. סאם עבד בדוכן הפירות! בערב הם בישלו יחד ארוחה גדולה. סאם אמר שזה המרק הכי טוב בלונדון.',
      questions: [
        { question: 'מתי הן הלכו לשוק?', options: ['ביום שישי', 'בשבת', 'ביום ראשון'], correctIndex: 1 },
        { question: 'איפה סאם עבד?', options: ['בדוכן הפירות', 'בדוכן הגבינות', 'בבית הקפה'], correctIndex: 0 },
      ],
    },
    {
      type: 'fill',
      id: 'a2-u2-l5-e3',
      prompt: 'השלימו את המשפט',
      sentence: "We don't have ___ oil.",
      translation: 'אין לנו שמן בכלל.',
      options: ['some', 'any', 'a'],
      correctIndex: 1,
      explanation: "שלילה (don't) = any.",
    },
    {
      type: 'fill',
      id: 'a2-u2-l5-e4',
      prompt: 'השלימו את המשפט',
      sentence: 'This soup is ___ than yesterday.',
      translation: 'המרק הזה טוב יותר מאתמול.',
      options: ['gooder', 'better', 'best'],
      correctIndex: 1,
      explanation: 'good → better (יוצא דופן).',
    },
    {
      type: 'match',
      id: 'a2-u2-l5-e5',
      prompt: 'התאימו כל מילה לתרגום שלה',
      pairs: [
        { en: 'salt', he: 'מלח' },
        { en: 'soup', he: 'מרק' },
        { en: 'dinner', he: 'ארוחת ערב' },
        { en: 'fresh', he: 'טרי' },
      ],
    },
    {
      type: 'order',
      id: 'a2-u2-l5-e6',
      prompt: 'בנו את המשפט באנגלית',
      sentence: 'אפשר לקבל עוד קצת, בבקשה?',
      answer: ['Could', 'I', 'have', 'some', 'more,', 'please?'],
      extras: ['any'],
    },
    {
      type: 'speak',
      id: 'a2-u2-l5-e7',
      prompt: 'הקריאו את המשפט בקול',
      sentence: 'This is the best soup in London!',
      translation: 'זה המרק הכי טוב בלונדון!',
    },
  ],
};
