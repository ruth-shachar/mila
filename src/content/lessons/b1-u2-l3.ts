import type { LessonContent } from '../types';

// B1 · יחידה 2 · שיעור 3: מה דעתך?
// בסיפור: קייט מבקשת מהעובדים רעיונות לשיפור בית הקפה.
export const lesson: LessonContent = {
  id: 'b1-u2-l3',
  title: 'מה דעתך?',
  subtitle: 'I think… · In my opinion… · I agree / I disagree',
  tip: {
    title: 'מביעים דעה בנימוס',
    points: [
      { text: 'פותחים דעה:', example: 'I think… · In my opinion,…' },
      { text: 'מסכימים:', example: "I agree. · That's a good idea!" },
      { text: 'לא מסכימים בעדינות (בבריטניה זה חשוב!):', example: "I'm not sure about that. · I see your point, but…" },
      { text: 'מציעים: What about…? / Why don\'t we…?', example: "Why don't we add vegan cakes?" },
    ],
    examples: [
      { en: 'In my opinion, the music is too loud.', he: 'לדעתי, המוזיקה חזקה מדי.' },
      { en: "I see your point, but it's expensive.", he: 'אני מבין/ה את הנקודה שלך, אבל זה יקר.' },
      { en: 'What about a reading corner?', he: 'מה דעתכם על פינת קריאה?' },
    ],
  },
  exercises: [
    {
      type: 'video',
      id: 'b1-u2-l3-e1',
      prompt: 'צפו בסרטון וענו על השאלות',
      title: 'New ideas',
      place: '💡',
      props: ['📋', '☕', '🪴'],
      lines: [
        { speaker: 'Kate', text: 'I want to make the café better. Any ideas?', translation: 'אני רוצה לשפר את בית הקפה. יש רעיונות?', show: '💡' },
        { speaker: 'Noa', text: "Why don't we add vegan cakes? Lots of young people want them.", translation: 'למה שלא נוסיף עוגות טבעוניות? הרבה צעירים רוצים אותן.', show: '🌱🍰' },
        { speaker: 'Kate', text: "That's a good idea. I agree.", translation: 'זה רעיון טוב. אני מסכימה.', show: '👍' },
        { speaker: 'Sam', text: 'In my opinion, we need a football screen!', translation: 'לדעתי, אנחנו צריכים מסך לכדורגל!', show: '📺⚽' },
        { speaker: 'Kate', text: "I see your point, Sam, but I'm not sure about that.", translation: 'אני מבינה את הנקודה שלך, סאם, אבל אני לא בטוחה לגבי זה.' },
        { speaker: 'Sam', text: 'Worth a try!', translation: 'שווה לנסות!', show: '😄' },
      ],
      questions: [
        { question: 'מה הרעיון של נועה?', options: ['עוגות טבעוניות', 'מסך כדורגל', 'מוזיקה חזקה'], correctIndex: 0 },
        { question: 'מה קייט חושבת על הרעיון של סאם?', options: ['היא מסכימה לגמרי', 'היא לא בטוחה', 'היא כועסת'], correctIndex: 1 },
      ],
    },
    {
      type: 'match',
      id: 'b1-u2-l3-e2',
      prompt: 'התאימו כל ביטוי לתרגום שלו',
      pairs: [
        { en: 'I agree', he: 'אני מסכים/ה' },
        { en: 'in my opinion', he: 'לדעתי' },
        { en: "I'm not sure", he: 'אני לא בטוח/ה' },
        { en: 'a good idea', he: 'רעיון טוב' },
        { en: 'worth a try', he: 'שווה לנסות' },
      ],
    },
    {
      type: 'fill',
      id: 'b1-u2-l3-e3',
      prompt: 'השלימו את המשפט',
      sentence: "Why ___ we open earlier on Sundays?",
      translation: 'למה שלא נפתח מוקדם יותר בימי ראשון?',
      options: ["don't", "doesn't", 'not'],
      correctIndex: 0,
      explanation: "הצעה: Why don't we…?",
    },
    {
      type: 'fill',
      id: 'b1-u2-l3-e4',
      prompt: 'השלימו את המשפט',
      sentence: 'In my ___, the café needs more plants.',
      translation: 'לדעתי, בית הקפה צריך יותר צמחים.',
      options: ['think', 'opinion', 'idea'],
      correctIndex: 1,
      explanation: 'In my opinion = לדעתי.',
    },
    {
      type: 'choice',
      id: 'b1-u2-l3-e5',
      prompt: 'איזו תשובה הכי מנומסת כשלא מסכימים?',
      word: 'קייט: "Let\'s close on Mondays." ואת/ה לא מסכים/ה',
      options: ['No. Bad idea.', "I see your point, but Monday is busy.", "You're wrong.", 'Never!'],
      correctIndex: 1,
    },
    {
      type: 'order',
      id: 'b1-u2-l3-e6',
      prompt: 'בנו את המשפט באנגלית',
      sentence: 'מה דעתכם על פינת קריאה?',
      answer: ['What', 'about', 'a', 'reading', 'corner?'],
      extras: ['think'],
    },
    {
      type: 'listen',
      id: 'b1-u2-l3-e7',
      prompt: 'הקשיבו ובחרו מה שמעתם',
      audio: "I'm not sure about that.",
      options: ["I'm not sure about that.", "I'm sure about that.", "I'm not sorry about that."],
      correctIndex: 0,
    },
    {
      type: 'speak',
      id: 'b1-u2-l3-e8',
      prompt: 'הקריאו את המשפט בקול',
      sentence: "I see your point, but I'm not sure about that.",
      translation: 'אני מבין/ה את הנקודה שלך, אבל אני לא בטוח/ה לגבי זה.',
    },
  ],
};
