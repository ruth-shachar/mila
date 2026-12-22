import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AppText from '../components/AppText';
import Button from '../components/Button';
import GameHeader from '../components/GameHeader';
import GameOver from '../components/GameOver';
import ProgressBar from '../components/ProgressBar';
import Screen from '../components/Screen';
import { categoryPair } from '../services/practice';
import { playSound } from '../services/sounds';
import { useLearner } from '../state/LearnerContext';
import { colors, englishText, radius, spacing } from '../theme/theme';

const SECONDS = 45;

// מיון מהיר: מופיעה מילה באנגלית, ומחליטים לאיזו משתי הקטגוריות היא שייכת.
export default function SortGameScreen() {
  const navigation = useNavigation();
  const learner = useLearner();
  const [stage, setStage] = useState<'ready' | 'playing' | 'done'>('ready');
  const [game, setGame] = useState(() => categoryPair(learner.level));
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(SECONDS);
  const [flash, setFlash] = useState<'right' | 'wrong' | null>(null);
  const [bestBefore, setBestBefore] = useState(learner.gameBests.sort);
  const scoreRef = useRef(0);

  useEffect(() => {
    if (stage !== 'playing') return;
    const endAt = Date.now() + SECONDS * 1000;
    const id = setInterval(() => {
      const left = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
      setTimeLeft(left);
      if (left === 0) {
        clearInterval(id);
        learner.gameFinished('sort', scoreRef.current, false, scoreRef.current * 2, SECONDS);
        playSound('finish');
        setStage('done');
      }
    }, 200);
    return () => clearInterval(id);
    // learner מתעדכן בכל רינדור, אבל הטיימר צריך לרוץ פעם אחת לכל משחק
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage]);

  function start() {
    setGame(categoryPair(learner.level));
    setIndex(0);
    setScore(0);
    scoreRef.current = 0;
    setTimeLeft(SECONDS);
    setBestBefore(learner.gameBests.sort);
    setStage('playing');
  }

  function choose(category: number) {
    const item = game.items[index % game.items.length];
    const right = item.category === category;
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
        emoji="🗂️"
        title="הזמן נגמר!"
        scoreText={`מיינת נכון ${score} מילים`}
        xp={score * 2}
        best={String(best)}
        onAgain={start}
        onClose={() => navigation.goBack()}
      />
    );
  }

  if (stage === 'ready') {
    return (
      <Screen contentStyle={styles.centerScreen}>
        <GameHeader title="🗂️ מיון מהיר" />
        <AppText style={styles.big}>🗂️</AppText>
        <AppText style={styles.center}>
          תופיע מילה באנגלית. לחצו על הקטגוריה שהיא שייכת אליה. בכל משחק הקטגוריות משתנות! יש {SECONDS} שניות.
        </AppText>
        <AppText variant="subtitle" style={styles.center}>🏆 השיא שלך: {learner.gameBests.sort ?? 0}</AppText>
        <Button title="מתחילים!" onPress={start} />
      </Screen>
    );
  }

  const item = game.items[index % game.items.length];
  return (
    <Screen>
      <GameHeader title="🗂️ מיון מהיר" info={`⏱ ${timeLeft}`} />
      <ProgressBar progress={timeLeft / SECONDS} />
      <AppText variant="subtitle">⭐ {score}</AppText>

      <View style={[styles.word, flash === 'right' && styles.right, flash === 'wrong' && styles.wrong]}>
        {item.emoji && <AppText style={styles.emoji}>{item.emoji}</AppText>}
        <AppText variant="title" style={[englishText, styles.center]}>{item.en}</AppText>
      </View>

      <View style={styles.buttons}>
        {game.categories.map((title, c) => (
          <Pressable
            key={title}
            onPress={() => choose(c)}
            accessibilityRole="button"
            style={({ pressed }) => [styles.category, c === 0 ? styles.catA : styles.catB, pressed && styles.pressed]}
          >
            <AppText variant="subtitle" style={styles.center}>{title}</AppText>
          </Pressable>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  centerScreen: { justifyContent: 'center', gap: spacing.md },
  big: { fontSize: 56, lineHeight: 70, textAlign: 'center' },
  center: { textAlign: 'center' },
  word: {
    alignItems: 'center',
    gap: 4,
    padding: spacing.xl,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    borderWidth: 3,
    borderColor: colors.border,
  },
  right: { borderColor: colors.success, backgroundColor: colors.successSoft },
  wrong: { borderColor: colors.accent, backgroundColor: colors.accentSoft },
  emoji: { fontSize: 48, lineHeight: 60 },
  buttons: { flexDirection: 'row', gap: spacing.md },
  category: { flex: 1, minHeight: 90, alignItems: 'center', justifyContent: 'center', padding: spacing.md, borderRadius: radius.lg, borderWidth: 2, borderBottomWidth: 5 },
  catA: { backgroundColor: colors.blueSoft, borderColor: colors.border },
  catB: { backgroundColor: colors.pinkSoft, borderColor: colors.border },
  pressed: { transform: [{ translateY: 3 }], borderBottomWidth: 2 },
});
