import { Pressable, StyleSheet } from 'react-native';
import AppText from './AppText';
import { colors, radius, spacing } from '../theme/theme';

type Props = {
  title: string;
  onPress?: () => void;
  variant?: 'primary' | 'secondary'; // ראשי = טורקיז מלא, משני = מסגרת בלבד
  disabled?: boolean;
};

// כפתור אחיד לכל האפליקציה.
export default function Button({ title, onPress, variant = 'primary', disabled = false }: Props) {
  const isPrimary = variant === 'primary';

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      // pressed = האם האצבע לוחצת עכשיו. אז מכהים מעט את הכפתור כמשוב.
      style={({ pressed }) => [
        styles.base,
        isPrimary ? styles.primary : styles.secondary,
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      <AppText
        variant="subtitle"
        color={isPrimary ? colors.onPrimary : colors.primary}
        style={styles.label}
      >
        {title}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
  },
  primary: { backgroundColor: colors.primary },
  secondary: { backgroundColor: 'transparent', borderWidth: 2, borderColor: colors.primary },
  pressed: { opacity: 0.8 },
  disabled: { opacity: 0.4 },
  label: { textAlign: 'center' },
});
