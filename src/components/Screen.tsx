import { ReactNode } from 'react';
import { ScrollView, StyleSheet, View, ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing } from '../theme/theme';

// הרוחב המקסימלי של התוכן. בטלפון המסך צר יותר ממנו, אז אין שינוי.
// במחשב התוכן נשאר ברוחב נוח ומופיע במרכז.
const MAX_WIDTH = 560;

type Props = {
  children: ReactNode;
  scroll?: boolean; // האם אפשר לגלול (ברירת מחדל: כן)
  contentStyle?: ViewStyle;
};

// מעטפת לכל מסך: רקע, אזור בטוח מתחת לחריץ, גלילה ורוחב מקסימלי.
export default function Screen({ children, scroll = true, contentStyle }: Props) {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {scroll ? (
        <ScrollView contentContainerStyle={[styles.content, contentStyle]}>{children}</ScrollView>
      ) : (
        <View style={[styles.content, styles.fill, contentStyle]}>{children}</View>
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
});
