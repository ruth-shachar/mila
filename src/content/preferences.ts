// השאלות של שאלון הפתיחה (ומסך ההעדפות): מה המטרה, מה חשוב לשפר, וכמה זמן ביום.

export type Goal = 'travel' | 'work' | 'school' | 'exams' | 'fun';
export type Focus = 'speaking' | 'listening' | 'vocabulary' | 'grammar';

export const goalOptions: { id: Goal; emoji: string; label: string }[] = [
  { id: 'travel', emoji: '✈️', label: 'טיולים בחו"ל' },
  { id: 'work', emoji: '💼', label: 'עבודה וקריירה' },
  { id: 'school', emoji: '🎓', label: 'בית ספר ולימודים' },
  { id: 'exams', emoji: '📝', label: 'מבחן (בגרות, פסיכומטרי, אמירנט)' },
  { id: 'fun', emoji: '🎉', label: 'סתם בשביל הכיף' },
];

export const focusOptions: { id: Focus; emoji: string; label: string }[] = [
  { id: 'speaking', emoji: '🗣️', label: 'לדבר בביטחון' },
  { id: 'listening', emoji: '👂', label: 'להבין כשמדברים אליי' },
  { id: 'vocabulary', emoji: '📚', label: 'להכיר יותר מילים' },
  { id: 'grammar', emoji: '✏️', label: 'לכתוב ולדבר נכון (דקדוק)' },
];

// כמה זמן ביום ← כמה תרגילים ביעד היומי
export const timeOptions: { goal: number; emoji: string; label: string }[] = [
  { goal: 5, emoji: '☕', label: '5 דקות · קליל' },
  { goal: 10, emoji: '🙂', label: '10 דקות · רגיל' },
  { goal: 20, emoji: '💪', label: '15 דקות · רציני' },
  { goal: 30, emoji: '🔥', label: '20 דקות ומעלה · אינטנסיבי' },
];

// הערכה עצמית של הרמה ← מאיפה מתחיל מבחן המיון (null = מתחילים מאפס, בלי מבחן)
export const selfLevelOptions: { start: 'A1' | 'A2' | 'B1' | null; emoji: string; label: string; hint: string }[] = [
  { start: null, emoji: '🌱', label: 'מתחיל/ה לגמרי', hint: 'מתחילים מהבסיס, בלי מבחן' },
  { start: 'A1', emoji: '🙂', label: 'יודע/ת קצת', hint: 'מבחן קצר יתאים את הרמה' },
  { start: 'A2', emoji: '💬', label: 'מסתדר/ת בשיחה פשוטה', hint: 'המבחן יתחיל מרמה בינונית' },
  { start: 'B1', emoji: '🚀', label: 'טוב/ה מאוד', hint: 'המבחן יתחיל מרמה גבוהה' },
];

// מה שנאסף בשאלון הפתיחה (לפני שיודעים את הרמה)
export type OnboardingProfile = {
  name: string;
  goal: Goal | null;
  focus: Focus | null;
  dailyGoal: number;
};
