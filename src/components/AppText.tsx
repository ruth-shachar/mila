import { StyleSheet, Text, TextProps } from 'react-native';
import { colors, fonts, textStart } from '../theme/theme';

// סוגי הטקסט באפליקציה. כדי להוסיף סוג חדש, מוסיפים אותו כאן וב-styles למטה.
type Variant = 'title' | 'subtitle' | 'body' | 'caption';

type Props = TextProps & {
  variant?: Variant;
  color?: string;
};

// טקסט בסיסי: כבר מגיע עם הפונט Rubik, צבע ויישור לימין.
// במקום <Text> משתמשים בכל האפליקציה ב-<AppText>.
export default function AppText({ variant = 'body', color, style, ...rest }: Props) {
  return <Text style={[styles.base, styles[variant], color ? { color } : null, style]} {...rest} />;
}

const styles = StyleSheet.create({
  base: { color: colors.text, textAlign: textStart },
  title: { fontFamily: fonts.bold, fontSize: 28 },
  subtitle: { fontFamily: fonts.medium, fontSize: 20 },
  body: { fontFamily: fonts.regular, fontSize: 16, lineHeight: 24 },
  caption: { fontFamily: fonts.regular, fontSize: 13, color: colors.textMuted },
});
