import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AppText from '../components/AppText';
import ResponsiveGrid from '../components/ResponsiveGrid';
import Screen from '../components/Screen';
import { storyList } from '../content/stories';
import { LEVELS, type Level } from '../content/types';
import { useLearner } from '../state/LearnerContext';
import { colors, englishText, radius, spacing } from '../theme/theme';

// ספריית הסיפורים: סיפורים קצרים לפי רמה, עם השמעה, תרגום בלחיצה ושאלות.
export default function StoriesScreen() {
  const navigation = useNavigation();
  const learner = useLearner();
  // מתחילים ברמה של הלומד/ת, אם יש בה סיפורים
  const [level, setLevel] = useState<Level>(
    storyList.some((s) => s.level === learner.level) ? learner.level : 'A1',
  );
  const stories = storyList.filter((s) => s.level === level);

  return (
    <Screen>
      <Pressable onPress={() => navigation.goBack()} accessibilityRole="button" accessibilityLabel="סגירה" hitSlop={12}>
        <AppText variant="subtitle" color={colors.textMuted}>✕</AppText>
      </Pressable>
      <AppText variant="title" color={colors.primary}>📖 ספריית סיפורים</AppText>
      <AppText>קוראים סיפור קצר, מקשיבים, ולוחצים על כל מילה שלא מכירים. בסוף יש כמה שאלות.</AppText>

      <View style={styles.levels} accessibilityRole="tablist">
        {LEVELS.filter((l) => storyList.some((s) => s.level === l)).map((l) => (
          <Pressable
            key={l}
            onPress={() => setLevel(l)}
            accessibilityRole="tab"
            accessibilityState={{ selected: l === level }}
            style={[styles.chip, l === level && styles.chipOn]}
          >
            <AppText variant="subtitle" color={l === level ? colors.onPrimary : colors.text}>{l}</AppText>
          </Pressable>
        ))}
      </View>

      <ResponsiveGrid>
        {stories.map((s) => {
          const read = learner.completedLessonIds.includes(s.id);
          return (
            <Pressable
              key={s.id}
              onPress={() => navigation.navigate('Lesson', { lessonId: s.id })}
              accessibilityRole="button"
              style={({ pressed }) => [styles.book, pressed && styles.pressed]}
            >
              <View style={styles.cover}>
                <AppText style={styles.coverEmoji}>{s.emoji}</AppText>
              </View>
              <View style={styles.flex}>
                <AppText variant="subtitle" style={englishText}>{s.title}</AppText>
                <AppText variant="caption">{s.heTitle}</AppText>
              </View>
              <AppText variant="caption" color={read ? colors.success : colors.primary}>{read ? '✓ נקרא' : 'לקריאה ←'}</AppText>
            </Pressable>
          );
        })}
      </ResponsiveGrid>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, gap: 2 },
  levels: { flexDirection: 'row', gap: spacing.xs },
  chip: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 2,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  chipOn: { backgroundColor: colors.primary, borderColor: colors.primary },
  list: { gap: spacing.sm },
  book: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
  },
  pressed: { opacity: 0.85 },
  cover: {
    width: 56,
    height: 70,
    borderRadius: radius.sm,
    backgroundColor: colors.yellowSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  coverEmoji: { fontSize: 30, lineHeight: 40 },
});
