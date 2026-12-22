// קובץ העיצוב המרכזי של Mila.
// כל המסכים לוקחים מכאן צבעים, גדלים ופונטים, כך ששינוי כאן משנה את כל האפליקציה.

import { I18nManager, Platform, TextStyle, ViewStyle } from 'react-native';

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

export const colors = {
  primary: '#0F766E', // טורקיז עמוק: כפתורים ראשיים, כותרות
  primarySoft: '#CCFBF1', // טורקיז רך: רקעים של כרטיסים מודגשים
  accent: '#F97362', // אלמוג: הדגשות, רצף ימים (טקסט כהה מעליו)
  background: '#FAF7F2', // קרם: רקע כללי
  surface: '#FFFFFF', // לבן: כרטיסים
  text: '#1F2937', // טקסט ראשי
  textMuted: '#6B7280', // טקסט משני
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
};

export const fonts = {
  regular: 'Rubik_400Regular',
  medium: 'Rubik_500Medium',
  bold: 'Rubik_700Bold',
};

// מעל הרוחב הזה (בפיקסלים) המסך נחשב "מחשב": תפריט צד ופריסה רחבה
export const WIDE_BREAKPOINT = 960;

export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 };

export const radius = { sm: 8, md: 14, lg: 20, pill: 999 };
