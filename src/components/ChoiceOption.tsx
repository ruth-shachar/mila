import { Pressable, StyleSheet } from 'react-native';
import AppText from './AppText';
import { colors, radius, spacing } from '../theme/theme';

// המצבים של תשובה אחת:
// idle = רגילה, selected = נבחרה (לפני בדיקה),
// correct = נכונה (ירוק), wrong = נבחרה ושגויה (אלמוג), faded = לא רלוונטית אחרי הבדיקה
export type ChoiceState = 'idle' | 'selected' | 'correct' | 'wrong' | 'faded';

type Props = {
  label: string;
  state: ChoiceState;
  onPress?: () => void;
  disabled?: boolean;
};

// כפתור של תשובה אחת בתרגיל בחירה.
export default function ChoiceOption({ label, state, onPress, disabled }: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ selected: state === 'selected', disabled }}
      style={({ pressed }) => [styles.base, styles[state], pressed && styles.pressed]}
    >
      <AppText variant="subtitle" style={styles.label}>
        {state === 'correct' ? '✅ ' : state === 'wrong' ? '❌ ' : ''}
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderWidth: 2,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.surface,
  },
  idle: { borderColor: '#E5E7EB' },
  selected: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
  correct: { borderColor: colors.success, backgroundColor: colors.successSoft },
  wrong: { borderColor: colors.accent, backgroundColor: colors.accentSoft },
  faded: { borderColor: '#E5E7EB', opacity: 0.5 },
  pressed: { opacity: 0.8 },
  label: { textAlign: 'center' },
});
