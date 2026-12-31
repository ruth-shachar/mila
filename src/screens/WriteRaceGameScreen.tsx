import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, TextInput, View, type TextStyle } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AppText from '../components/AppText';
import Button from '../components/Button';
import GameHeader from '../components/GameHeader';
import GameOver from '../components/GameOver';
import ProgressBar from '../components/ProgressBar';
import Screen from '../components/Screen';
import WriteFeedback from '../components/WriteFeedback';
import { gameSentences } from '../services/practice';
import { playSound } from '../services/sounds';
import { checkWriting, type WriteResult } from '../services/writing';
import { useLearner } from '../state/LearnerContext';
import { colors, englishText, fonts, radius, spacing } from '../theme/theme';

const SECONDS = 120;

// מירוץ כתיבה: משפט בעברית, מקלידים אותו באנגלית מהר ככל האפשר. כמה משפטים נכונים בשתי דקות?
export default function WriteRaceGameScreen() {
  const navigation = useNavigation();
  const learner = useLearner();
  const [stage, setStage] = useState<'ready' | 'playing' | 'done'>('ready');
  const [sentences, setSentences] = useState(() => gameSentences(learner.level, 30, 3, 7, 'writerace'));
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [result, setResult] = useState<WriteResult | null>(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(SECONDS);
  const [bestBefore, setBestBefore] = useState(learner.gameBests.writerace);
  const scoreRef = useRef(0);
  const inputRef = useRef<React.ComponentRef<typeof TextInput>>(null);

  // הטיימר: כשהזמן נגמר שומרים את התוצאה
  useEffect(() => {
    if (stage !== 'playing') return;
    const endAt = Date.now() + SECONDS * 1000;
    const id = setInterval(() => {
      const left = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
      setTimeLeft(left);
      if (left === 0) {
        clearInterval(id);
        learner.gameFinished('writerace', scoreRef.current, false, scoreRef.current * 6, SECONDS);
        playSound('finish');
        setStage('done');
      }
    }, 200);
    return () => clearInterval(id);
    // learner מתעדכן בכל רינדור, אבל הטיימר צריך לרוץ פעם אחת לכל משחק
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage]);

  function start() {
    setSentences(gameSentences(learner.level, 30, 3, 7, 'writerace'));
    setIndex(0);
    setText('');
    setResult(null);
    setScore(0);
    scoreRef.current = 0;
    setTimeLeft(SECONDS);
    setBestBefore(learner.gameBests.writerace);
    setStage('playing');
  }

  const sentence = sentences[index % Math.max(sentences.length, 1)];

  function goNext() {
    setIndex(index + 1);
    setText('');
    setResult(null);
    setTimeout(() => inputRef.current?.focus(), 50);
  }

  function check() {
    if (!sentence || !text.trim()) return;
    // אחרי טעות: Enter שני עובר למשפט הבא
    if (result) return goNext();
    const r = checkWriting(text, [sentence.en]);
    playSound(r.correct ? 'correct' : 'wrong');
    if (r.correct) {
      scoreRef.current += 1;
      setScore(scoreRef.current);
      goNext();
    } else {
      setResult(r);
    }
  }

  if (stage === 'done') {
    const best = bestBefore ?? 0;
    return (
      <GameOver
        newRecord={score > best}
        emoji="⌨️"
        title="הזמן נגמר!"
        scoreText={`${score} משפטים נכתבו נכון`}
        xp={score * 6}
        best={String(best)}
        onAgain={start}
        onClose={() => navigation.goBack()}
      />
    );
  }

  if (stage === 'ready') {
    return (
      <Screen contentStyle={styles.center}>
        <GameHeader title="⌨️ מירוץ כתיבה" />
        <AppText style={styles.big}>⌨️🏁</AppText>
        <AppText style={styles.text}>
          יופיע משפט בעברית, ואתם כותבים אותו באנגלית. יש לכם 2 דקות. כמה משפטים תצליחו לכתוב נכון?
        </AppText>
        <AppText variant="caption" style={styles.text}>
          שימו לב: משפט נחשב נכון רק עם אות גדולה בהתחלה וסימן בסוף ✍️ אפשר ללחוץ Enter במקום על הכפתור.
        </AppText>
        <AppText variant="subtitle" style={styles.text}>🏆 השיא שלכם: {learner.gameBests.writerace ?? 0}</AppText>
        <Button title="מתחילים!" onPress={start} />
      </Screen>
    );
  }

  if (!sentence) {
    return (
      <Screen contentStyle={styles.center}>
        <GameHeader title="⌨️ מירוץ כתיבה" />
        <AppText style={styles.text}>אין מספיק משפטים ברמה הזו עדיין.</AppText>
      </Screen>
    );
  }

  return (
    <Screen>
      <GameHeader title="⌨️ מירוץ כתיבה" info={`⏱ ${timeLeft}`} />
      <ProgressBar progress={timeLeft / SECONDS} />
      <AppText variant="subtitle">⭐ {score}</AppText>

      <View style={styles.card}>
        <AppText variant="title" style={styles.text}>{sentence.he}</AppText>
      </View>

      <TextInput
        ref={inputRef}
        value={text}
        onChangeText={setText}
        editable={!result}
        autoFocus
        autoCapitalize="none"
        autoCorrect={false}
        spellCheck={false}
        placeholder="Type in English…"
        maxLength={200}
        placeholderTextColor={colors.textMuted}
        onSubmitEditing={check}
        submitBehavior="submit"
        returnKeyType="done"
        accessibilityLabel="כתבו את המשפט באנגלית"
        style={[styles.input, englishText, result && styles.inputWrong]}
      />

      {result && (
        <View style={styles.feedback}>
          <WriteFeedback result={result} />
          <AppText variant="subtitle" color={colors.primary} style={[englishText, styles.breakAnywhere]}>{result.answer}</AppText>
        </View>
      )}

      {result ? (
        <Button title="המשפט הבא ←" onPress={goNext} />
      ) : (
        <>
          <Button title="בדיקה" disabled={!text.trim()} onPress={check} />
          <Button title="דילוג" variant="secondary" onPress={goNext} />
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { justifyContent: 'center', gap: spacing.md },
  big: { fontSize: 56, lineHeight: 70, textAlign: 'center' },
  text: { textAlign: 'center' },
  card: { padding: spacing.lg, borderRadius: radius.lg, backgroundColor: colors.primarySoft },
  input: {
    minHeight: 64,
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 3,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    color: colors.text,
    fontFamily: fonts.regular,
    fontSize: 22,
  },
  inputWrong: { borderColor: colors.accent },
  feedback: { gap: spacing.sm },
  // טקסט ארוך בלי רווחים נשבר בתוך הכרטיס
  breakAnywhere: { overflowWrap: 'anywhere', wordBreak: 'break-word' } as TextStyle,
});
