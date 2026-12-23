import { Children, ReactNode } from 'react';
import { StyleSheet, Text, TextProps } from 'react-native';
import { colors, fonts, textStart } from '../theme/theme';

// סוגי הטקסט באפליקציה. כדי להוסיף סוג חדש, מוסיפים אותו כאן וב-styles למטה.
type Variant = 'title' | 'subtitle' | 'body' | 'caption';

type Props = TextProps & {
  variant?: Variant;
  color?: string;
};

// ---------- עברית ואנגלית באותה שורה ----------
// כשיש אנגלית בתוך משפט בעברית, סימני פיסוק ליד האנגלית "קופצים" לצד הלא נכון.
// הפתרון: עוטפים כל קטע באנגלית בתווים בלתי נראים (LRI ו-PDI),
// שאומרים לדפדפן ולטלפון "זה קטע משמאל לימין, אל תערבב אותו עם מה שמסביב".
const LRI = '⁦';
const PDI = '⁩';
const HEBREW = /[֐-׿]/;
// קטע באנגלית: מתחיל ונגמר באות או מספר, ויכול לכלול רווחים, גרש ומקף באמצע
const LATIN_RUN = /[A-Za-z0-9\u00C0-\u024F][A-Za-z0-9\u00C0-\u024F'’\- ]*[A-Za-z0-9\u00C0-\u024F'’]|[A-Za-z0-9\u00C0-\u024F]/g;

function isolateLatin(text: string): string {
  if (!HEBREW.test(text)) return text; // טקסט בלי עברית לא צריך תיקון
  return text.replace(LATIN_RUN, (run) => LRI + run + PDI);
}

function fixMixedText(children: ReactNode): ReactNode {
  return Children.map(children, (child) => (typeof child === 'string' ? isolateLatin(child) : child));
}

// טקסט בסיסי: כבר מגיע עם הפונט Rubik, צבע ויישור לימין.
// במקום <Text> משתמשים בכל האפליקציה ב-<AppText>.
export default function AppText({ variant = 'body', color, style, children, ...rest }: Props) {
  return (
    <Text style={[styles.base, styles[variant], color ? { color } : null, style]} {...rest}>
      {fixMixedText(children)}
    </Text>
  );
}

const styles = StyleSheet.create({
  base: { color: colors.text, textAlign: textStart },
  title: { fontFamily: fonts.bold, fontSize: 28 },
  subtitle: { fontFamily: fonts.medium, fontSize: 20 },
  body: { fontFamily: fonts.regular, fontSize: 16, lineHeight: 24 },
  caption: { fontFamily: fonts.regular, fontSize: 13, color: colors.textMuted },
});
