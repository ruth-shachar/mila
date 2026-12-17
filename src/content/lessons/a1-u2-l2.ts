import type { LessonContent } from '../types';

// A1 · יחידה 2 · שיעור 2: של מי זה?
// בסיפור: הבלגן בבית של נועה אחרי המעבר. של מי כל דבר?
export const lesson: LessonContent = {
  id: 'a1-u2-l2',
  title: 'של מי זה?',
  subtitle: "my, your, his, her · Sam's bag",
  tip: {
    title: 'שלי, שלך, שלו, שלה',
    points: [
      { text: 'my = שלי, your = שלך, his = שלו, her = שלה. כולן באות לפני המילה:', example: 'his bag · her hat' },
      { text: 'his לבן, her לבת. "התיק של סאם" הוא his bag, ו"הכובע של נועה" הוא her hat.' },
      { text: 'אפשר גם להשתמש בשם: מוסיפים s\' לשם, ואז את המילה. "התיק של סאם" זה:', example: "Sam's bag" },
    ],
    examples: [
      { en: 'This is your cake.', he: 'זאת העוגה שלך.' },
      { en: "That's his football.", he: 'זה הכדורגל שלו.' },
      { en: "Leo is Ruth's cat.", he: 'ליאו הוא החתול של רות.' },
    ],
  },
  exercises: [
    {
      type: 'video',
      id: 'a1-u2-l2-e9',
      prompt: 'צפו בסרטון וענו על השאלות',
      title: "Whose bag is it?",
      place: '📦',
      props: ["📦","🧳","📦"],
      lines: [
        { speaker: "Mum", text: "Noa, is this your bag?", translation: "נועה, זה התיק שלך?", show: "🎒" },
        { speaker: "Noa", text: "No, it's Itai's bag.", translation: "לא, זה התיק של איתי.", show: "🎒🧒" },
        { speaker: "Itai", text: "Yes! It's my bag!", translation: "כן! זה התיק שלי!" },
        { speaker: "Mum", text: "And this hat? Is it his hat?", translation: "והכובע הזה? זה הכובע שלו?", show: "👒" },
        { speaker: "Noa", text: "No, Mum. It's your hat!", translation: "לא, אמא. זה הכובע שלך!", show: "👒👩" },
        { speaker: "Mum", text: "Oh! Yes, it is.", translation: "אה! כן, נכון." },
      ],
      questions: [
        { question: "של מי התיק?", options: ["של נועה","של איתי","של אמא"], correctIndex: 1 },
        { question: "של מי הכובע?", options: ["של אמא","של איתי","של נועה"], correctIndex: 0 },
      ],
    },
    {
      type: 'match',
      id: 'a1-u2-l2-e1',
      prompt: 'התאימו כל מילה לתרגום שלה',
      pairs: [
        { en: 'my', he: 'שלי' },
        { en: 'your', he: 'שלך' },
        { en: 'his', he: 'שלו' },
        { en: 'her', he: 'שלה' },
      ],
    },
    {
      type: 'fill',
      id: 'a1-u2-l2-e2',
      prompt: 'השלימו את המשפט',
      sentence: 'Sam is looking for ___ football.',
      translation: 'סאם מחפש את הכדורגל שלו.',
      options: ['her', 'his', 'my'],
      correctIndex: 1,
      explanation: 'סאם הוא בן, אז "שלו" = his.',
    },
    {
      type: 'fill',
      id: 'a1-u2-l2-e3',
      prompt: 'השלימו את המשפט',
      sentence: 'Noa loves ___ new hat.',
      translation: 'נועה אוהבת את הכובע החדש שלה.',
      options: ['her', 'his', 'your'],
      correctIndex: 0,
      explanation: 'נועה היא בת, אז "שלה" = her.',
    },
    {
      type: 'choice',
      id: 'a1-u2-l2-e4',
      prompt: 'איך אומרים באנגלית?',
      word: 'החתול של סבתא רות',
      options: ["Grandma Ruth's cat", "cat's Grandma Ruth", 'Grandma Ruth cat of', 'the cat Grandma Ruth'],
      correctIndex: 0,
    },
    {
      type: 'listen',
      id: 'a1-u2-l2-e5',
      prompt: 'הקשיבו ובחרו מה שמעתם',
      audio: 'Is this your bag?',
      options: ['Is this my bag?', 'Is this your bag?', 'Is this her bag?'],
      correctIndex: 1,
    },
    {
      type: 'order',
      id: 'a1-u2-l2-e6',
      prompt: 'בנו את המשפט באנגלית',
      sentence: 'זה התיק של סאם.',
      answer: ['This', 'is', "Sam's", 'bag.'],
      extras: ['of'],
    },
    {
      type: 'dialogue',
      id: 'a1-u2-l2-e7',
      prompt: 'את/ה נועה. בחרו מה לענות',
      scene: '📦 ארגזים בבית החדש של נועה',
      lines: [
        { kind: 'say', speaker: 'Mum', text: 'Noa, is this your book?', translation: 'נועה, זה הספר שלך?' },
        { kind: 'choose', options: ["No, it's Itai's book.", "No, it's book Itai.", "No, I'm a book."], correctIndex: 0 },
        { kind: 'say', speaker: 'Mum', text: 'And this pink bag?', translation: 'והתיק הוורוד הזה?' },
        { kind: 'choose', options: ["Yes! That's his bag.", "Yes! That's my bag.", "Yes! That's me bag."], correctIndex: 1 },
        { kind: 'say', speaker: 'Mum', text: 'And why is Leo in the box?!', translation: 'ולמה ליאו בתוך הארגז?!' },
      ],
    },
    {
      type: 'speak',
      id: 'a1-u2-l2-e8',
      prompt: 'הקריאו את המשפט בקול',
      sentence: "Leo is Grandma Ruth's cat.",
      translation: 'ליאו הוא החתול של סבתא רות.',
    },
  ],
};
