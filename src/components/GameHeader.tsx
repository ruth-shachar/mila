import { Pressable, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AppText from './AppText';
import { colors } from '../theme/theme';

// שורת כותרת אחידה למשחקים: סגירה, שם המשחק, ומידע בצד (ניקוד, זמן...)
export default function GameHeader({ title, info }: { title: string; info?: string }) {
  const navigation = useNavigation();
  return (
    <View style={styles.row}>
      <Pressable onPress={() => navigation.goBack()} accessibilityRole="button" accessibilityLabel="סגירה" hitSlop={12}>
        <AppText variant="subtitle" color={colors.textMuted}>✕</AppText>
      </Pressable>
      <AppText variant="subtitle">{title}</AppText>
      <AppText variant="subtitle">{info ?? ''}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
});
