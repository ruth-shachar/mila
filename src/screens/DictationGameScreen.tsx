import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AppText from '../components/AppText';
import Button from '../components/Button';
import GameHeader from '../components/GameHeader';
import GameOver from '../components/GameOver';
import Screen from '../components/Screen';
import SpeakButton from '../components/SpeakButton';
import { gameSentences } from '../services/practice';
import { playSound } from '../services/sounds';
import { speakEnglish } from '../services/speech';
import { useLearner } from '../state/LearnerContext';
import { colors, englishText, ltrRow, radius, spacing } from '../theme/theme';

const ROUNDS = 6;
const secondsSince = (start: number) => Math.round((Date.now() - start) / 1000);

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

type Round = { en: string; he: string; tiles: string[] };
const newRounds = (level: Parameters<typeof gameSentences>[0]): Round[] =>
  gameSentences(level, ROUNDS, 4, 8, 'dictation').map((s) => ({ ...s, tiles: shuffle(s.en.split(' ')) }));

// הכתבה: שומעים משפט (בלי תרגום!) ובונים אותו מכרטיסי מילים.
export default function DictationGameScreen() {
  const navigation = useNavigation();
  const learner = useLearner();
  const [rounds, setRounds] = useState<Round[]>(() => newRounds(learner.level));
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number[]>([]);
  const [result, setResult] = useState<'right' | 'wrong' | null>(null);
  const [score, setScore] = useState(0);
  const [startedAt, setStartedAt] = useState(() => Date.now());
  const [bestBefore, setBestBefore] = useState(learner.gameBests.dictation);

  const finished = index >= rounds.length;
  const round = rounds[index];

  function pick(i: number) {
    if (result || picked.includes(i) || !round) return;
    const next = [...picked, i];
    setPicked(next);
    if (next.length === round.tiles.length) {
      const built = next.map((k) => round.tiles[k]).join(' ');
      const right = built === round.en;
      setResult(right ? 'right' : 'wrong');
      playSound(right ? 'correct' : 'wrong');
      if (right) setScore(score + 1);
    }
  }

  function nextRound() {
    const nextIndex = index + 1;
    setIndex(nextIndex);
    setPicked([]);
    setResult(null);
    if (nextIndex < rounds.length) {
      speakEnglish(rounds[nextIndex].en);
    } else {
      playSound('finish');
      learner.gameFinished('dictation', score, false, score * 5, secondsSince(startedAt));
    }
  }

  function restart() {
    setRounds(newRounds(learner.level));
    setIndex(0);
    setPicked([]);
    setResult(null);
    setScore(0);
    setStartedAt(Date.now());
    setBestBefore(learner.gameBests.dictation);
  }

  if (finished) {
    const best = bestBefore ?? 0;
    return (
      <GameOver
        newRecord={score > best}
        emoji="🎧"
        title="סיימתם!"
        scoreText={`${score} מתוך ${rounds.length} משפטים`}
        xp={score * 5}
        best={`${best}/${ROUNDS}`}
        onAgain={restart}
        onClose={() => navigation.goBack()}
      />
    );
  }

  return (
    <Screen>
      <GameHeader title="🎧 הכתבה" info={`${index + 1}/${rounds.length} · ⭐ ${score}`} />
      <View style={styles.listen}>
        <AppText variant="caption">הקשיבו ובנו את המשפט בדיוק כמו ששמעתם</AppText>
        <View style={styles.speakers}>
          <SpeakButton text={round.en} size={76} />
          <SpeakButton text={round.en} slow size={54} />
        </View>
      </View>

      {/* המשפט שנבנה */}
      <View style={[styles.built, result === 'right' && styles.right, result === 'wrong' && styles.wrong]}>
        {picked.length === 0 && <AppText variant="caption">לחצו על המילים לפי הסדר</AppText>}
        {picked.map((k) => (
          <AppText key={k} variant="subtitle" style={englishText}>{round.tiles[k]}</AppText>
        ))}
      </View>

      {result === 'wrong' && (
        <AppText style={styles.center}>
          המשפט הנכון: <AppText variant="subtitle">{round.en}</AppText>
        </AppText>
      )}
      {result && <AppText variant="caption" style={styles.center}>{round.he}</AppText>}

      {!result && (
        <View style={styles.tiles}>
          {round.tiles.map((t, i) => (
            <Pressable
              key={i}
              onPress={() => pick(i)}
              disabled={picked.includes(i)}
              accessibilityRole="button"
              style={[styles.tile, picked.includes(i) && styles.used]}
            >
              <AppText variant="subtitle">{t}</AppText>
            </Pressable>
          ))}
        </View>
      )}

      {result ? (
        <Button title={index + 1 === rounds.length ? 'לתוצאה' : 'המשפט הבא'} onPress={nextRound} />
      ) : (
        <Button title="מחיקת מילה" variant="secondary" disabled={!picked.length} onPress={() => setPicked(picked.slice(0, -1))} />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { textAlign: 'center' },
  listen: { alignItems: 'center', gap: spacing.sm, padding: spacing.lg, borderRadius: radius.lg, backgroundColor: colors.blueSoft },
  speakers: { flexDirection: 'row', alignItems: 'flex-end', gap: spacing.md },
  built: {
    minHeight: 64,
    flexDirection: ltrRow,
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 6,
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  right: { borderStyle: 'solid', borderColor: colors.success, backgroundColor: colors.successSoft },
  wrong: { borderStyle: 'solid', borderColor: colors.accent, backgroundColor: colors.accentSoft },
  tiles: { flexDirection: ltrRow, flexWrap: 'wrap', justifyContent: 'center', gap: spacing.sm },
  tile: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    borderWidth: 2,
    borderBottomWidth: 4,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  used: { opacity: 0.25 },
});
