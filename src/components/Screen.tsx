import { ReactNode } from 'react';
import { ScrollView, StyleSheet, useWindowDimensions, View, ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, WIDE_BREAKPOINT } from '../theme/theme';

// הרוחב המקסימלי של התוכן. בטלפון המסך צר יותר ממנו, אז אין שינוי.
// במחשב התוכן נשאר ברוחב נוח ומופיע במרכז.
const MAX_WIDTH = 560;

type Props = {
  children: ReactNode;
  scroll?: boolean; // האם אפשר לגלול (ברירת מחדל: כן)
  contentStyle?: ViewStyle;
  // פס קבוע בתחתית המסך (לא נגלל), למשל משוב וכפתור "המשך" בשיעור
  footer?: ReactNode;
  footerStyle?: ViewStyle;
};

// מעטפת לכל מסך: רקע, אזור בטוח מתחת לחריץ, גלילה ורוחב מקסימלי.
export default function Screen({ children, scroll = true, contentStyle, footer, footerStyle }: Props) {
  // במחשב התוכן רחב יותר, כדי לנצל את המסך
  const { width } = useWindowDimensions();
  const wideStyle = width >= WIDE_BREAKPOINT ? styles.wide : undefined;
  return (
    <SafeAreaView style={styles.container} edges={footer ? ['top', 'bottom'] : ['top']}>
      {scroll ? (
        <ScrollView style={styles.fill} contentContainerStyle={[styles.content, wideStyle, contentStyle]}>{children}</ScrollView>
      ) : (
        <View style={[styles.content, wideStyle, styles.fill, contentStyle]}>{children}</View>
      )}
      {footer && (
        <View style={[styles.footer, footerStyle]}>
          <View style={styles.footerInner}>{footer}</View>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: {
    padding: spacing.lg,
    gap: spacing.lg,
    width: '100%',
    maxWidth: MAX_WIDTH,
    alignSelf: 'center',
  },
  fill: { flex: 1 },
  wide: { maxWidth: 820, paddingVertical: spacing.xl },
  footer: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.surface,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  footerInner: { width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center', gap: spacing.sm },
});
