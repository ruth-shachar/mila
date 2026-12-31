import { Pressable, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AppText from '../components/AppText';
import ResponsiveGrid from '../components/ResponsiveGrid';
import Screen from '../components/Screen';
import { useLearner } from '../state/LearnerContext';
import { colors, radius, spacing } from '../theme/theme';

type Game = { emoji: string; title: string; description: string; best: string; color: string; onPress: () => void };

// מרכז המשחקים: משחקים קצרים עם שיא אישי, מחולקים לפי מה שהם מתרגלים.
export default function GamesScreen() {
  const navigation = useNavigation();
  const learner = useLearner();
  // הטקסט של השיא במשחק (או "עוד אין שיא")
  const bestText = (game: string, suffix = '') =>
    learner.gameBests[game] !== undefined ? `שיא: ${learner.gameBests[game]}${suffix}` : 'עוד אין שיא';

  const sections: { title: string; games: Game[] }[] = [
    {
      title: '🔤 מילים',
      games: [
        { emoji: '⚡', title: 'אתגר 60 שניות', description: 'כמה מילים תתרגמו בדקה אחת?', best: `שיא: ${learner.bestChallenge}`, color: colors.yellowSoft, onPress: () => navigation.navigate('Challenge') },
        { emoji: '🃏', title: 'משחק זיכרון', description: 'הופכים קלפים ומוצאים מילה ותרגום', best: bestText('memory', ' מהלכים'), color: colors.purpleSoft, onPress: () => navigation.navigate('MemoryGame') },
        { emoji: '✅', title: 'נכון או לא?', description: 'מחליטים מהר אם התרגום נכון', best: bestText('truefalse'), color: colors.greenSoft, onPress: () => navigation.navigate('TrueFalseGame') },
        { emoji: '🗂️', title: 'מיון מהיר', description: 'לאיזו קבוצה המילה שייכת?', best: bestText('sort'), color: colors.pinkSoft, onPress: () => navigation.navigate('SortGame') },
        { emoji: '👪', title: 'משפחות מילים', description: 'happy, happiness או happily?', best: bestText('families', '/8'), color: colors.warmSoft, onPress: () => navigation.navigate('FamiliesGame') },
      ],
    },
    {
      title: '✏️ כתיב וכתיבה',
      games: [
        { emoji: '🔤', title: 'מילה מבולגנת', description: 'מסדרים את האותיות לפי הרמז', best: bestText('scramble', '/8'), color: colors.primarySoft, onPress: () => navigation.navigate('ScrambleGame') },
        { emoji: '⌨️', title: 'מירוץ כתיבה', description: 'כמה משפטים תכתבו נכון בשתי דקות?', best: bestText('writerace'), color: colors.blueSoft, onPress: () => navigation.navigate('WriteRaceGame') },
        { emoji: '🍦', title: 'גלידה נמסה', description: 'מנחשים אותיות לפני שהגלידה נמסה', best: bestText('icecream', '/5'), color: colors.pinkSoft, onPress: () => navigation.navigate('IceCreamGame') },
      ],
    },
    {
      title: '🎧 הקשבה',
      games: [
        { emoji: '🐝', title: 'תחרות איות', description: 'שומעים מילה וכותבים אותה', best: bestText('spelling', '/8'), color: colors.blueSoft, onPress: () => navigation.navigate('SpellingGame') },
        { emoji: '🎧', title: 'הכתבה', description: 'שומעים משפט ובונים אותו', best: bestText('dictation', '/6'), color: colors.iceSoft, onPress: () => navigation.navigate('DictationGame') },
        { emoji: '🔢', title: 'מספרים באוזן', description: 'שומעים מספר, מחיר או שעה וכותבים', best: bestText('numbers', '/8'), color: colors.yellowSoft, onPress: () => navigation.navigate('NumbersGame') },
      ],
    },
    {
      title: '📖 משפטים וסיפור',
      games: [
        { emoji: '🧩', title: 'חצאי משפטים', description: 'מחברים כל התחלה לסוף שלה', best: bestText('halves', '/3'), color: colors.greenSoft, onPress: () => navigation.navigate('HalvesGame') },
        { emoji: '🎬', title: 'מי אמר את זה?', description: 'איזו דמות אמרה את המשפט?', best: bestText('whosaid', '/8'), color: colors.warmSoft, onPress: () => navigation.navigate('WhoSaidGame') },
      ],
    },
  ];

  return (
    <Screen>
      <Pressable onPress={() => navigation.goBack()} accessibilityRole="button" accessibilityLabel="סגירה" hitSlop={12}>
        <AppText variant="subtitle" color={colors.textMuted}>✕</AppText>
      </Pressable>
      <AppText variant="title" color={colors.primary}>🎮 משחקים</AppText>
      <AppText>לומדים אנגלית בדרך הכי כיפית. כל משחק נותן נקודות, ויש שיא לשבור!</AppText>

      {sections.map((section) => (
        <View key={section.title} style={styles.section}>
          <AppText variant="subtitle">{section.title}</AppText>
          <ResponsiveGrid>
            {section.games.map((g) => (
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
                  <AppText variant="caption" color={colors.primaryText}>🏆 {g.best}</AppText>
                </View>
              </Pressable>
            ))}
          </ResponsiveGrid>
        </View>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  section: { gap: spacing.sm, marginTop: spacing.sm },
  card: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.md, borderRadius: radius.lg },
  pressed: { opacity: 0.85 },
  emoji: { fontSize: 36, lineHeight: 46 },
  flex: { flex: 1, gap: 2 },
});
