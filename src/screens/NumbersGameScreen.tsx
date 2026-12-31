import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AppText from '../components/AppText';
import Button from '../components/Button';
import GameHeader from '../components/GameHeader';
import GameOver from '../components/GameOver';
import Screen from '../components/Screen';
import SpeakButton from '../components/SpeakButton';
import { LEVELS, type Level } from '../content/types';
import { playSound } from '../services/sounds';
import { speakEnglish } from '../services/speech';
import { useLearner } from '../state/LearnerContext';
import { colors, fonts, radius, spacing } from '../theme/theme';

const ROUNDS = 8;
const secondsSince = (start: number) => Math.round((Date.now() - start) / 1000);
const rand = (min: number, max: number) => min + Math.floor(Math.random() * (max - min + 1));

// מספר אחד לשמיעה: מה מושמע (say) ומה צריך לכתוב (answer). ככל שהרמה עולה, המספרים קשים יותר.
type NumberRound = { say: string; answer: string; kind: string };

function newRound(level: Level): NumberRound {
  const lv = LEVELS.indexOf(level);
  const kinds = lv === 0 ? ['small'] : lv === 1 ? ['small', 'teen', 'price'] : ['teen', 'price', 'big', 'time'];
  const kind = kinds[rand(0, kinds.length - 1)];
  if (kind === 'small') {
    const n = rand(0, 20);
    return { say: String(n), answer: String(n), kind: 'מספר' };
  }
  if (kind === 'teen') {
    // מספרים שדוברי עברית מתבלבלים בהם: 13 מול 30, 17 מול 70...
    const n = Math.random() < 0.5 ? rand(13, 19) : rand(2, 9) * 10;
    return { say: String(n), answer: String(n), kind: 'מספר' };
  }
  if (kind === 'price') {
    const pounds = rand(1, lv >= 2 ? 99 : 20);
    const pence = [0, 50, 25, 99, 75][rand(0, 4)];
    const answer = pence ? `${pounds}.${String(pence).padStart(2, '0')}` : String(pounds);
    // מושמע כמו שאומרים בחנות: "12 pounds 50"
    return { say: pence ? `${pounds} pounds ${pence}` : `${pounds} pounds`, answer, kind: 'מחיר (בפאונד, למשל 12.50)' };
  }
  if (kind === 'time') {
    const h = rand(1, 12);
    const m = [0, 15, 30, 45][rand(0, 3)];
    const answer = `${h}:${String(m).padStart(2, '0')}`;
    return { say: m === 0 ? `${h} o'clock` : answer, answer, kind: 'שעה (למשל 7:30)' };
  }
  const n = rand(100, 9999);
  return { say: String(n), answer: String(n), kind: 'מספר גדול' };
}

// מנקים את מה שנכתב: בלי רווחים, פסיקים וסימן פאונד
const clean = (s: string) => s.replace(/[\s,£]/g, '').replace(/^0+(?=\d)/, '');

// מספרים באוזן: שומעים מספר, מחיר או שעה באנגלית, וכותבים בספרות.
export default function NumbersGameScreen() {
  const navigation = useNavigation();
  const learner = useLearner();
  const [rounds, setRounds] = useState<NumberRound[]>(() => Array.from({ length: ROUNDS }, () => newRound(learner.level)));
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [result, setResult] = useState<'right' | 'wrong' | null>(null);
  const [score, setScore] = useState(0);
  const [startedAt, setStartedAt] = useState(() => Date.now());
  const [bestBefore, setBestBefore] = useState(learner.gameBests.numbers);

  const finished = index >= rounds.length;
  const round = rounds[index];

  function check() {
    if (!round || result) return;
    const right = clean(text) === clean(round.answer) || clean(text) === clean(round.answer).replace(/\.00$/, '');
    setResult(right ? 'right' : 'wrong');
    playSound(right ? 'correct' : 'wrong');
    if (right) setScore(score + 1);
  }

  function next() {
    const nextIndex = index + 1;
    setIndex(nextIndex);
    setText('');
    setResult(null);
    if (nextIndex < rounds.length) {
      speakEnglish(rounds[nextIndex].say);
    } else {
      playSound('finish');
      learner.gameFinished('numbers', score, false, score * 3, secondsSince(startedAt));
    }
  }

  function restart() {
    setRounds(Array.from({ length: ROUNDS }, () => newRound(learner.level)));
    setIndex(0);
    setText('');
    setResult(null);
    setScore(0);
    setStartedAt(Date.now());
    setBestBefore(learner.gameBests.numbers);
  }

  if (finished) {
    const best = bestBefore ?? 0;
    return (
      <GameOver
        newRecord={score > best}
        emoji="🔢"
        title="סיימתם!"
        scoreText={`${score} מתוך ${rounds.length} מספרים`}
        xp={score * 3}
        best={`${best}/${ROUNDS}`}
        onAgain={restart}
        onClose={() => navigation.goBack()}
      />
    );
  }

  return (
    <Screen>
      <GameHeader title="🔢 מספרים באוזן" info={`${index + 1}/${rounds.length} · ⭐ ${score}`} />
      <View style={styles.listen}>
        <AppText variant="caption">הקשיבו וכתבו בספרות · {round.kind}</AppText>
        <View style={styles.speakers}>
          <SpeakButton text={round.say} size={76} />
          <SpeakButton text={round.say} slow size={54} />
        </View>
      </View>

      <TextInput
        value={text}
        onChangeText={setText}
        editable={!result}
        keyboardType="numbers-and-punctuation"
        placeholder="123"
        placeholderTextColor={colors.textMuted}
        onSubmitEditing={check}
        accessibilityLabel="כתבו את המספר"
        style={[styles.input, result === 'right' && styles.right, result === 'wrong' && styles.wrong]}
      />

      {result === 'wrong' && (
        <AppText style={styles.center}>
          התשובה: <AppText variant="subtitle">{round.answer}</AppText>
        </AppText>
      )}
      {result === 'right' && <AppText variant="subtitle" color={colors.successText} style={styles.center}>מדויק! ✓</AppText>}

      {result ? (
        <Button title={index + 1 === rounds.length ? 'לתוצאה' : 'הבא'} onPress={next} />
      ) : (
        <Button title="בדיקה" disabled={!text.trim()} onPress={check} />
      )}
      <AppText variant="caption" style={styles.center}>💡 שימו לב במיוחד ל-thirteen מול thirty: ההדגשה שונה!</AppText>
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { textAlign: 'center' },
  listen: { alignItems: 'center', gap: spacing.sm, padding: spacing.lg, borderRadius: radius.lg, backgroundColor: colors.yellowSoft },
  speakers: { flexDirection: 'row', alignItems: 'flex-end', gap: spacing.md },
  input: {
    fontFamily: fonts.bold,
    fontSize: 32,
    textAlign: 'center',
    writingDirection: 'ltr',
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    borderWidth: 3,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    color: colors.text,
  },
  right: { borderColor: colors.success, backgroundColor: colors.successSoft },
  wrong: { borderColor: colors.accent, backgroundColor: colors.accentSoft },
});
