import type { LessonContent } from '../types';

// B1 · יחידה 1 · שיעור 2: לקוח לא מרוצה. אנגלית מנומסת.
// בסיפור: המשמרת הראשונה של נועה, ולקוח שהקפה שלו קר.
export const lesson: LessonContent = {
  id: 'b1-u1-l2',
  title: 'לקוח לא מרוצה',
  subtitle: "אנגלית מנומסת: Could I…? I'm afraid…, should",
  tip: {
    title: 'להיות מנומס/ת באנגלית',
    points: [
      { text: 'באנגלית, ישירות נשמעת לפעמים גסה. במקום Give me מבקשים כך:', example: 'Could I have a latte, please?' },
      { text: 'כשצריך למסור חדשות לא נעימות, מתחילים כך ("אני חוששת ש..."):', example: "I'm afraid we don't have any." },
      { text: 'כדי לתת עצה משתמשים ב-should, בלי to אחריו:', example: 'You should try the cake.' },
    ],
    examples: [
      { en: 'Could I have a latte, please?', he: 'אפשר לקבל לאטה, בבקשה?' },
      { en: "I'm afraid we don't have any.", he: 'אני חוששת שאין לנו.' },
      { en: 'You should try the cake.', he: 'כדאי לך לטעום את העוגה.' },
    ],
  },
  exercises: [
    {
      type: 'video',
      id: 'b1-u1-l2-v1',
      prompt: 'צפו בסרטון וענו על השאלות',
      title: "An unhappy customer",
      place: "☕",
      props: ["☕","🍰","🧾"],
      lines: [
        { speaker: "Customer", text: "Excuse me, my coffee is cold.", translation: "סליחה, הקפה שלי קר.", show: "🥶☕" },
        { speaker: "Noa", text: "I'm so sorry. I'll make you a new one right away.", translation: "אני מאוד מצטערת. אכין לך חדש מיד." },
        { speaker: "Customer", text: "Could I also have a piece of cake?", translation: "אפשר גם פרוסת עוגה?", show: "🍰" },
        { speaker: "Noa", text: "Of course. The cake is on us.", translation: "בטח. העוגה על חשבוננו." },
        { speaker: "Kate", text: "Well done, Noa. That's how we do it here.", translation: "כל הכבוד, נועה. ככה עושים את זה אצלנו.", show: "👏" },
      ],
      questions: [
        { question: "מה הבעיה של הלקוח?", options: ["הקפה קר","אין עוגה","החשבון יקר"], correctIndex: 0 },
        { question: "מה נועה נותנת ללקוח בחינם?", options: ["קפה","עוגה","מים"], correctIndex: 1 },
      ],
    },
    {
      type: 'choice',
      id: 'b1-u1-l2-e1',
      prompt: 'איזו בקשה הכי מנומסת?',
      word: 'בבית קפה ☕',
      options: ['Give me a coffee.', 'I want coffee now.', 'Could I have a coffee, please?', 'Coffee!'],
      correctIndex: 2,
    },
    {
      type: 'fill',
      id: 'b1-u1-l2-e2',
      prompt: 'השלימו את המשפט',
      sentence: "You ___ try the apple cake. It's delicious!",
      translation: 'כדאי לך לטעום את עוגת התפוחים. היא טעימה!',
      options: ['should', 'should to', 'must to'],
      correctIndex: 0,
      explanation: 'אחרי should (וגם אחרי can, must, will) אין to: You should try.',
    },
    {
      type: 'dialogue',
      id: 'b1-u1-l2-e3',
      prompt: 'את/ה נועה. בחרו מה לענות',
      scene: '😤 המשמרת הראשונה. לקוח לא מרוצה',
      lines: [
        { kind: 'say', speaker: 'Customer', text: 'Excuse me, this coffee is cold!', translation: 'סליחה, הקפה הזה קר!' },
        { kind: 'choose', options: ['Not my problem.', "I'm so sorry. I'll make you a new one right away.", 'Sorry, you are cold.'], correctIndex: 1 },
        { kind: 'say', speaker: 'Customer', text: "And I've been waiting for twenty minutes!", translation: 'ואני מחכה כבר עשרים דקות!' },
        { kind: 'choose', options: ['So what?', 'You should wait more.', "I'm afraid we're very busy today. Your coffee is on us."], correctIndex: 2 },
        { kind: 'say', speaker: 'Customer', text: "Oh... that's very kind. Thank you.", translation: 'אה... זה מאוד נחמד. תודה.' },
      ],
    },
    {
      type: 'match',
      id: 'b1-u1-l2-e4',
      prompt: 'התאימו כל ביטוי לתרגום שלו',
      pairs: [
        { en: 'Could you…?', he: 'תוכל/י בבקשה...?' },
        { en: "I'm afraid…", he: 'אני חושש/ת ש...' },
        { en: 'on us', he: 'על חשבוננו' },
        { en: 'right away', he: 'מיד' },
        { en: 'Excuse me', he: 'סליחה (כדי לפנות)' },
      ],
    },
    {
      type: 'fill',
      id: 'b1-u1-l2-e5',
      prompt: 'השלימו את המשפט',
      sentence: "I'm afraid we ___ any more croissants.",
      translation: 'אני חוששת שאין לנו יותר קרואסונים.',
      options: ["don't have", 'not have', 'no have'],
      correctIndex: 0,
      explanation: "\"אין לנו\" = we don't have. בלי don't המשפט שגוי.",
    },
    {
      type: 'listen',
      id: 'b1-u1-l2-e6',
      prompt: 'הקשיבו ובחרו מה שמעתם',
      audio: 'Could I have the bill, please?',
      options: ['Could I have the ball, please?', 'Could I have the bill, please?', 'Could I have the bell, please?'],
      correctIndex: 1,
    },
    {
      type: 'speak',
      id: 'b1-u1-l2-e7',
      prompt: 'הקריאו את המשפט בקול',
      sentence: 'Could I have a latte, please?',
      translation: 'אפשר לקבל לאטה, בבקשה?',
    },
  ],
};
