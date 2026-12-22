import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AppText from '../components/AppText';
import Button from '../components/Button';
import Confetti from '../components/Confetti';
import Screen from '../components/Screen';
import { gameWords } from '../services/practice';
import { playSound } from '../services/sounds';
import { speakEnglish } from '../services/speech';
import { useLearner } from '../state/LearnerContext';
import { colors, radius, spacing } from '../theme/theme';

const PAIRS = 6;

type Card = { key: string; pair: number; text: string; english: boolean; emoji?: string };

// כמה שניות עברו מאז (לזמן הלמידה)
const secondsSince = (start: number) => Math.round((Date.now() - start) / 1000);

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// בונים 12 קלפים: 6 מילים באנגלית ו-6 תרגומים, מעורבבים
function newDeck(level: Parameters<typeof gameWords>[0]): Card[] {
  const words = gameWords(level, PAIRS, 'memory');
  return shuffle(
    words.flatMap((w, i) => [
      { key: `en-${i}`, pair: i, text: w.en, english: true, emoji: w.emoji },
      { key: `he-${i}`, pair: i, text: w.he, english: false },
    ]),
  );
}

// משחק זיכרון: הופכים שני קלפים. אם זו מילה והתרגום שלה, הם נשארים פתוחים.
// המטרה: למצוא את כל הזוגות בכמה שפחות מהלכים.
export default function MemoryGameScreen() {
  const navigation = useNavigation();
  const learner = useLearner();
  const [deck, setDeck] = useState<Card[]>(() => newDeck(learner.level));
  const [open, setOpen] = useState<string[]>([]); // קלפים פתוחים כרגע (עד 2)
  const [matched, setMatched] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [startedAt, setStartedAt] = useState(() => Date.now());
  const [bestBefore, setBestBefore] = useState(learner.gameBests.memory);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const done = matched.length === PAIRS;
  // שני קלפים פתוחים שהם לא זוג (מסמנים אותם כטעות עד שהם נסגרים)
  const openCards = open.map((k) => deck.find((c) => c.key === k));
  const wrongPair = openCards.length === 2 && openCards[0]?.pair !== openCards[1]?.pair;

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  function flip(card: Card) {
    if (open.length === 2 || open.includes(card.key) || matched.includes(card.pair)) return;
    if (card.english) speakEnglish(card.text);
    const nowOpen = [...open, card.key];
    setOpen(nowOpen);
    if (nowOpen.length < 2) return;

    const moveCount = moves + 1;
    setMoves(moveCount);
    const [a, b] = nowOpen.map((k) => deck.find((c) => c.key === k) as Card);
    if (a.pair === b.pair) {
      playSound('correct');
      const nextMatched = [...matched, a.pair];
      setMatched(nextMatched);
      setOpen([]);
      if (nextMatched.length === PAIRS) {
        playSound('finish');
        learner.gameFinished('memory', moveCount, true, 25, secondsSince(startedAt));
      }
    } else {
      // לא זוג: צובעים באלמוג, נותנים רגע לראות, ואז הופכים בחזרה
      playSound('wrong');
      timer.current = setTimeout(() => setOpen([]), 1000);
    }
  }

  function restart() {
    setDeck(newDeck(learner.level));
    setOpen([]);
    setMatched([]);
    setMoves(0);
    setStartedAt(Date.now());
    setBestBefore(learner.gameBests.memory);
  }

  return (
    <Screen>
      <View style={styles.top}>
        <Pressable onPress={() => navigation.goBack()} accessibilityRole="button" accessibilityLabel="סגירה" hitSlop={12}>
          <AppText variant="subtitle" color={colors.textMuted}>✕</AppText>
        </Pressable>
        <AppText variant="subtitle">🃏 משחק זיכרון</AppText>
        <AppText variant="subtitle">מהלכים: {moves}</AppText>
      </View>
      <AppText variant="caption">מצאו כל מילה באנגלית והתרגום שלה. {matched.length}/{PAIRS} זוגות</AppText>

      <View style={styles.grid}>
        {deck.map((card) => {
          const isOpen = open.includes(card.key);
          const isMatched = matched.includes(card.pair);
          const visible = isOpen || isMatched;
          return (
            <Pressable
              key={card.key}
              onPress={() => flip(card)}
              disabled={visible || done}
              accessibilityRole="button"
              accessibilityLabel={visible ? card.text : 'קלף סגור'}
              style={[
                styles.card,
                visible && styles.cardOpen,
                isOpen && wrongPair && styles.cardWrong,
                isMatched && styles.cardMatched,
              ]}
            >
              {visible ? (
                <>
                  {card.emoji && <AppText style={styles.cardEmoji}>{card.emoji}</AppText>}
                  <AppText variant="caption" color={colors.text} style={styles.center} numberOfLines={3}>
                    {isMatched ? '✓ ' : ''}
                    {card.text}
                  </AppText>
                </>
              ) : (
                <AppText style={styles.back}>❓</AppText>
              )}
            </Pressable>
          );
        })}
      </View>

      {done && (
        <View style={styles.result}>
          <AppText variant="title" color={colors.primary} style={styles.center}>
            {bestBefore === undefined || moves < bestBefore ? '🏆 שיא חדש!' : '🎉 כל הכבוד!'}
          </AppText>
          <AppText style={styles.center}>מצאת את כל הזוגות ב-{moves} מהלכים · ⭐ +25</AppText>
          <Button title="עוד משחק" onPress={restart} />
          <Confetti />
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  center: { textAlign: 'center' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs, justifyContent: 'center', maxWidth: 460, alignSelf: 'center', width: '100%' },
  // 4 קלפים בשורה, 3 שורות: הכול נכנס במסך בלי לגלול
  card: {
    width: '23%',
    aspectRatio: 0.85,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    padding: spacing.xs,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
  },
  cardOpen: { backgroundColor: colors.surface, borderWidth: 2, borderColor: colors.primary },
  cardWrong: { backgroundColor: colors.accentSoft, borderColor: colors.accent },
  cardMatched: { backgroundColor: colors.successSoft, borderColor: colors.success, opacity: 0.55 },
  cardEmoji: { fontSize: 22, lineHeight: 30 },
  back: { fontSize: 22, lineHeight: 30 },
  result: { gap: spacing.sm },
});
