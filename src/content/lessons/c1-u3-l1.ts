import type { LessonContent } from '../types';

// C1 · יחידה 3 · שיעור 1: כותבים נאום
// בסיפור: הספרייה נפתחת מחדש, ונועה הוזמנה לנאום בטקס. מרטין עוזר לה לכתוב.
export const lesson: LessonContent = {
  id: 'c1-u3-l1',
  title: 'כותבים נאום',
  subtitle: 'The rule of three · שאלות רטוריות',
  tip: {
    title: 'כלים של נואמים טובים',
    points: [
      { text: 'כלל השלוש: שלושה רעיונות ברצף נשמעים שלמים וקל לזכור אותם:', example: 'This library gave us knowledge, friendship and hope.' },
      { text: 'שאלה רטורית: שואלים בלי לחכות לתשובה, כדי לגרום לקהל לחשוב:', example: 'What is a street without a library?' },
      { text: 'חזרה על אותה פתיחה בכמה משפטים מדגישה רעיון:', example: 'We read here. We learned here. We grew up here.' },
      { text: 'משפט קצר אחרי משפטים ארוכים נשמע חזק:', example: 'And then, it was gone.' },
    ],
    examples: [
      { en: 'Who would have believed it?', he: 'מי היה מאמין?' },
      { en: 'We came, we fought, we won.', he: 'באנו, נלחמנו, ניצחנו.' },
      { en: 'Is that the kind of city we want?', he: 'זה סוג העיר שאנחנו רוצים?' },
    ],
  },
  exercises: [
    {
      type: 'video',
      id: 'c1-u3-l1-e1',
      prompt: 'צפו בסרטון וענו על השאלות',
      title: 'The first draft',
      place: '📰',
      props: ['📝', '☕', '🎤'],
      lines: [
        { speaker: 'Noa', text: 'They’ve asked me to speak at the reopening. I’ve written two pages and they’re dreadful.', translation: 'ביקשו ממני לנאום בפתיחה המחודשת. כתבתי שני עמודים, והם נוראיים.', show: '😩' },
        { speaker: 'Martin', text: 'Too long. People remember three things, not thirty. Give them three.', translation: 'ארוך מדי. אנשים זוכרים שלושה דברים, לא שלושים. תני להם שלושה.', show: '3️⃣' },
        { speaker: 'Noa', text: 'Knowledge, friendship and hope?', translation: 'ידע, חברות ותקווה?', show: '📚🤝🌅' },
        { speaker: 'Martin', text: 'Better. Now open with a question they can’t ignore.', translation: 'יותר טוב. עכשיו תפתחי בשאלה שאי אפשר להתעלם ממנה.', show: '❓' },
        { speaker: 'Noa', text: 'What is a street without a library? Just a street.', translation: 'מה זה רחוב בלי ספרייה? סתם רחוב.', show: '🏘️' },
      ],
      questions: [
        { question: 'מה הבעיה בטיוטה הראשונה של נועה?', options: ['היא ארוכה מדי', 'היא מצחיקה מדי', 'היא בעברית'], correctIndex: 0 },
        { question: 'במה מרטין מציע לפתוח את הנאום?', options: ['בבדיחה', 'בשאלה', 'בתודות'], correctIndex: 1 },
      ],
    },
    {
      type: 'match',
      id: 'c1-u3-l1-e2',
      prompt: 'התאימו כל מילה לתרגום שלה',
      pairs: [
        { en: 'speech', he: 'נאום' },
        { en: 'draft', he: 'טיוטה' },
        { en: 'audience', he: 'קהל' },
        { en: 'reopening', he: 'פתיחה מחודשת' },
        { en: 'dreadful', he: 'נורא, גרוע' },
      ],
    },
    {
      type: 'choice',
      id: 'c1-u3-l1-e3',
      prompt: 'איזה משפט משתמש בכלל השלוש?',
      word: 'כלל השלוש',
      options: [
        'The library was important.',
        'The library was our school, our shelter and our home.',
        'The library is old and big.',
        'We love the library very much.',
      ],
      correctIndex: 1,
    },
    {
      type: 'choice',
      id: 'c1-u3-l1-e4',
      prompt: 'איזו מהן שאלה רטורית?',
      word: 'שאלה שלא מחכים לה לתשובה',
      options: ['What time does the ceremony start?', 'Who would want to live in a city without books?', 'Where is the microphone?', 'Did you bring the notes?'],
      correctIndex: 1,
    },
    {
      type: 'fill',
      id: 'c1-u3-l1-e5',
      prompt: 'השלימו את המשפט',
      sentence: 'We read here. We learned here. We ___ up here.',
      translation: 'קראנו כאן. למדנו כאן. גדלנו כאן.',
      options: ['grew', 'grow', 'growing'],
      correctIndex: 0,
      explanation: 'החזרה עובדת רק כשהמבנה זהה: פועל בעבר ואז here.',
    },
    {
      type: 'write',
      id: 'c1-u3-l1-e6',
      prompt: 'כתבו את המשפט באנגלית',
      sentence: 'מי היה מאמין?',
      answers: ['Who would have believed it?', "Who would've believed it?", 'Who would have believed that?'],
    },
    {
      type: 'order',
      id: 'c1-u3-l1-e7',
      prompt: 'בנו את המשפט באנגלית',
      sentence: 'מה זה רחוב בלי ספרייה?',
      answer: ['What', 'is', 'a', 'street', 'without', 'a', 'library?'],
      extras: ['with'],
    },
    {
      type: 'listen',
      id: 'c1-u3-l1-e8',
      prompt: 'הקשיבו ובחרו מה שמעתם',
      audio: 'People remember three things, not thirty.',
      options: ['People remember three things, not thirty.', 'People forget three things, not thirty.', 'People remember thirty things, not three.'],
      correctIndex: 0,
    },
    {
      type: 'speak',
      id: 'c1-u3-l1-e9',
      prompt: 'הקריאו את המשפט בקול',
      sentence: 'This library gave us knowledge, friendship and hope.',
      translation: 'הספרייה הזאת נתנה לנו ידע, חברות ותקווה.',
    },
  ],
};
