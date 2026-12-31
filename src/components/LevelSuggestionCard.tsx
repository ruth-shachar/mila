import { StyleSheet, View } from 'react-native';
import AppText from './AppText';
import Button from './Button';
import { levelInfo } from '../content/levels';
import { levelSuggestion } from '../services/progress';
import { useLearner } from '../state/LearnerContext';
import { colors, radius, spacing } from '../theme/theme';

// הצעה חכמה לשנות רמה, לפי ההצלחה ב-30 התשובות האחרונות. מופיעה רק כשיש סיבה.
export default function LevelSuggestionCard() {
  const learner = useLearner();
  const suggestion = levelSuggestion(learner);
  if (!suggestion) return null;

  const up = suggestion.direction === 'up';
  const percent = Math.round(suggestion.rate * 100);

  return (
    <View style={[styles.card, up ? styles.up : styles.down]}>
      <AppText variant="subtitle">
        {up ? '🚀 נראה שקל לכם!' : '🤗 נראה שקצת קשה כרגע'}
      </AppText>
      <AppText color={colors.text}>
        {up
          ? `עניתם נכון על ${percent}% מהתרגילים האחרונים. אולי הגיע הזמן לרמה ${suggestion.level} (${levelInfo[suggestion.level].name})?`
          : `עניתם נכון על ${percent}% מהתרגילים האחרונים. אין בזה שום בושה: ברמה ${suggestion.level} (${levelInfo[suggestion.level].name}) הלמידה תהיה נעימה ויעילה יותר.`}
      </AppText>
      <View style={styles.buttons}>
        <View style={styles.flex}>
          <Button title={up ? `לעלות ל-${suggestion.level}` : `לעבור ל-${suggestion.level}`} onPress={() => learner.setLevel(suggestion.level)} />
        </View>
        <View style={styles.flex}>
          <Button title="לא עכשיו" variant="secondary" onPress={learner.snoozeLevelSuggestion} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { gap: spacing.sm, padding: spacing.lg, borderRadius: radius.lg, borderWidth: 2 },
  up: { backgroundColor: colors.yellowSoft, borderColor: colors.gold },
  down: { backgroundColor: colors.primarySoft, borderColor: colors.primary },
  buttons: { flexDirection: 'row', gap: spacing.sm },
  flex: { flex: 1 },
});
