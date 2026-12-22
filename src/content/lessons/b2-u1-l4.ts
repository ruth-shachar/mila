import type { LessonContent } from '../types';

// B2 · יחידה 1 · שיעור 4: הסמינר הראשון (סיכום היחידה)
// בסיפור: נועה מציגה בסמינר הראשון שלה על העיר אדינבורו.
export const lesson: LessonContent = {
  id: 'b2-u1-l4',
  title: 'הסמינר הראשון',
  subtitle: 'סביל (Passive) והבעת דעה רשמית',
  tip: {
    title: 'סביל: כשהפעולה חשובה יותר ממי שעשה אותה',
    points: [
      { text: 'בונים עם to be + הצורה השלישית של הפועל:', example: 'The castle was built on a volcano.' },
      { text: 'בהווה: is/are + צורה שלישית:', example: 'English is spoken all over the world.' },
      { text: 'כדי להגיד מי עשה את הפעולה מוסיפים by:', example: 'The book was written by a local author.' },
      { text: 'בהצגה רשמית מביעים דעה בעדינות:', example: 'It could be argued that… · In my view,…' },
    ],
    examples: [
      { en: 'The festival is visited by millions.', he: 'בפסטיבל מבקרים מיליונים.' },
      { en: 'The university was founded in 1583.', he: 'האוניברסיטה נוסדה ב-1583.' },
      { en: 'In my view, the city is unique.', he: 'לדעתי, העיר ייחודית.' },
    ],
  },
  exercises: [
    {
      type: 'video',
      id: 'b2-u1-l4-e1',
      prompt: 'צפו בסרטון וענו על השאלות',
      title: 'The seminar',
      place: '🏛️',
      props: ['📊', '🏰', '🎤'],
      lines: [
        { speaker: 'Noa', text: 'Edinburgh Castle was built on top of an old volcano.', translation: 'טירת אדינבורו נבנתה על פסגה של הר געש עתיק.', show: '🏰🌋' },
        { speaker: 'Noa', text: 'Every August, the city is visited by millions of people for the festival.', translation: 'בכל אוגוסט מיליוני אנשים מבקרים בעיר בשביל הפסטיבל.', show: '🎭' },
        { speaker: 'Teacher', text: 'Interesting. And what is your view on tourism here?', translation: 'מעניין. ומה דעתך על התיירות כאן?' },
        { speaker: 'Noa', text: 'In my view, it brings money, but it could be argued that locals suffer.', translation: 'לדעתי, היא מביאה כסף, אבל אפשר לטעון שהתושבים סובלים.', show: '⚖️' },
        { speaker: 'Teacher', text: 'A very balanced answer. Well done, Noa.', translation: 'תשובה מאוד מאוזנת. כל הכבוד, נועה.', show: '👏' },
        { speaker: 'Priya', text: 'You were brilliant! I told you that you would be!', translation: 'היית מבריקה! אמרתי לך שתהיי!' },
      ],
      questions: [
        { question: 'על מה נבנתה הטירה?', options: ['על אי', 'על הר געש עתיק', 'על נהר'], correctIndex: 1 },
        { question: 'מה המרצה חשב על התשובה של נועה?', options: ['שהיא מאוזנת', 'שהיא ארוכה מדי', 'שהיא לא נכונה'], correctIndex: 0 },
      ],
    },
    {
      type: 'story',
      id: 'b2-u1-l4-e2',
      prompt: 'קראו או הקשיבו, וענו על השאלות',
      title: 'A month in Edinburgh',
      text: "Noa has been in Edinburgh for a month. At first she wasn't used to the cold, but now she barely notices it. Priya told her she would love the city, and she was right. Noa joined the debate society, and last week her team was chosen for a national competition. When Sam called, she told him that if she had known university would be this much fun, she would have started years ago.",
      translation: 'נועה באדינבורו כבר חודש. בהתחלה היא לא הייתה רגילה לקור, אבל עכשיו היא בקושי שמה לב אליו. פרייה אמרה לה שהיא תאהב את העיר, והיא צדקה. נועה הצטרפה למועדון הדיבייט, ובשבוע שעבר הקבוצה שלה נבחרה לתחרות ארצית. כשסאם התקשר, היא אמרה לו שאם הייתה יודעת שהאוניברסיטה תהיה כל כך כיפית, היא הייתה מתחילה לפני שנים.',
      questions: [
        { question: 'לאיזה מועדון נועה הצטרפה?', options: ['תיאטרון', 'טיפוס', 'דיבייט'], correctIndex: 2 },
        { question: 'מה קרה לקבוצה שלה?', options: ['היא נבחרה לתחרות ארצית', 'היא התפרקה', 'היא הפסידה'], correctIndex: 0 },
      ],
    },
    {
      type: 'fill',
      id: 'b2-u1-l4-e3',
      prompt: 'השלימו את המשפט',
      sentence: 'The castle ___ built on a volcano.',
      translation: 'הטירה נבנתה על הר געש.',
      options: ['is', 'was', 'were'],
      correctIndex: 1,
      explanation: 'סביל בעבר, דבר אחד: was + צורה שלישית.',
    },
    {
      type: 'fill',
      id: 'b2-u1-l4-e4',
      prompt: 'השלימו את המשפט',
      sentence: 'The city is visited ___ millions every year.',
      translation: 'מיליונים מבקרים בעיר כל שנה.',
      options: ['from', 'by', 'with'],
      correctIndex: 1,
      explanation: 'מי עושה את הפעולה בסביל = by.',
    },
    {
      type: 'match',
      id: 'b2-u1-l4-e5',
      prompt: 'התאימו כל ביטוי לתרגום שלו',
      pairs: [
        { en: 'in my view', he: 'לדעתי' },
        { en: 'it could be argued', he: 'אפשר לטעון' },
        { en: 'balanced', he: 'מאוזן' },
        { en: 'founded', he: 'נוסד' },
      ],
    },
    {
      type: 'order',
      id: 'b2-u1-l4-e6',
      prompt: 'בנו את המשפט באנגלית',
      sentence: 'האוניברסיטה נוסדה ב-1583.',
      answer: ['The', 'university', 'was', 'founded', 'in', '1583.'],
      extras: ['is'],
    },
    {
      type: 'speak',
      id: 'b2-u1-l4-e7',
      prompt: 'הקריאו את המשפט בקול',
      sentence: 'In my view, it brings money, but it could be argued that locals suffer.',
      translation: 'לדעתי, זה מביא כסף, אבל אפשר לטעון שהתושבים סובלים.',
    },
  ],
};
