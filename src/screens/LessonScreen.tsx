import { StyleSheet, Text, View } from 'react-native';
import { colors, fonts } from '../theme/theme';

// מסך השיעור. כרגע רק כותרת, כדי לבדוק שהניווט עובד.
export default function LessonScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>שיעור</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontFamily: fonts.bold, fontSize: 28, color: colors.primary },
});
