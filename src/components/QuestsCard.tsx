import { Pressable, StyleSheet, View } from 'react-native';
import AppText from './AppText';
import Card from './Card';
import ProgressBar from './ProgressBar';
import { QUEST_REWARD, todayQuests } from '../services/progress';
import { playSound } from '../services/sounds';
import { useLearner } from '../state/LearnerContext';
import { colors, radius, spacing } from '../theme/theme';

// משימות היום: 3 משימות קטנות, וכשמסיימים אחת אוספים עליה נקודות.
export default function QuestsCard() {
  const learner = useLearner();
  const quests = todayQuests(learner);
  const doneCount = quests.filter((q) => q.claimed).length;

  return (
    <Card>
      <View style={styles.header}>
        <AppText variant="subtitle">🎯 משימות היום</AppText>
        <AppText variant="caption">
          {doneCount}/{quests.length}
        </AppText>
      </View>
      {quests.map((q) => (
        <View key={q.id} style={styles.row}>
          <AppText style={styles.emoji}>{q.emoji}</AppText>
          <View style={styles.middle}>
            <AppText color={q.claimed ? colors.textMuted : colors.text}>{q.text}</AppText>
            <ProgressBar progress={q.progress / q.goal} />
          </View>
          {q.claimed ? (
            <AppText variant="caption" color={colors.successText}>✓</AppText>
          ) : q.done ? (
            <Pressable
              onPress={() => {
                playSound('finish');
                learner.claimQuest(q.id);
              }}
              accessibilityRole="button"
              style={({ pressed }) => [styles.claim, pressed && styles.pressed]}
            >
              <AppText variant="caption" color={colors.onAccent}>🎁 +{QUEST_REWARD}</AppText>
            </Pressable>
          ) : (
            <AppText variant="caption">
              {q.progress}/{q.goal}
            </AppText>
          )}
        </View>
      ))}
    </Card>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  emoji: { fontSize: 22, lineHeight: 30 },
  middle: { flex: 1, gap: 4 },
  claim: {
    backgroundColor: colors.accent,
    borderRadius: radius.pill,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
  },
  pressed: { opacity: 0.8 },
});
