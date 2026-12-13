import { StyleSheet, Text, View } from 'react-native';
import { colors, fonts } from '../theme/theme';

// מסך הבית. כרגע רק כותרת, כדי לבדוק שהניווט עובד.
export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>בית</Text>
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
