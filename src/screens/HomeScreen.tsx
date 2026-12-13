import { useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppText from '../components/AppText';
import Button from '../components/Button';
import Card from '../components/Card';
import { colors, spacing } from '../theme/theme';

// מסך הבית. כרגע מציג את רכיבי הבסיס כדי לבדוק שהם נראים טוב.
export default function HomeScreen() {
  const [presses, setPresses] = useState(0);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* סוגי הטקסט */}
        <AppText variant="title" color={colors.primary}>בית</AppText>
        <AppText variant="subtitle">כותרת משנה</AppText>
        <AppText>טקסט רגיל עם מילה באנגלית: apple 🍎</AppText>
        <AppText variant="caption">טקסט קטן ומשני</AppText>

        {/* כרטיס */}
        <Card>
          <AppText variant="subtitle">המילה של היום</AppText>
          <AppText>apple = תפוח</AppText>
        </Card>

        {/* כפתורים */}
        <Button title={`כפתור ראשי (נלחץ ${presses})`} onPress={() => setPresses(presses + 1)} />
        <Button title="כפתור משני" variant="secondary" onPress={() => setPresses(0)} />
        <Button title="כפתור לא פעיל" disabled />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, gap: spacing.md },
});
