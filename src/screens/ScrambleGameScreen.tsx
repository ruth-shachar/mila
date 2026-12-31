import { useState } from 'react';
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
import { colors, ltrRow, radius, spacing } from '../theme/theme';

// כמה שניות עברו מאז (לזמן הלמידה)
const secondsSince = (start: number) => Math.round((Date.now() - start) / 1000);

const ROUNDS = 8;

// מערבבים את האותיות, ומוודאים שהן לא יוצאות בסדר הנכון
function scramble(word: string): string[] {
  const letters = word.toLowerCase().split('');
  for (let tries = 0; tries < 20; tries++) {
    for (let i = letters.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [letters[i], letters[j]] = [letters[j], letters[i]];
    }
    if (letters.join('') !== word.toLowerCase()) break;
  }
  return letters;
}

type Round = { en: string; he: string; emoji?: string; letters: string[] };

function newRounds(level: Parameters<typeof gameWords>[0]): Round[] {
  return gameWords(level, ROUNDS, 'scramble').map((w) => ({ ...w, letters: scramble(w.en) }));
}

// מילה מבולגנת: רואים רמז בעברית (ותמונה), ולוחצים על האותיות לפי הסדר הנכון.
export default function ScrambleGameScreen() {
  const navigation = useNavigation();
  const learner = useLearner();
  const [rounds, setRounds] = useState<Round[]>(() => newRounds(learner.level));
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number[]>([]); // אילו אותיות נלחצו (לפי מיקום)
  const [result, setResult] = useState<'right' | 'wrong' | null>(null);
  const [score, setScore] = useState(0);
  const [startedAt, setStartedAt] = useState(() => Date.now());
  const [bestBefore, setBestBefore] = useState(learner.gameBests.scramble);

  const round = rounds[index];
  const finished = index >= rounds.length;
  const guess = round ? picked.map((i) => round.letters[i]).join('') : '';

  function pick(i: number) {
    if (result || picked.includes(i) || !round) return;
    const next = [...picked, i];
    setPicked(next);
    // כשכל האותיות נבחרו: בודקים
    if (next.length === round.letters.length) {
      const word = next.map((k) => round.letters[k]).join('');
      const right = word === round.en.toLowerCase();
      setResult(right ? 'right' : 'wrong');
      playSound(right ? 'correct' : 'wrong');
      speakEnglish(round.en);
      if (right) setScore(score + 1);
    }
  }

  function nextRound() {
    const nextIndex = index + 1;
    setIndex(nextIndex);
    setPicked([]);
    setResult(null);
    if (nextIndex >= rounds.length) {
      playSound('finish');
      learner.gameFinished('scramble', score, false, score * 4, secondsSince(startedAt));
    }
  }

  function restart() {
    setRounds(newRounds(learner.level));
    setIndex(0);
    setPicked([]);
    setResult(null);
    setScore(0);
    setStartedAt(Date.now());
    setBestBefore(learner.gameBests.scramble);
  }

  const close = (
    <Pressable onPress={() => navigation.goBack()} accessibilityRole="button" accessibilityLabel="סגירה" hitSlop={12}>
      <AppText variant="subtitle" color={colors.textMuted}>✕</AppText>
    </Pressable>
  );

  if (finished) {
    return (
      <Screen contentStyle={styles.centered}>
        {close}
        <AppText style={styles.big}>{bestBefore === undefined || score > bestBefore ? '🏆' : '🔤'}</AppText>
        <AppText variant="title" color={colors.primary} style={styles.center}>
          {bestBefore === undefined || score > bestBefore ? 'שיא חדש!' : 'סיימתם!'}
        </AppText>
        <AppText style={styles.center}>
          {score} מתוך {ROUNDS} מילים · ⭐ +{score * 4}
        </AppText>
        <Button title="עוד משחק" onPress={restart} />
        {score > 0 && <Confetti />}
      </Screen>
    );
  }

  return (
    <Screen>
      <View style={styles.top}>
        {close}
        <AppText variant="subtitle">🔤 מילה מבולגנת</AppText>
        <AppText variant="subtitle">
          {index + 1}/{ROUNDS} · ⭐ {score}
        </AppText>
      </View>

      {/* הרמז */}
      <View style={styles.hint}>
        {round.emoji && <AppText style={styles.hintEmoji}>{round.emoji}</AppText>}
        <AppText variant="title" style={styles.center}>{round.he}</AppText>
        <AppText variant="caption">סדרו את האותיות למילה באנגלית</AppText>
      </View>

      {/* מה שנבנה עד עכשיו */}
      <View style={styles.slots}>
        {round.letters.map((_, i) => (
          <View
            key={i}
            style={[styles.slot, result === 'right' && styles.slotRight, result === 'wrong' && styles.slotWrong]}
          >
            <AppText variant="title">{guess[i] ?? ''}</AppText>
          </View>
        ))}
      </View>

      {result === 'wrong' && (
        <AppText style={styles.center}>
          כמעט! המילה היא <AppText variant="subtitle">{round.en}</AppText>
        </AppText>
      )}
      {result === 'right' && <AppText variant="subtitle" color={colors.successText} style={styles.center}>מצוין! ✓</AppText>}

      {/* האותיות לבחירה */}
      {!result && (
        <View style={styles.letters}>
          {round.letters.map((letter, i) => (
            <Pressable
              key={i}
              onPress={() => pick(i)}
              disabled={picked.includes(i)}
              accessibilityRole="button"
              accessibilityLabel={`האות ${letter}`}
              style={[styles.letter, picked.includes(i) && styles.letterUsed]}
            >
              <AppText variant="title" color={colors.onPrimary}>{letter}</AppText>
            </Pressable>
          ))}
        </View>
      )}

      {result ? (
        <Button title={index + 1 === ROUNDS ? 'לתוצאה' : 'המילה הבאה'} onPress={nextRound} />
      ) : (
        <View style={styles.actions}>
          <View style={styles.flex}>
            <Button title="מחיקת אות" variant="secondary" disabled={picked.length === 0} onPress={() => setPicked(picked.slice(0, -1))} />
          </View>
          <View style={styles.flex}>
            <Button title="דילוג" variant="secondary" onPress={() => { setResult('wrong'); playSound('wrong'); speakEnglish(round.en); }} />
          </View>
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  centered: { justifyContent: 'center', gap: spacing.md },
  center: { textAlign: 'center' },
  big: { fontSize: 64, lineHeight: 80, textAlign: 'center' },
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  flex: { flex: 1 },
  hint: { alignItems: 'center', gap: 4, padding: spacing.lg, borderRadius: radius.lg, backgroundColor: colors.primarySoft },
  hintEmoji: { fontSize: 48, lineHeight: 60 },
  // המשבצות והאותיות משמאל לימין, כמו באנגלית
  slots: { flexDirection: ltrRow, justifyContent: 'center', gap: 6, flexWrap: 'wrap' },
  slot: {
    width: 40,
    height: 48,
    borderRadius: radius.sm,
    borderBottomWidth: 3,
    borderColor: colors.primary,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  slotRight: { backgroundColor: colors.successSoft, borderColor: colors.success },
  slotWrong: { backgroundColor: colors.accentSoft, borderColor: colors.accent },
  letters: { flexDirection: ltrRow, justifyContent: 'center', gap: spacing.sm, flexWrap: 'wrap' },
  letter: {
    width: 48,
    height: 52,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  letterUsed: { opacity: 0.25 },
  actions: { flexDirection: 'row', gap: spacing.sm },
});
