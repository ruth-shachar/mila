import { Children, cloneElement, isValidElement, ReactNode } from 'react';
import { Platform, StyleSheet, Text, TextProps } from 'react-native';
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

// JSX כמו <AppText>ברמה {level} · {count} תרגילים</AppText> מגיע כמה חלקים נפרדים ("ברמה ", "B1", ...).
// מחברים חלקים צמודים של טקסט ומספרים למחרוזת אחת, ורק אז מבודדים את האנגלית והמספרים.
// כך גם מילה או מספר שהגיעו מביטוי {…} מבודדים נכון (ולא מתהפכים), והרווחים נשארים בתוך אותו טקסט.
function fixMixedText(children: ReactNode): ReactNode {
  const parts: ReactNode[] = [];
  let run: string | null = null;
  Children.forEach(children, (child) => {
    // null / false (למשל {cond && ...}) לא מוצגים, ולא קוטעים את הטקסט
    if (child == null || typeof child === 'boolean') return;
    if (typeof child === 'string' || typeof child === 'number') {
      run = (run ?? '') + String(child);
    } else {
      if (run !== null) parts.push(isolateLatin(run));
      run = null;
      parts.push(child);
    }
  });
  if (run !== null) parts.push(isolateLatin(run));
  if (parts.length === 0) return children;
  return parts.length === 1 ? parts[0] : parts.map((p, i) => (typeof p === 'string' ? p : withKey(p, i)));
}

// רכיבים בתוך רשימה צריכים key
function withKey(node: ReactNode, i: number): ReactNode {
  return isValidElement(node) && node.key == null ? cloneElement(node, { key: `p${i}` }) : node;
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

// רווח "בלתי נראה" בין מילים שמוצגות כרכיבים נפרדים בשורה (למשל מילים שאפשר ללחוץ עליהן).
// על המסך הוא לא תופס מקום (המרווח כבר קיים בעיצוב), אבל בטקסט של הדף יש רווח אמיתי,
// כך שקורא מסך, העתקה ותרגום אוטומטי מקבלים "Noa wakes up" ולא "Noawakesup".
export function WordSpace() {
  if (Platform.OS !== 'web') return null;
  return <Text style={styles.collapsedSpace}>{' '}</Text>;
}

const styles = StyleSheet.create({
  // white-space: normal: רווח בסוף שורה "מתקפל" ולא נראה (ב-web)
  collapsedSpace: { whiteSpace: 'normal', width: 0, overflow: 'hidden' } as object,
  base: { color: colors.text, textAlign: textStart },
  title: { fontFamily: fonts.bold, fontSize: 28 },
  subtitle: { fontFamily: fonts.medium, fontSize: 20 },
  body: { fontFamily: fonts.regular, fontSize: 16, lineHeight: 24 },
  caption: { fontFamily: fonts.regular, fontSize: 13, color: colors.textMuted },
});
