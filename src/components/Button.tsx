import { Platform, Pressable, StyleSheet, View } from 'react-native';
import AppText from './AppText';
import { colors, radius, spacing } from '../theme/theme';

type Props = {
  title: string;
  onPress?: () => void;
  variant?: 'primary' | 'secondary'; // ראשי = טורקיז מלא, משני = לבן עם מסגרת
  disabled?: boolean;
};

// עובי הכפתור: "שפה" כהה בתחתית שנותנת לו מראה של כפתור אמיתי
const DEPTH = 4;

// כפתור "מוחשי": יש לו עובי, וכשלוחצים הוא שוקע למטה (כמו כפתור אמיתי).
export default function Button({ title, onPress, variant = 'primary', disabled = false }: Props) {
  const isPrimary = variant === 'primary';

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      style={[styles.wrap, disabled && styles.disabled]}
    >
      {({ pressed }) => (
        // השכבה התחתונה (הצבע הכהה) + הכפתור עצמו שזז למטה כשלוחצים
        // מושבת: אפור ושטוח (בלי עובי ובלי שקיעה בלחיצה), כדי שלא ייראה כמו כפתור פעיל
        <View style={[styles.edge, { backgroundColor: disabled ? 'transparent' : isPrimary ? colors.primaryDark : colors.border }]}>
          <View
            style={[
              styles.face,
              isPrimary ? styles.primary : styles.secondary,
              disabled && styles.faceDisabled,
              { transform: [{ translateY: disabled ? 0 : pressed ? 0 : -DEPTH }] },
            ]}
          >
            <AppText
              variant="subtitle"
              color={disabled ? colors.textMuted : isPrimary ? colors.onPrimary : colors.primary}
              style={styles.label}
            >
              {title}
            </AppText>
          </View>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: { paddingTop: DEPTH },
  edge: { borderRadius: radius.md },
  face: {
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
  },
  primary: { backgroundColor: colors.primary },
  secondary: { backgroundColor: colors.surface, borderWidth: 2, borderColor: colors.border },
  // שקיפות, ובדפדפן סמן "אסור" במקום יד
  disabled: { opacity: 0.4, ...(Platform.OS === 'web' ? ({ cursor: 'not-allowed' } as object) : null) },
  faceDisabled: { backgroundColor: colors.border, borderColor: colors.border },
  label: { textAlign: 'center' },
});
