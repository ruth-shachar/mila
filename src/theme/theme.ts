// קובץ העיצוב המרכזי של Mila.
// כל המסכים לוקחים מכאן צבעים, גדלים ופונטים, כך ששינוי כאן משנה את כל האפליקציה.

import { Appearance, I18nManager, Platform, TextStyle, ViewStyle } from 'react-native';

// יישור טקסט ל"תחילת השורה": בעברית זה ימין.
// בטלפון 'left' מתהפך לבד לימין במצב RTL. בדפדפן הוא לא מתהפך, אז כותבים שם 'right' במפורש.
export const textStart = Platform.select({
  web: 'right',
  default: 'left',
}) as TextStyle['textAlign'];

// שורה שמסודרת משמאל לימין (לאנגלית), גם כשכל האפליקציה בעברית.
// במצב RTL 'row' מתחיל מימין, אז "הופכים" אותו עם 'row-reverse'.
// בדפדפן הדף תמיד RTL (ראו setup/rtl.ts), בטלפון בודקים את I18nManager.
export const ltrRow: ViewStyle['flexDirection'] =
  Platform.OS === 'web' || I18nManager.isRTL ? 'row-reverse' : 'row';

// טקסט באנגלית: מיושר לשמאל, וגם סימני פיסוק (נקודה, סימן שאלה) נשארים בסוף המשפט.
// בטלפון במצב RTL 'right' מתהפך לשמאל, לכן כותבים שם 'right'.
export const englishText: TextStyle = {
  textAlign: Platform.OS === 'web' || !I18nManager.isRTL ? 'left' : 'right',
  writingDirection: 'ltr',
};

// ---------- צבעים: מצב בהיר ומצב כהה ----------

export const lightColors = {
  primary: '#0F766E', // טורקיז עמוק: כפתורים ראשיים, כותרות
  primarySoft: '#CCFBF1', // טורקיז רך: רקעים של כרטיסים מודגשים
  accent: '#F97362', // אלמוג: הדגשות, רצף ימים (טקסט כהה מעליו)
  background: '#FAF7F2', // קרם: רקע כללי
  surface: '#FFFFFF', // לבן: כרטיסים
  text: '#1F2937', // טקסט ראשי
  textMuted: '#5F6673', // טקסט משני (כהה מספיק לניגודיות AA גם על הרקעים הרכים)
  success: '#10B981', // תשובה נכונה
  successSoft: '#D1FAE5', // רקע ירוק רך לתשובה נכונה
  accentSoft: '#FFE4DE', // רקע אלמוג רך לתשובה שגויה
  chart: '#0D9488', // עמודות בגרפים: טורקיז קצת בהיר וחי יותר, כדי שלא ייראה אפור
  border: '#E5E7EB', // קווים ומסגרות עדינים
  onPrimary: '#FFFFFF', // טקסט על טורקיז
  onAccent: '#1F2937', // טקסט על אלמוג
  // גוונים כהים ל"עובי" של כפתורים ואריחים (השפה התחתונה)
  primaryDark: '#0B544E',
  successDark: '#059669',
  accentDark: '#E2553F',
  // רקעים רכים לאריחים ולכרטיסים צבעוניים
  yellowSoft: '#FEF3C7',
  gold: '#FCD34D', // הדגשה זהובה (פס היעד היומי, תגים)
  warmSoft: '#FFF4E8',
  purpleSoft: '#EDE9FE',
  pinkSoft: '#FFE4E6',
  greenSoft: '#DCFCE7',
  blueSoft: '#DBEAFE',
  iceSoft: '#E0F2FE',
  paper: '#FFFDF7', // נייר של תעודה
  sceneWall: '#DDF1EC', // קיר בסרטונים
  sceneFloor: '#E8D3B0', // רצפה בסרטונים
  errorText: '#C2410C', // טקסט של שגיאה
  // צבעי טקסט עם ניגודיות מספיקה (AA) על לבן ועל הרקעים הרכים
  successText: '#047857', // טקסט ירוק (נכון, עלייה)
  accentText: '#B4412A', // טקסט אלמוג (אזהרה, "חדש!", רצף)
  primaryText: '#0D6B63', // טקסט טורקיז על רקעים צבעוניים
  calendarMid: '#5EB8AE', // ימים עם למידה בינונית בלוח השנה
};

// מצב כהה: רקעים כהים, טקסט בהיר, והטורקיז בהיר יותר (כדי שיהיה קריא)
export const darkColors: typeof lightColors = {
  primary: '#2DD4BF',
  primarySoft: '#134E4A',
  accent: '#FB8A7A',
  background: '#0F1720',
  surface: '#1B2430',
  text: '#F1F5F9',
  textMuted: '#B8C4D3',
  success: '#34D399',
  successSoft: '#0B3B2E',
  accentSoft: '#45211D',
  chart: '#2DD4BF',
  border: '#2E3A48',
  onPrimary: '#042F2E', // טקסט כהה על טורקיז בהיר
  onAccent: '#1F2937',
  primaryDark: '#0F766E',
  successDark: '#059669',
  accentDark: '#E2553F',
  yellowSoft: '#3A2E0F',
  gold: '#FBBF24',
  warmSoft: '#36261A',
  purpleSoft: '#2A2147',
  pinkSoft: '#3F1D27',
  greenSoft: '#123524',
  blueSoft: '#1A2B4A',
  iceSoft: '#0E3147',
  paper: '#1F2937',
  sceneWall: '#1E3B3A',
  sceneFloor: '#3D3122',
  errorText: '#FDBA74',
  successText: '#34D399',
  accentText: '#FB8A7A',
  primaryText: '#2DD4BF',
  calendarMid: '#0F766E',
};

// ---------- בחירת מצב (בהיר / כהה / לפי המכשיר) ----------
// הבחירה נשמרת בדפדפן. כשמשנים אותה, הדף נטען מחדש עם הצבעים החדשים.
export type ThemeMode = 'light' | 'dark' | 'system';
const THEME_KEY = 'mila:theme';

type WebStorage = { getItem: (k: string) => string | null; setItem: (k: string, v: string) => void };
const storage = (globalThis as unknown as { localStorage?: WebStorage }).localStorage;

function savedThemeMode(): ThemeMode {
  try {
    const value = storage?.getItem(THEME_KEY);
    if (value === 'light' || value === 'dark' || value === 'system') return value;
  } catch {
    // אין גישה לאחסון: נשארים במצב בהיר
  }
  return 'light';
}

export const themeMode: ThemeMode = savedThemeMode();
export const isDark = themeMode === 'dark' || (themeMode === 'system' && Appearance.getColorScheme() === 'dark');
export const colors = isDark ? darkColors : lightColors;

// האם אפשר להחליף מצב (כרגע רק בדפדפן)
export const canChangeTheme = !!storage;

export function setThemeMode(mode: ThemeMode) {
  storage?.setItem(THEME_KEY, mode);
  // הצבעים נקבעים כשהאפליקציה עולה, אז טוענים את הדף מחדש
  (globalThis as unknown as { location?: { reload: () => void } }).location?.reload();
}

export const fonts = {
  regular: 'Rubik_400Regular',
  medium: 'Rubik_500Medium',
  bold: 'Rubik_700Bold',
};

// מעל הרוחב הזה (בפיקסלים) המסך נחשב "מחשב": תפריט צד ופריסה רחבה
export const WIDE_BREAKPOINT = 960;

export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 };

export const radius = { sm: 8, md: 14, lg: 20, pill: 999 };
