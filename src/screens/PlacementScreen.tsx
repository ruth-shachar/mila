import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import type { RootStackParamList } from '../navigation/types';
import AppText from '../components/AppText';
import Button from '../components/Button';
import Card from '../components/Card';
import ProgressBar from '../components/ProgressBar';
import Screen from '../components/Screen';
import ExerciseView from '../components/exercises/ExerciseView';
import { levelInfo } from '../content/levels';
import { nextStep, PASS_SCORE, questionsFor } from '../content/placement';
import { focusOptions, goalOptions } from '../content/preferences';
import { LEVELS, type Level } from '../content/types';
import { useLearner } from '../state/LearnerContext';
import { colors, radius, spacing } from '../theme/theme';

// מבחן מיון מסתגל: בודקים רמה אחת בכל פעם (4 שאלות),
// עולים כל עוד מצליחים ויורדים אם קשה מדי. ככה המבחן קצר, ומי שמתקדם/ת לא עונה על שאלות קלות.
export default function PlacementScreen() {
  const navigation = useNavigation();
  const learner = useLearner();
  // אם הגענו משאלון הפתיחה: הפרופיל, ומאיזו רמה להתחיל
  const route = useRoute<RouteProp<RootStackParamList, 'Placement'>>();
  const onboarding = route.params?.onboarding;
  const startLevel = route.params?.startLevel ?? 'A1';

  const [stage, setStage] = useState<'intro' | 'test' | 'result'>(onboarding ? 'test' : 'intro');
  const [level, setLevel] = useState<Level>(startLevel); // הרמה שנבדקת עכשיו
  const [index, setIndex] = useState(0); // השאלה בתוך הרמה
  const [answer, setAnswer] = useState<boolean | null>(null);
  const [blockScore, setBlockScore] = useState(0); // נכונות ברמה הנוכחית
  const [scores, setScores] = useState<Partial<Record<Level, number>>>({}); // תוצאות של רמות שנבדקו
  const [result, setResult] = useState<Level>('A1');
  // הרמה שבחרו להתחיל בה (ברירת מחדל: המומלצת). אפשר לבחור כל רמה
  const [chosen, setChosen] = useState<Level>('A1');
  const [answered, setAnswered] = useState(0); // כמה שאלות נענו בסך הכול

  const questions = questionsFor(level);

  // מתחילים ללמוד ברמה שנבחרה
  function startAt(chosen: Level) {
    if (!learner.onboarded && onboarding) {
      learner.finishOnboarding(onboarding, chosen);
      return; // האפליקציה עוברת לבד למסך הבית
    }
    learner.setLevel(chosen);
    navigation.goBack();
  }

  // עוברים לשאלה הבאה. skipped = "לא יודע/ת" (נחשב כטעות)
  function next(skipped = false) {
    const score = blockScore + (!skipped && answer === true ? 1 : 0);
    setAnswer(null);
    setAnswered(answered + 1);
    if (index + 1 < questions.length) {
      setBlockScore(score);
      setIndex(index + 1);
      return;
    }
    // סיימנו רמה: מחליטים אם לעלות, לרדת או לסיים
    const newScores = { ...scores, [level]: score };
    setScores(newScores);
    const step = nextStep(newScores, level);
    if ('test' in step) {
      setLevel(step.test);
      setIndex(0);
      setBlockScore(0);
    } else {
      setResult(step.result);
      setChosen(step.result);
      const correct = Object.values(newScores).reduce((sum, s) => sum + (s ?? 0), 0);
      learner.recordPlacement(step.result, correct, answered + 1);
      setStage('result');
    }
  }

  const closeButton = (
    <Pressable onPress={() => navigation.goBack()} accessibilityRole="button" accessibilityLabel="סגירה" hitSlop={12}>
      <AppText variant="subtitle" color={colors.textMuted}>✕</AppText>
    </Pressable>
  );

  // ---------- פתיחה (כשנכנסים מהפרופיל) ----------
  if (stage === 'intro') {
    return (
      <Screen>
        {closeButton}
        <AppText style={styles.emoji}>🧭</AppText>
        <AppText variant="title" color={colors.primary}>בדיקת רמה</AppText>
        <AppText>
          מבחן קצר ומסתגל: מתחילים ברמה שבחרתם, והשאלות עולות או יורדות לפי התשובות. בסוף נמליץ על
          הרמה שמתאימה לכם, מ-A1 ועד C1.
        </AppText>
        <AppText variant="subtitle">מאיזו רמה להתחיל לבדוק?</AppText>
        <View style={styles.levelRow}>
          {LEVELS.slice(0, 4).map((l) => (
            <View key={l} style={styles.flex}>
              <Button title={l} variant={l === level ? 'primary' : 'secondary'} onPress={() => setLevel(l)} />
            </View>
          ))}
        </View>
        <Button title="מתחילים" onPress={() => setStage('test')} />
      </Screen>
    );
  }

  // ---------- תוצאה ----------
  if (stage === 'result') {
    const info = levelInfo[result];
    const goal = goalOptions.find((g) => g.id === onboarding?.goal);
    const focus = focusOptions.find((f) => f.id === onboarding?.focus);
    return (
      <Screen>
        <AppText style={styles.emoji}>🎯</AppText>
        <AppText variant="caption">הרמה המומלצת בשבילכם</AppText>
        <AppText variant="title" color={colors.primary}>
          {result} · {info.name}
        </AppText>
        <AppText>{info.description}</AppText>

        {/* התוצאות בכל הרמות. אפשר לבחור כל רמה, והמומלצת מסומנת */}
        <Card>
          <AppText variant="subtitle">התוצאות לפי רמה</AppText>
          <AppText variant="caption">
            עוברים רמה עם {PASS_SCORE} תשובות נכונות מתוך 4. אפשר לבחור גם רמה אחרת.
          </AppText>
          {LEVELS.map((l) => {
            const score = scores[l];
            const passed = score !== undefined && score >= PASS_SCORE;
            const on = chosen === l;
            return (
              <Pressable
                key={l}
                onPress={() => setChosen(l)}
                accessibilityRole="radio"
                aria-checked={on}
                accessibilityLabel={`${l}${l === result ? ', מומלץ' : ''}`}
                style={[styles.levelChoice, on && styles.levelChoiceOn]}
              >
                <AppText variant="subtitle" color={on ? colors.primary : colors.text}>{l}</AppText>
                <AppText variant="caption" style={styles.flex}>{levelInfo[l].name}</AppText>
                {l === result && (
                  <View style={styles.recBadge}>
                    <AppText variant="caption" color={colors.onAccent}>⭐ מומלץ</AppText>
                  </View>
                )}
                <AppText variant="caption" color={passed ? colors.successDark : colors.textMuted}>
                  {score === undefined ? 'לא נבדק' : `${score}/4 ${passed ? '✓' : '✗'}`}
                </AppText>
              </Pressable>
            );
          })}
        </Card>

        {/* התוכנית האישית (רק בשאלון הפתיחה) */}
        {onboarding && (
          <Card>
            <AppText variant="subtitle">התוכנית שלכם</AppText>
            <AppText>📍 מתחילים ברמה {chosen}, בלי לחזור על מה שכבר יודעים</AppText>
            {goal && (
              <AppText>
                {goal.emoji} מטרה: {goal.label}
              </AppText>
            )}
            {focus && (
              <AppText>
                {focus.emoji} דגש: {focus.label}
              </AppText>
            )}
            <AppText>⏱️ {onboarding.dailyGoal} תרגילים ביום</AppText>
          </Card>
        )}

        <Button title={`מתחילים ב-${chosen}!`} onPress={() => startAt(chosen)} />
      </Screen>
    );
  }

  // ---------- שאלה ----------
  const question = questions[index];
  return (
    <Screen>
      <View style={styles.topRow}>
        {closeButton}
        <View style={styles.flex}>
          <ProgressBar progress={index / questions.length} />
        </View>
      </View>
      <AppText variant="caption">
        בודקים רמה {level} · שאלה {index + 1} מתוך {questions.length}
      </AppText>

      {/* אותם תרגילים כמו בשיעור, אבל בלי בדיקה ומשוב */}
      <ExerciseView key={question.exercise.id} exercise={question.exercise} checked={false} onAnswerChange={setAnswer} />

      <Button title="הבא" disabled={answer === null} onPress={() => next()} />
      <Button title="לא יודעים" variant="secondary" onPress={() => next(true)} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  emoji: { fontSize: 48, lineHeight: 60 },
  topRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  flex: { flex: 1 },
  levelRow: { flexDirection: 'row', gap: spacing.sm },
  levelChoice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 2,
    borderColor: colors.border,
  },
  levelChoiceOn: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
  recBadge: { backgroundColor: colors.accent, borderRadius: radius.pill, paddingHorizontal: spacing.sm, paddingVertical: 2 },
});
