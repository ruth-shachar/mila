import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, fonts, spacing, textStart } from '../theme/theme';

// מסך הבית. כרגע כותרת ושורות בדיקה לכיוון ימין-לשמאל.
export default function HomeScreen() {
  return (
    // SafeAreaView דואג שהתוכן יתחיל מתחת לחריץ של הטלפון
    <SafeAreaView style={styles.container} edges={['top']}>
      <Text style={styles.title}>בית</Text>

      {/* שורות בדיקה: אמורות להיות מיושרות לימין */}
      <View style={styles.testBox}>
        <Text style={styles.text}>המילה של היום: apple 🍎</Text>
        <Text style={styles.text}>I like apples = אני אוהבת תפוחים</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.lg,
    gap: spacing.md,
  },
  title: { fontFamily: fonts.bold, fontSize: 28, color: colors.primary, textAlign: textStart },
  testBox: { gap: spacing.sm },
  text: { fontFamily: fonts.regular, fontSize: 18, color: colors.text, textAlign: textStart },
});
