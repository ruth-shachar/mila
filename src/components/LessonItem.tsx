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
};

// שורה אחת ברשימת השיעורים.
export default function LessonItem({ lesson, status, onPress }: Props) {
  const isCurrent = status === 'current';
  const isLocked = status === 'locked';

  return (
    <Pressable
      onPress={onPress}
      disabled={isLocked} // שיעור נעול אי אפשר ללחוץ
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.row,
        isCurrent && styles.current,
        isLocked && styles.locked,
        pressed && styles.pressed,
      ]}
    >
      <AppText style={styles.icon}>{statusIcon[status]}</AppText>
      <View style={styles.texts}>
        <AppText variant="subtitle" color={isCurrent ? colors.primary : colors.text}>
          {lesson.title}
        </AppText>
        <AppText variant="caption">{lesson.subtitle}</AppText>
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
  locked: { opacity: 0.5 },
  pressed: { opacity: 0.8 },
  icon: { fontSize: 22, lineHeight: 30 }, // מרווח כדי שהאימוג'י לא ייחתך בטלפון
  texts: { flex: 1, gap: 2 },
});
