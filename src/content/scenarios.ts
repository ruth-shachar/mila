import type { Level } from './types';

// תרחישי שיחה עם AI. ההנחיות ל-AI עצמן נמצאות בשרת (supabase/functions/tutor-chat),
// וכאן רק מה שמוצג באפליקציה. ה-id חייב להיות זהה בשני המקומות.
export type Scenario = {
  id: string;
  partner: string; // שם הדמות (כמו ב-cast)
  emoji: string;
  title: string;
  description: string;
  minLevel: Level; // מומלץ מהרמה הזו
  opening: { en: string; he: string }; // המשפט הראשון של הדמות
};

export const scenarios: Scenario[] = [
  {
    id: 'meet-sam',
    partner: 'Sam',
    emoji: '👋',
    title: 'להכיר את סאם',
    description: 'שיחת היכרות ראשונה עם השכן החדש',
    minLevel: 'A1',
    opening: { en: "Hi! I'm Sam, I live next door. What's your name?", he: 'היי! אני סאם, אני גר בבית ליד. איך קוראים לך?' },
  },
  {
    id: 'cafe',
    partner: 'Kate',
    emoji: '☕',
    title: 'הזמנה בבית קפה',
    description: 'מזמינים שתייה ואוכל אצל קייט',
    minLevel: 'A1',
    opening: { en: 'Hello and welcome to The Corner Café! What can I get you today?', he: 'שלום וברוכים הבאים לקורנר קפה! מה אפשר להביא לך היום?' },
  },
  {
    id: 'grandma',
    partner: 'Grandma Ruth',
    emoji: '🫖',
    title: 'תה אצל סבתא רות',
    description: 'מספרים על היום, המשפחה והתחביבים',
    minLevel: 'A2',
    opening: { en: 'Come in, dear! Sit down, the tea is ready. How was your day?', he: 'היכנסי, יקירתי! שבי, התה מוכן. איך היה היום שלך?' },
  },
  {
    id: 'travel',
    partner: 'Sam',
    emoji: '🧳',
    title: 'מתכננים טיול',
    description: 'מתכננים עם סאם סוף שבוע מחוץ ללונדון',
    minLevel: 'A2',
    opening: { en: "Let's go somewhere this weekend! Beach or mountains?", he: 'בוא/י ניסע לאנשהו בסוף השבוע! ים או הרים?' },
  },
  {
    id: 'interview',
    partner: 'Kate',
    emoji: '💼',
    title: 'ראיון עבודה',
    description: 'קייט מראיינת אותך לעבודה בבית הקפה',
    minLevel: 'B1',
    opening: { en: 'Thanks for coming in. So, tell me a little about yourself.', he: 'תודה שבאת. אז, ספר/י לי קצת על עצמך.' },
  },
  {
    id: 'leo',
    partner: 'Leo',
    emoji: '🐱',
    title: 'שיחה חופשית עם ליאו',
    description: 'מדברים על מה שרוצים, עם חתול קצת עצלן',
    minLevel: 'A1',
    opening: { en: "Oh, it's you. I was sleeping, but OK. What do you want to talk about?", he: 'אה, זה את/ה. ישנתי, אבל בסדר. על מה רוצים לדבר?' },
  },
];

export function getScenario(id: string): Scenario | undefined {
  return scenarios.find((s) => s.id === id);
}
