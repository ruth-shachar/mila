import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AppText from '../components/AppText';
import Button from '../components/Button';
import GameHeader from '../components/GameHeader';
import GameOver from '../components/GameOver';
import Screen from '../components/Screen';
import SpeakButton from '../components/SpeakButton';
import { gameWords } from '../services/practice';
import { playSound } from '../services/sounds';
import { speakEnglish } from '../services/speech';
import { useLearner } from '../state/LearnerContext';
import { colors, fonts, radius, spacing } from '../theme/theme';

const ROUNDS = 8;
const secondsSince = (start: number) => Math.round((Date.now() - start) / 1000);

// תחרות איות: שומעים מילה וכותבים אותה באנגלית. אפשר לבקש רמז (האות הראשונה).
export default function SpellingGameScreen() {
  const navigation = useNavigation();
  const learner = useLearner();
  const [words, setWords] = useState(() => gameWords(learner.level, ROUNDS, 'scramble', 'spelling'));
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [hint, setHint] = useState(false);
  const [result, setResult] = useState<'right' | 'wrong' | null>(null);
  const [score, setScore] = useState(0);
  const [startedAt, setStartedAt] = useState(() => Date.now());
  const [bestBefore, setBestBefore] = useState(learner.gameBests.spelling);

  const word = words[index];
  const finished = index >= words.length;

  function check() {
    if (!word || result) return;
    const right = text.trim().toLowerCase() === word.en.toLowerCase();
    setResult(right ? 'right' : 'wrong');
    playSound(right ? 'correct' : 'wrong');
    if (right) setScore(score + 1);
  }

  function next() {
    const nextIndex = index + 1;
    setIndex(nextIndex);
    setText('');
    setHint(false);
    setResult(null);
    if (nextIndex < words.length) {
      speakEnglish(words[nextIndex].en);
    } else {
      playSound('finish');
      learner.gameFinished('spelling', score, false, score * 4, secondsSince(startedAt));
    }
  }

  function restart() {
    const fresh = gameWords(learner.level, ROUNDS, 'scramble', 'spelling');
    setWords(fresh);
    setIndex(0);
    setText('');
    setHint(false);
    setResult(null);
    setScore(0);
    setStartedAt(Date.now());
    setBestBefore(learner.gameBests.spelling);
  }

  if (finished) {
    const best = bestBefore ?? 0;
    return (
      <GameOver
        newRecord={score > best}
        emoji="🐝"
        title="סיימתם!"
        scoreText={`${score} מתוך ${words.length} מילים נכתבו נכון`}
        xp={score * 4}
        best={`${best}/${ROUNDS}`}
        onAgain={restart}
        onClose={() => navigation.goBack()}
      />
    );
  }

  return (
    <Screen>
      <GameHeader title="🐝 תחרות איות" info={`${index + 1}/${words.length} · ⭐ ${score}`} />

      <View style={styles.listen}>
        <AppText variant="caption">הקשיבו וכתבו את המילה באנגלית</AppText>
        <View style={styles.speakers}>
          <SpeakButton text={word.en} size={80} />
          <SpeakButton text={word.en} slow size={56} />
        </View>
        <AppText variant="caption">
          רמז: {word.he}
          {hint ? ` · מתחילה ב-${word.en[0].toUpperCase()}` : ''}
          {` · ${word.en.length} אותיות`}
        </AppText>
      </View>

      <TextInput
        value={text}
        onChangeText={setText}
        editable={!result}
        autoCapitalize="none"
        autoCorrect={false}
        spellCheck={false}
        placeholder="type here…"
        placeholderTextColor={colors.textMuted}
        onSubmitEditing={check}
        returnKeyType="done"
        accessibilityLabel="כתבו את המילה"
        style={[styles.input, result === 'right' && styles.inputRight, result === 'wrong' && styles.inputWrong]}
      />

      {result === 'wrong' && (
        <AppText style={styles.center}>
          כמעט! הכתיב הנכון: <AppText variant="subtitle">{word.en}</AppText>
        </AppText>
      )}
      {result === 'right' && <AppText variant="subtitle" color={colors.successText} style={styles.center}>מעולה! ✓</AppText>}

      {result ? (
        <Button title={index + 1 === words.length ? 'לתוצאה' : 'המילה הבאה'} onPress={next} />
      ) : (
        <>
          <Button title="בדיקה" disabled={!text.trim()} onPress={check} />
          {!hint && <Button title="💡 רמז: האות הראשונה" variant="secondary" onPress={() => setHint(true)} />}
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { textAlign: 'center' },
  listen: { alignItems: 'center', gap: spacing.sm, padding: spacing.lg, borderRadius: radius.lg, backgroundColor: colors.primarySoft },
  speakers: { flexDirection: 'row', alignItems: 'flex-end', gap: spacing.md },
  input: {
    fontFamily: fonts.bold,
    fontSize: 28,
    textAlign: 'center',
    writingDirection: 'ltr',
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    borderWidth: 3,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    color: colors.text,
  },
  inputRight: { borderColor: colors.success, backgroundColor: colors.successSoft },
  inputWrong: { borderColor: colors.accent, backgroundColor: colors.accentSoft },
});
