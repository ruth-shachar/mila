import { Pressable, StyleSheet, View } from 'react-native';
import AppText from './AppText';
import { colors, radius, spacing } from '../theme/theme';

type Props = {
  emoji: string;
  label: string;
  hint?: string; // שורת הסבר קטנה (לא חובה)
  selected?: boolean;
  onPress: () => void;
};

// כרטיס בחירה גדול: אימוג'י, טקסט, והסבר קטן. משמש בשאלון הפתיחה ובמסך ההעדפות.
export default function OptionCard({ emoji, label, hint, selected = false, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="radio"
      // aria-checked: כך הדפדפן וקורא המסך יודעים מה נבחר (accessibilityState לא מגיע לדף ב-web)
      aria-checked={selected}
      style={(state) => [
        styles.card,
        (state as { hovered?: boolean }).hovered && styles.hover,
        selected && styles.selected,
        state.pressed && styles.pressed,
      ]}
    >
      {/* lineHeight גדול מהגופן כדי שהאימוג'י לא ייחתך */}
      <AppText style={styles.emoji}>{emoji}</AppText>
      <View style={styles.texts}>
        <AppText variant="subtitle" color={selected ? colors.primary : colors.text}>{label}</AppText>
        {hint && <AppText variant="caption">{hint}</AppText>}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderColor: colors.border,
  },
  selected: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
  pressed: { opacity: 0.8 },
  hover: { borderColor: colors.primary },
  emoji: { fontSize: 28, lineHeight: 36 },
  texts: { flex: 1, gap: 2 },
});
