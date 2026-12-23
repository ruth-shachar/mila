// הדמויות של Mila: איך כל דמות נראית ונשמעת בסרטונים.
// pitch = גובה הקול (1 = רגיל). voice = קול של אישה (f) או גבר (m), accent = מבטא מועדף:
// GB בריטי, US אמריקאי, IN הודי. כל דמות מקבלת קול אמיתי משלה (services/speech.ts).
export type CastMember = { emoji: string; pitch: number; voice?: 'f' | 'm'; accent?: 'GB' | 'US' | 'IN'; name: string };

export const cast: Record<string, CastMember> = {
  Noa: { emoji: '👧', pitch: 1.25, voice: 'f', accent: 'US', name: 'נועה' },
  Sam: { emoji: '👦', pitch: 1.05, voice: 'm', accent: 'GB', name: 'סאם' },
  'Grandma Ruth': { emoji: '👵', pitch: 0.8, voice: 'f', accent: 'GB', name: 'סבתא רות' },
  Leo: { emoji: '🐱', pitch: 1.7, voice: 'm', accent: 'GB', name: 'ליאו' },
  Mum: { emoji: '👩', pitch: 1.1, voice: 'f', accent: 'US', name: 'אמא' },
  Dad: { emoji: '👨', pitch: 0.7, voice: 'm', accent: 'US', name: 'אבא' },
  Itai: { emoji: '🧒', pitch: 1.45, voice: 'm', accent: 'US', name: 'איתי' },
  Kate: { emoji: '👩‍💼', pitch: 0.85, voice: 'f', accent: 'GB', name: 'קייט' },
  Customer: { emoji: '🧔', pitch: 0.85, voice: 'm', accent: 'GB', name: 'לקוח' },
  Martin: { emoji: '👨‍💼', pitch: 0.8, voice: 'm', accent: 'GB', name: 'מרטין (העורך)' },
  Priya: { emoji: '👩🏽', pitch: 1.15, voice: 'f', accent: 'IN', name: 'פרייה' },
  Seller: { emoji: '🧑‍🍳', pitch: 0.95, voice: 'm', accent: 'GB', name: 'מוכר/ת' },
  Teacher: { emoji: '🧑‍🏫', pitch: 0.95, voice: 'f', accent: 'GB', name: 'המורה' },
  Lily: { emoji: '👱‍♀️', pitch: 1.35, voice: 'f', accent: 'GB', name: 'לילי (חברה מבית הספר)' },
  Stranger: { emoji: '🧑‍🦳', pitch: 0.9, voice: 'm', accent: 'GB', name: 'עובר אורח' },
  'Mr Evans': { emoji: '👨‍🍳', pitch: 0.7, voice: 'm', accent: 'GB', name: 'מר אוונס (האופה)' },
};

// דמות שלא ברשימה (למשל "Teacher") מקבלת מראה וקול רגילים
export function getCastMember(speaker: string): CastMember {
  return cast[speaker] ?? { emoji: '🙂', pitch: 1, name: speaker };
}

// ---------- היכרות עם הדמויות (למסך "הכירו את הדמויות") ----------
export const storySummary =
  'נועה, בת 16 מישראל, עוברת עם המשפחה שלה ללונדון. שם היא פוגשת את סאם, השכן המצחיק, את סבתא רות ואת ליאו החתול. ' +
  'בהמשך היא מתחילה לעבוד בבית קפה, לומדת באוניברסיטה באדינבורו, ושנים אחר כך עובדת כעיתונאית בלונדון.';

export const castIntro: { key: string; about: string; where: string }[] = [
  { key: 'Noa', about: 'בת 16 מישראל שעברה ללונדון. אמיצה, סקרנית, ולפעמים קצת לחוצה.', where: 'בכל הסיפור' },
  { key: 'Sam', about: 'השכן של נועה. מצחיק, אוהב כדורגל ואוכל, ותמיד רעב.', where: 'מ-A1 ועד B2' },
  { key: 'Grandma Ruth', about: 'הסבתא של סאם. חכמה וחמה, אופה עוגות ומספרת סיפורים.', where: 'מ-A1 ועד C1' },
  { key: 'Leo', about: 'החתול השחור-לבן של סבתא רות. עצלן, אוהב דגים ושונא את השואב אבק.', where: 'מ-A1' },
  { key: 'Mum', about: 'אמא של נועה. מארגנת את המעבר ללונדון ומבשלת ארוחות שישי.', where: 'A1, יחידה 2' },
  { key: 'Itai', about: 'האח הקטן של נועה, בן 8. מת על כדורגל, בדיוק כמו סאם.', where: 'A1, יחידה 2' },
  { key: 'Kate', about: 'מנהלת בית הקפה שבו נועה עובדת. הוגנת, רצינית ונחמדה.', where: 'B1' },
  { key: 'Priya', about: 'השותפה של נועה לדירה באוניברסיטה. אוהבת תיאטרון ודיבייט.', where: 'B2' },
  { key: 'Martin', about: 'העורך בעיתון שבו נועה עובדת, שנים אחר כך. קשוח אבל מלמד הרבה.', where: 'C1' },
];
