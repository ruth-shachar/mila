import { Pressable, StyleSheet, View } from 'react-native';
import AppText from './AppText';
import type { LessonContent } from '../content/types';
import type { LessonStatus } from '../services/progress';
import { colors, radius, spacing } from '../theme/theme';

// האייקון שמופיע ליד השיעור לפי המצב שלו
const statusIcon = { done: '✅', current: '▶️', open: '📖', locked: '🔒' };

type Props = {
  lesson: LessonContent;
  status: LessonStatus;
  onPress?: () => void;
  lockedReason?: string; // נעול: מה פותח אותו (מוצג במקום רק מנעול)
};

// שורה אחת ברשימת השיעורים.
export default function LessonItem({ lesson, status, onPress, lockedReason }: Props) {
  const isCurrent = status === 'current';
  const isLocked = status === 'locked';

  return (
    <Pressable
      onPress={onPress}
      disabled={isLocked} // שיעור נעול אי אפשר ללחוץ
      accessibilityRole="button"
      style={(state) => [
        (state as { hovered?: boolean }).hovered && !isLocked && styles.hover,
        styles.row,
        isCurrent && styles.current,
        isLocked && styles.locked,
        state.pressed && styles.pressed,
      ]}
    >
      <AppText style={styles.icon}>{statusIcon[status]}</AppText>
      <View style={styles.texts}>
        <AppText variant="subtitle" color={isCurrent ? colors.primary : colors.text}>
          {lesson.title}
        </AppText>
        <AppText variant="caption">{lesson.subtitle}</AppText>
        {isLocked && lockedReason && <AppText variant="caption" color={colors.text}>🔒 {lockedReason}</AppText>}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  // השיעור הנוכחי: רקע טורקיז רך ומסגרת טורקיז
  current: { backgroundColor: colors.primarySoft, borderColor: colors.primary },
  // נעול: רקע קרם ומסגרת מקווקוות במקום שקיפות (הטקסט נשאר קריא)
  locked: { backgroundColor: colors.background, borderColor: colors.border, borderStyle: 'dashed' },
  pressed: { opacity: 0.8 },
  // מעבר עכבר (במחשב)
  hover: { borderColor: colors.primarySoft, transform: [{ translateY: -2 }], boxShadow: '0 8px 18px rgba(15, 23, 42, 0.08)' },
  icon: { fontSize: 22, lineHeight: 30 }, // מרווח כדי שהאימוג'י לא ייחתך בטלפון
  texts: { flex: 1, gap: 2 },
});
