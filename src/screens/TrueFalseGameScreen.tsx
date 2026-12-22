import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AppText from '../components/AppText';
import Button from '../components/Button';
import GameHeader from '../components/GameHeader';
import GameOver from '../components/GameOver';
import ProgressBar from '../components/ProgressBar';
import Screen from '../components/Screen';
import { gameWords } from '../services/practice';
import { playSound } from '../services/sounds';
import { useLearner } from '../state/LearnerContext';
import { colors, englishText, radius, spacing } from '../theme/theme';

const SECONDS = 45;

type Card = { en: string; he: string; emoji?: string; correct: boolean };

// קלף: חצי מהפעמים התרגום הנכון, וחצי תרגום של מילה אחרת
function newCards(level: Parameters<typeof gameWords>[0]): Card[] {
  const words = gameWords(level, 40, 'memory');
  return words.map((w, i) => {
    const correct = Math.random() < 0.5 || words.length < 2;
    const other = words[(i + 1 + Math.floor(Math.random() * (words.length - 1))) % words.length];
    return { en: w.en, emoji: w.emoji, he: correct ? w.he : other.he, correct };
  });
}

// נכון או לא? מילה באנגלית ותרגום. מחליטים מהר אם התרגום נכון.
export default function TrueFalseGameScreen() {
  const navigation = useNavigation();
  const learner = useLearner();
  const [stage, setStage] = useState<'ready' | 'playing' | 'done'>('ready');
  const [cards, setCards] = useState<Card[]>(() => newCards(learner.level));
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(SECONDS);
  const [flash, setFlash] = useState<'right' | 'wrong' | null>(null);
  const [bestBefore, setBestBefore] = useState(learner.gameBests.truefalse);
  const scoreRef = useRef(0);

  // הטיימר: כשהזמן נגמר שומרים את התוצאה
  useEffect(() => {
    if (stage !== 'playing') return;
    const endAt = Date.now() + SECONDS * 1000;
    const id = setInterval(() => {
      const left = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
      setTimeLeft(left);
      if (left === 0) {
        clearInterval(id);
        learner.gameFinished('truefalse', scoreRef.current, false, scoreRef.current * 2, SECONDS);
        playSound('finish');
        setStage('done');
      }
    }, 200);
    return () => clearInterval(id);
    // learner מתעדכן בכל רינדור, אבל הטיימר צריך לרוץ פעם אחת לכל משחק
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage]);

  function start() {
    setCards(newCards(learner.level));
    setIndex(0);
    setScore(0);
    scoreRef.current = 0;
    setTimeLeft(SECONDS);
    setBestBefore(learner.gameBests.truefalse);
    setStage('playing');
  }

  function answer(saysCorrect: boolean) {
    const card = cards[index % cards.length];
    const right = saysCorrect === card.correct;
    playSound(right ? 'correct' : 'wrong');
    if (right) {
      scoreRef.current += 1;
      setScore(scoreRef.current);
    }
    setFlash(right ? 'right' : 'wrong');
    setTimeout(() => setFlash(null), 250);
    setIndex(index + 1);
  }

  if (stage === 'done') {
    const best = bestBefore ?? 0;
    return (
      <GameOver
        newRecord={score > best}
        emoji="✅"
        title="הזמן נגמר!"
        scoreText={`${score} תשובות נכונות`}
        xp={score * 2}
        best={String(best)}
        onAgain={start}
        onClose={() => navigation.goBack()}
      />
    );
  }

  if (stage === 'ready') {
    return (
      <Screen contentStyle={styles.center}>
        <GameHeader title="✅❌ נכון או לא?" />
        <AppText style={styles.big}>✅❌</AppText>
        <AppText style={styles.text}>
          תופיע מילה באנגלית ותרגום. האם התרגום נכון? יש {SECONDS} שניות. כמה תספיק/י?
        </AppText>
        <AppText variant="subtitle" style={styles.text}>🏆 השיא שלך: {learner.gameBests.truefalse ?? 0}</AppText>
        <Button title="מתחילים!" onPress={start} />
      </Screen>
    );
  }

  const card = cards[index % cards.length];
  return (
    <Screen>
      <GameHeader title="✅❌ נכון או לא?" info={`⏱ ${timeLeft}`} />
      <ProgressBar progress={timeLeft / SECONDS} />
      <AppText variant="subtitle">⭐ {score}</AppText>

      <View style={[styles.card, flash === 'right' && styles.right, flash === 'wrong' && styles.wrong]}>
        {card.emoji && <AppText style={styles.emoji}>{card.emoji}</AppText>}
        <AppText variant="title" style={[englishText, styles.text]}>{card.en}</AppText>
        <AppText style={styles.equals}>=</AppText>
        <AppText variant="title" style={styles.text}>{card.he}</AppText>
      </View>

      <View style={styles.buttons}>
        <Pressable onPress={() => answer(false)} accessibilityRole="button" style={({ pressed }) => [styles.choice, styles.no, pressed && styles.pressed]}>
          <AppText style={styles.choiceEmoji}>❌</AppText>
          <AppText variant="subtitle">לא נכון</AppText>
        </Pressable>
        <Pressable onPress={() => answer(true)} accessibilityRole="button" style={({ pressed }) => [styles.choice, styles.yes, pressed && styles.pressed]}>
          <AppText style={styles.choiceEmoji}>✅</AppText>
          <AppText variant="subtitle">נכון</AppText>
        </Pressable>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { justifyContent: 'center', gap: spacing.md },
  big: { fontSize: 56, lineHeight: 70, textAlign: 'center' },
  text: { textAlign: 'center' },
  card: {
    alignItems: 'center',
    gap: spacing.xs,
    padding: spacing.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    borderWidth: 3,
    borderColor: colors.border,
  },
  right: { borderColor: colors.success, backgroundColor: colors.successSoft },
  wrong: { borderColor: colors.accent, backgroundColor: colors.accentSoft },
  emoji: { fontSize: 44, lineHeight: 56 },
  equals: { fontSize: 24, lineHeight: 30, color: colors.textMuted },
  buttons: { flexDirection: 'row', gap: spacing.md },
  choice: { flex: 1, alignItems: 'center', gap: 4, paddingVertical: spacing.lg, borderRadius: radius.lg, borderWidth: 2, borderBottomWidth: 5 },
  yes: { backgroundColor: colors.successSoft, borderColor: colors.success },
  no: { backgroundColor: colors.accentSoft, borderColor: colors.accent },
  pressed: { transform: [{ translateY: 3 }], borderBottomWidth: 2 },
  choiceEmoji: { fontSize: 32, lineHeight: 42 },
});
