import { Pressable, StyleSheet, View } from 'react-native';
import AppText from './AppText';
import { Lesson } from '../data/sampleUnit';
import { colors, radius, spacing } from '../theme/theme';

// האייקון שמופיע ליד השיעור לפי המצב שלו
const statusIcon = { done: '✅', current: '▶️', locked: '🔒' };

type Props = {
  lesson: Lesson;
  onPress?: () => void;
};

// שורה אחת ברשימת השיעורים.
export default function LessonItem({ lesson, onPress }: Props) {
  const isCurrent = lesson.status === 'current';
  const isLocked = lesson.status === 'locked';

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
      <AppText style={styles.icon}>{statusIcon[lesson.status]}</AppText>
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
