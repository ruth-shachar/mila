import { Pressable, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AppText from '../components/AppText';
import Screen from '../components/Screen';
import { useLearner } from '../state/LearnerContext';
import { colors, radius, spacing } from '../theme/theme';

// מרכז המשחקים: משחקי מילים קצרים עם שיא אישי.
export default function GamesScreen() {
  const navigation = useNavigation();
  const learner = useLearner();
  const memoryBest = learner.gameBests.memory;
  const scrambleBest = learner.gameBests.scramble;

  const games = [
    {
      emoji: '⚡', title: 'אתגר 60 שניות', description: 'כמה מילים תתרגם/י בדקה אחת?',
      best: `שיא: ${learner.bestChallenge}`, color: colors.yellowSoft, onPress: () => navigation.navigate('Challenge'),
    },
    {
      emoji: '🃏', title: 'משחק זיכרון', description: 'הופכים קלפים ומוצאים כל מילה והתרגום שלה',
      best: memoryBest !== undefined ? `שיא: ${memoryBest} מהלכים` : 'עוד אין שיא', color: colors.purpleSoft, onPress: () => navigation.navigate('MemoryGame'),
    },
    {
      emoji: '🔤', title: 'מילה מבולגנת', description: 'מסדרים את האותיות לפי הרמז',
      best: scrambleBest !== undefined ? `שיא: ${scrambleBest}/8` : 'עוד אין שיא', color: colors.primarySoft, onPress: () => navigation.navigate('ScrambleGame'),
    },
  ];

  return (
    <Screen>
      <Pressable onPress={() => navigation.goBack()} accessibilityRole="button" accessibilityLabel="סגירה" hitSlop={12}>
        <AppText variant="subtitle" color={colors.textMuted}>✕</AppText>
      </Pressable>
      <AppText variant="title" color={colors.primary}>🎮 משחקים</AppText>
      <AppText>לומדים מילים בדרך הכי כיפית. כל משחק נותן נקודות, ויש שיא לשבור!</AppText>
      <View style={styles.list}>
        {games.map((g) => (
          <Pressable
            key={g.title}
            onPress={g.onPress}
            accessibilityRole="button"
            style={({ pressed }) => [styles.card, { backgroundColor: g.color }, pressed && styles.pressed]}
          >
            <AppText style={styles.emoji}>{g.emoji}</AppText>
            <View style={styles.flex}>
              <AppText variant="subtitle">{g.title}</AppText>
              <AppText variant="caption" color={colors.text}>{g.description}</AppText>
              <AppText variant="caption" color={colors.primary}>🏆 {g.best}</AppText>
            </View>
            <AppText variant="subtitle" color={colors.primary}>←</AppText>
          </Pressable>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: { gap: spacing.md },
  card: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.lg, borderRadius: radius.lg },
  pressed: { opacity: 0.85 },
  emoji: { fontSize: 40, lineHeight: 52 },
  flex: { flex: 1, gap: 2 },
});
