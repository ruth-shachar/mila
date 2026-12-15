import type { Level } from './types';

// מידע על כל רמה: שם בעברית, תיאור קצר, והרמה הבאה
export const levelInfo: Record<Level, { name: string; description: string; next: string }> = {
  A1: {
    name: 'מתחילים',
    description: 'מתחילים מההתחלה: ברכות, היכרות, מספרים וצבעים.',
    next: 'A2',
  },
  A2: {
    name: 'בסיסי',
    description: 'יש לך בסיס. עכשיו לומדים לספר מה עשית ולדבר על היום-יום.',
    next: 'B1',
  },
  B1: {
    name: 'בינוני',
    description: 'את/ה מסתדר/ת יפה! עכשיו מדברים על ניסיון, נותנים עצות ומנהלים שיחות אמיתיות.',
    next: 'B2',
  },
};
