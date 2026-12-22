import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AppText from '../components/AppText';
import ResponsiveGrid from '../components/ResponsiveGrid';
import LessonItem from '../components/LessonItem';
import ProgressBar from '../components/ProgressBar';
import Screen from '../components/Screen';
import WeakPointsCard from '../components/WeakPointsCard';
import { grammarFor } from '../content/grammar';
import { levelInfo } from '../content/levels';
import { LEVELS, type Level } from '../content/types';
import { useLearner } from '../state/LearnerContext';
import { colors, radius, spacing } from '../theme/theme';

// קורס הדקדוק: כל הנושאים מ-A1 ועד C1.
// אפשר לקפוץ לכל נושא בכל רמה. ברמה של הלומד/ת, הנושא הבא שלא נלמד מסומן כ"הבא בתור".
export default function GrammarScreen() {
  const learner = useLearner();
  const navigation = useNavigation();
  const [level, setLevel] = useState<Level>(learner.level);

  const topics = grammarFor(level);
  const done = topics.filter((t) => learner.completedLessonIds.includes(t.id)).length;
  // הנושא המומלץ: הראשון שלא נלמד, רק ברמה של הלומד/ת
  const recommended =
    level === learner.level ? topics.find((t) => !learner.completedLessonIds.includes(t.id)) : undefined;

  return (
    <Screen>
      <AppText variant="title" color={colors.primary}>דקדוק</AppText>
      <AppText variant="caption">
        מהבסיס ועד רמה גבוהה. בכל נושא: הסבר קצר וברור, ואז תרגול. אפשר לקפוץ לכל נושא.
      </AppText>

      {/* דפי עזר: פעלים חריגים, זמנים, מילות קישור ועוד */}
      <Pressable
        onPress={() => navigation.navigate('Reference')}
        accessibilityRole="button"
        style={({ pressed }) => [styles.reference, pressed && styles.pressed]}
      >
        <AppText style={styles.referenceEmoji}>📋</AppText>
        <View style={styles.flexOne}>
          <AppText variant="subtitle">דפי עזר</AppText>
          <AppText variant="caption" color={colors.text}>פעלים חריגים, טבלת הזמנים, מילות קישור, מילות יחס וכתיבה נכונה</AppText>
        </View>
        <AppText variant="subtitle" color={colors.primary}>←</AppText>
      </Pressable>

      {/* הנושאים שהכי קשים לי */}
      <WeakPointsCard />

      {/* בחירת רמה */}
      <View style={styles.levels} accessibilityRole="tablist">
        {LEVELS.map((l) => {
          const selected = l === level;
          return (
            <Pressable
              key={l}
              onPress={() => setLevel(l)}
              accessibilityRole="tab"
              accessibilityState={{ selected }}
              style={({ pressed }) => [styles.chip, selected && styles.chipSelected, pressed && styles.pressed]}
            >
              <AppText variant="subtitle" color={selected ? colors.onPrimary : colors.text}>{l}</AppText>
              {l === learner.level && (
                <AppText variant="caption" color={selected ? colors.onPrimary : colors.primary}>הרמה שלי</AppText>
              )}
            </Pressable>
          );
        })}
      </View>

      <View style={styles.levelInfo}>
        <AppText variant="subtitle">
          {level} · {levelInfo[level].name}
        </AppText>
        <ProgressBar progress={topics.length ? done / topics.length : 0} />
        <AppText variant="caption">
          {done} מתוך {topics.length} נושאים נלמדו
        </AppText>
      </View>

      <ResponsiveGrid>
        {topics.map((topic) => (
          <LessonItem
            key={topic.id}
            lesson={topic}
            status={
              learner.completedLessonIds.includes(topic.id)
                ? 'done'
                : topic.id === recommended?.id
                  ? 'current'
                  : 'open'
            }
            onPress={() => navigation.navigate('Lesson', { lessonId: topic.id })}
          />
        ))}
      </ResponsiveGrid>
    </Screen>
  );
}

const styles = StyleSheet.create({
  reference: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.md, borderRadius: radius.lg, backgroundColor: colors.yellowSoft },
  referenceEmoji: { fontSize: 32, lineHeight: 42 },
  flexOne: { flex: 1, gap: 2 },
  levels: { flexDirection: 'row', gap: spacing.xs, flexWrap: 'wrap' },
  chip: {
    flexGrow: 1,
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderColor: colors.border,
  },
  chipSelected: { backgroundColor: colors.primary, borderColor: colors.primary },
  pressed: { opacity: 0.8 },
  levelInfo: { gap: spacing.xs },
  list: { gap: spacing.sm },
});
