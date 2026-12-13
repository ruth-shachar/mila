import { StyleSheet, Text, View } from 'react-native';
import { colors, fonts } from '../theme/theme';

// מסך הפרופיל. כרגע רק כותרת, כדי לבדוק שהניווט עובד.
export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>פרופיל</Text>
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
