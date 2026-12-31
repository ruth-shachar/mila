import { Pressable, StyleSheet, View } from 'react-native';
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

// הצבעים של כל מצב: רקע, מסגרת, וה"שפה" התחתונה שנותנת עובי
const LOOK: Record<ChoiceState, { bg: string; border: string; edge: string }> = {
  idle: { bg: colors.surface, border: colors.border, edge: colors.border },
  selected: { bg: colors.primarySoft, border: colors.primary, edge: colors.primary },
  correct: { bg: colors.successSoft, border: colors.success, edge: colors.successDark },
  wrong: { bg: colors.accentSoft, border: colors.accent, edge: colors.accentDark },
  faded: { bg: colors.surface, border: colors.border, edge: colors.border },
};

// כפתור של תשובה אחת: אריח "מוחשי" עם עובי, שקוע קצת כשהוא נבחר.
export default function ChoiceOption({ label, state, onPress, disabled }: Props) {
  const look = LOOK[state];
  const sunk = state === 'selected';

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ selected: state === 'selected', disabled }}
      style={[styles.wrap, state === 'faded' && styles.faded]}
    >
      {({ pressed }) => (
        <View
          style={[
            styles.tile,
            { backgroundColor: look.bg, borderColor: look.border, borderBottomColor: look.edge },
            (pressed || sunk) && styles.sunk,
          ]}
        >
          <AppText variant="subtitle" style={styles.label}>
            {state === 'correct' ? '✅ ' : state === 'wrong' ? '❌ ' : ''}
            {label}
          </AppText>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: { paddingTop: 2 },
  tile: {
    borderWidth: 2,
    borderBottomWidth: 5,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  // לחוץ: השפה התחתונה נעלמת והאריח יורד קצת
  sunk: { borderBottomWidth: 2, transform: [{ translateY: 3 }] },
  faded: { opacity: 0.7 }, // עדיין קריא (ניגודיות AA), רק פחות בולט
  label: { textAlign: 'center' },
});
