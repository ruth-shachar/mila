import { useState } from 'react';
import { StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AppText from '../components/AppText';
import Button from '../components/Button';
import GameHeader from '../components/GameHeader';
import GameOver from '../components/GameOver';
import Screen from '../components/Screen';
import MatchExerciseView from '../components/exercises/MatchExerciseView';
import type { MatchExercise } from '../content/types';
import { gameSentences } from '../services/practice';
import { playSound } from '../services/sounds';
import { useLearner } from '../state/LearnerContext';
import { spacing } from '../theme/theme';

const ROUNDS = 3;
const PAIRS = 4;
const secondsSince = (start: number) => Math.round((Date.now() - start) / 1000);

// חותכים משפט לשני חצאים: בפסיק אם יש, אחרת באמצע
function split(sentence: string): [string, string] {
  const comma = sentence.indexOf(', ');
  if (comma > 0) return [sentence.slice(0, comma + 1), sentence.slice(comma + 2)];
  const words = sentence.split(' ');
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(' ') + ' …', '… ' + words.slice(mid).join(' ')];
}

function newRounds(level: Parameters<typeof gameSentences>[0]): MatchExercise[] {
  const sentences = gameSentences(level, ROUNDS * PAIRS, 5, 12, 'halves');
  const rounds = Math.max(1, Math.floor(sentences.length / PAIRS));
  return Array.from({ length: Math.min(ROUNDS, rounds) }, (_, r) => ({
    type: 'match',
    id: `halves-${Date.now()}-${r}`,
    prompt: 'חברו כל התחלה של משפט לסוף שלה',
    pairs: sentences.slice(r * PAIRS, (r + 1) * PAIRS).map((s) => {
      const [en, he] = split(s.en);
      return { en, he };
    }),
  }));
}

// חצאי משפטים: מחברים כל התחלה של משפט לסוף שלו. סבב בלי טעויות = נקודה.
export default function HalvesGameScreen() {
  const navigation = useNavigation();
  const learner = useLearner();
  const [rounds, setRounds] = useState<MatchExercise[]>(() => newRounds(learner.level));
  const [index, setIndex] = useState(0);
  const [done, setDone] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [startedAt, setStartedAt] = useState(() => Date.now());
  const [bestBefore, setBestBefore] = useState(learner.gameBests.halves);

  const finished = index >= rounds.length;

  function onAnswer(perfect: boolean | null) {
    if (perfect === null) return;
    setDone(perfect);
    playSound(perfect ? 'correct' : 'wrong');
    if (perfect) setScore(score + 1);
  }

  function next() {
    const nextIndex = index + 1;
    setIndex(nextIndex);
    setDone(null);
    if (nextIndex >= rounds.length) {
      playSound('finish');
      learner.gameFinished('halves', score, false, score * 8, secondsSince(startedAt));
    }
  }

  function restart() {
    setRounds(newRounds(learner.level));
    setIndex(0);
    setDone(null);
    setScore(0);
    setStartedAt(Date.now());
    setBestBefore(learner.gameBests.halves);
  }

  if (finished) {
    const best = bestBefore ?? 0;
    return (
      <GameOver
        newRecord={score > best}
        emoji="🧩"
        title="סיימתם!"
        scoreText={`${score} מתוך ${rounds.length} סבבים בלי טעויות`}
        xp={score * 8}
        best={`${best}/${ROUNDS}`}
        onAgain={restart}
        onClose={() => navigation.goBack()}
      />
    );
  }

  return (
    <Screen>
      <GameHeader title="🧩 חצאי משפטים" info={`${index + 1}/${rounds.length} · ⭐ ${score}`} />
      <MatchExerciseView key={rounds[index].id} exercise={rounds[index]} checked={done !== null} onAnswerChange={onAnswer} silent />
      {done !== null && (
        <>
          <AppText variant="subtitle" style={styles.center}>{done ? 'מושלם! בלי טעויות 🎉' : 'הצלחתם, אבל עם טעויות. בסבב הבא! 💪'}</AppText>
          <Button title={index + 1 === rounds.length ? 'לתוצאה' : 'הסבב הבא'} onPress={next} />
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { textAlign: 'center', marginTop: spacing.sm },
});
