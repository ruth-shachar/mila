import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AppText from '../components/AppText';
import Button from '../components/Button';
import ChoiceOption, { ChoiceState } from '../components/ChoiceOption';
import ProgressBar from '../components/ProgressBar';
import Screen from '../components/Screen';
import { challengeQuestion, ChallengeQuestion } from '../services/practice';
import { CHALLENGE_SECONDS } from '../services/progress';
import { playSound } from '../services/sounds';
import { useLearner } from '../state/LearnerContext';
import { colors, englishText, radius, spacing } from '../theme/theme';

// אתגר 60 שניות: כמה שיותר מילים נכונות בדקה אחת. יש שיא אישי לשבור.
export default function ChallengeScreen() {
  const navigation = useNavigation();
  const learner = useLearner();
  const [stage, setStage] = useState<'ready' | 'playing' | 'done'>('ready');
  const [timeLeft, setTimeLeft] = useState(CHALLENGE_SECONDS);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [question, setQuestion] = useState<ChallengeQuestion | null>(null);
  // אחרי בחירה: מראים לרגע אם צדקו, ואז עוברים לשאלה הבאה
  const [picked, setPicked] = useState<number | null>(null);
  const [bestAtStart, setBestAtStart] = useState(learner.bestChallenge);
  // ref לניקוד: הטיימר קורא אותו בסוף, בלי לחכות לרינדור
  const scoreRef = useRef(0);
  const recent = useRef<string[]>([]);

  function newQuestion() {
    const q = challengeQuestion(learner.level, recent.current);
    recent.current = [...recent.current.slice(-15), q.word];
    setQuestion(q);
    setPicked(null);
  }

  function start() {
    scoreRef.current = 0;
    recent.current = [];
    setScore(0);
    setCombo(0);
    setTimeLeft(CHALLENGE_SECONDS);
    setBestAtStart(learner.bestChallenge);
    newQuestion();
    setStage('playing');
  }

  // הטיימר: רץ רק בזמן משחק. כשהזמן נגמר, שומרים את התוצאה
  useEffect(() => {
    if (stage !== 'playing') return;
    const endAt = Date.now() + CHALLENGE_SECONDS * 1000;
    const id = setInterval(() => {
      const left = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
      setTimeLeft(left);
      if (left === 0) {
        clearInterval(id);
        learner.challengeFinished(scoreRef.current);
        playSound('finish');
        setStage('done');
      }
    }, 200);
    return () => clearInterval(id);
    // learner מתעדכן בכל רינדור, אבל הטיימר צריך לרוץ פעם אחת לכל משחק
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage]);

  function choose(i: number) {
    if (!question || picked !== null) return;
    setPicked(i);
    const correct = i === question.correctIndex;
    playSound(correct ? 'correct' : 'wrong');
    // המילה נכנסת ל"המילים שלי" (טעות = מילה קשה)
    learner.wordResult({ en: question.word, he: question.options[question.correctIndex], emoji: question.emoji }, correct);
    if (correct) {
      scoreRef.current += 1;
      setScore(scoreRef.current);
      setCombo(combo + 1);
    } else {
      setCombo(0);
    }
    // תשובה נכונה עוברת מהר, טעות נשארת רגע כדי לראות את התשובה הנכונה
    setTimeout(newQuestion, correct ? 300 : 900);
  }

  function getState(i: number): ChoiceState {
    if (picked === null || !question) return 'idle';
    if (i === question.correctIndex) return 'correct';
    if (i === picked) return 'wrong';
    return 'faded';
  }

  const close = (
    <Pressable onPress={() => navigation.goBack()} accessibilityRole="button" accessibilityLabel="סגירה" hitSlop={12}>
      <AppText variant="subtitle" color={colors.textMuted}>✕</AppText>
    </Pressable>
  );

  // ---------- לפני המשחק ----------
  if (stage === 'ready') {
    return (
      <Screen contentStyle={styles.center}>
        {close}
        <AppText style={styles.bigEmoji}>⚡</AppText>
        <AppText variant="title" color={colors.primary} style={styles.textCenter}>אתגר 60 שניות</AppText>
        <AppText style={styles.textCenter}>
          מילה באנגלית, ארבעה תרגומים. כמה תספיק/י בדקה אחת? 🔥
        </AppText>
        <AppText variant="subtitle" style={styles.textCenter}>🏆 השיא שלך: {learner.bestChallenge}</AppText>
        <Button title="מתחילים!" onPress={start} />
      </Screen>
    );
  }

  // ---------- סוף המשחק ----------
  if (stage === 'done') {
    const newRecord = score > bestAtStart;
    return (
      <Screen contentStyle={styles.center}>
        <AppText style={styles.bigEmoji}>{newRecord ? '🏆' : '⏱️'}</AppText>
        <AppText variant="title" color={colors.primary} style={styles.textCenter}>
          {newRecord ? 'שיא חדש!' : 'הזמן נגמר!'}
        </AppText>
        <AppText style={styles.bigScore}>{score}</AppText>
        <AppText style={styles.textCenter}>תשובות נכונות בדקה</AppText>
        <View style={styles.xpBadge}>
          <AppText variant="subtitle" color={colors.onAccent}>⭐ +{score * 3} נקודות</AppText>
        </View>
        {!newRecord && <AppText variant="caption" style={styles.textCenter}>השיא שלך: {bestAtStart}</AppText>}
        <Button title="עוד פעם! ⚡" onPress={start} />
        <Button title="סגירה" variant="secondary" onPress={() => navigation.goBack()} />
      </Screen>
    );
  }

  // ---------- המשחק ----------
  return (
    <Screen>
      <View style={styles.topRow}>
        {close}
        <View style={styles.flex}>
          <ProgressBar progress={timeLeft / CHALLENGE_SECONDS} />
        </View>
        <AppText variant="subtitle" color={timeLeft <= 10 ? colors.accent : colors.text}>⏱ {timeLeft}</AppText>
      </View>
      <View style={styles.statsRow}>
        <AppText variant="subtitle">⭐ {score}</AppText>
        {combo >= 3 && <AppText variant="subtitle" color={colors.accent}>🔥 {combo} ברצף</AppText>}
      </View>

      {question && (
        <>
          <View style={styles.wordCard}>
            {question.emoji && <AppText style={styles.wordEmoji}>{question.emoji}</AppText>}
            <AppText variant="title" style={[englishText, styles.textCenter]}>{question.word}</AppText>
          </View>
          <View style={styles.options}>
            {question.options.map((option, i) => (
              <ChoiceOption key={`${question.word}-${i}`} label={option} state={getState(i)} disabled={picked !== null} onPress={() => choose(i)} />
            ))}
          </View>
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { justifyContent: 'center', gap: spacing.md },
  textCenter: { textAlign: 'center' },
  bigEmoji: { fontSize: 64, lineHeight: 80, textAlign: 'center' },
  bigScore: { fontSize: 72, lineHeight: 88, textAlign: 'center', color: colors.primary },
  topRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  flex: { flex: 1 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  wordCard: {
    alignItems: 'center',
    gap: spacing.xs,
    padding: spacing.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.primarySoft,
  },
  wordEmoji: { fontSize: 44, lineHeight: 56 },
  options: { gap: spacing.sm },
  xpBadge: {
    alignSelf: 'center',
    backgroundColor: colors.accent,
    borderRadius: radius.pill,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
  },
});
