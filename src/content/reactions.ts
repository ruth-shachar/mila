// תגובות משתנות למשוב, כדי שלא יהיה תמיד אותו משפט. {n} = כמה ברצף.
const correct = [
  'כל הכבוד! 🎉',
  'מצוין! ⭐',
  'בדיוק ככה! 👏',
  'יפה מאוד! 🌟',
  'ליאו מגרגר מרוב גאווה 🐱',
  'סאם היה אומר: Brilliant! 🙌',
  'סבתא רות מחייכת אלייך 😊',
];
const combo = [
  '🔥 {n} ברצף! אי אפשר לעצור אתכם',
  '🔥 {n} תשובות נכונות ברצף!',
  'ליאו קם מהספה בשבילך! 🐱 {n} ברצף',
  'וואו, {n} ברצף! 🚀',
];
const wrong = [
  'כמעט! 💪',
  'לא נורא, ככה לומדים 🌱',
  'טעות היא חלק מהדרך 🙂',
  'גם ליאו נופל לפעמים מהספה 🐱',
  'בפעם הבאה זה שלכם 💪',
];

const pickOne = (list: string[]) => list[Math.floor(Math.random() * list.length)];

// בוחר תגובה לפי התשובה וכמה תשובות נכונות היו ברצף
export function pickReaction(isCorrect: boolean, streak: number): string {
  if (!isCorrect) return pickOne(wrong);
  if (streak >= 3) return pickOne(combo).replace('{n}', String(streak));
  return pickOne(correct);
}
