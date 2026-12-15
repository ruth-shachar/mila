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
import { getFirstUnitOfLevel } from '../content';
import { levelInfo } from '../content/levels';
import { getPlacementLevel, placementQuestions } from '../content/placement';
import type { Level } from '../content/types';
import { useLearner } from '../state/LearnerContext';
import { colors, spacing } from '../theme/theme';

// מבחן מיון: פתיחה ← 12 שאלות (בלי משוב באמצע) ← תוצאה.
export default function PlacementScreen() {
  const navigation = useNavigation();
  const { onboarded, setCurrentUnitId, finishOnboarding } = useLearner();
  // אם הגענו ממסך הפתיחה, יש כאן את השם שהוקלד שם
  const route = useRoute<RouteProp<RootStackParamList, 'Placement'>>();
  const onboardingName = route.params?.onboardingName;

  // stage = באיזה חלק של המבחן אנחנו. ממסך הפתיחה מדלגים ישר לשאלות.
  const [stage, setStage] = useState<'intro' | 'test' | 'result'>(
    onboardingName !== undefined ? 'test' : 'intro',
  );
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState<boolean | null>(null);
  // כמה תשובות נכונות בכל רמה
  const [correctByLevel, setCorrectByLevel] = useState<Record<Level, number>>({ A1: 0, A2: 0, B1: 0 });

  const total = placementQuestions.length;
  const level = getPlacementLevel(correctByLevel);

  // מתחילים ללמוד מהיחידה הראשונה ברמה שנבחרה.
  // בפעם הראשונה: מסיימים את הפתיחה, והאפליקציה עוברת לבד למסך הבית.
  // אחרת: מעדכנים את היחידה וחוזרים למסך הבית.
  function startAt(chosen: Level) {
    const unitId = getFirstUnitOfLevel(chosen).id;
    if (!onboarded) {
      finishOnboarding(onboardingName ?? '', unitId);
      return;
    }
    setCurrentUnitId(unitId);
    navigation.goBack();
  }

  // עוברים לשאלה הבאה. skipped = לחצו "לא יודע/ת" (נחשב כטעות)
  function next(skipped = false) {
    const question = placementQuestions[index];
    if (!skipped && answer === true) {
      setCorrectByLevel({ ...correctByLevel, [question.level]: correctByLevel[question.level] + 1 });
    }
    setAnswer(null);
    if (index + 1 >= total) setStage('result');
    else setIndex(index + 1);
  }

  const closeButton = (
    <Pressable
      onPress={() => navigation.goBack()}
      accessibilityRole="button"
      accessibilityLabel="סגירה"
      hitSlop={12}
    >
      <AppText variant="subtitle" color={colors.textMuted}>✕</AppText>
    </Pressable>
  );

  // ---------- פתיחה ----------
  if (stage === 'intro') {
    return (
      <Screen>
        {closeButton}
        <AppText style={styles.emoji}>🧭</AppText>
        <AppText variant="title" color={colors.primary}>מאיפה מתחילים?</AppText>
        <AppText>
          אם יש לך כבר קצת אנגלית, מבחן קצר של 12 שאלות יתאים לך את הרמה, כדי שלא תשתעממ/י
          בדברים שכבר יודעים.
        </AppText>
        <Button title="יש לי בסיס, בואו נבדוק" onPress={() => setStage('test')} />
        <Button title="מתחילים מאפס" variant="secondary" onPress={() => startAt('A1')} />
      </Screen>
    );
  }

  // ---------- תוצאה ----------
  if (stage === 'result') {
    const info = levelInfo[level];
    return (
      <Screen>
        <AppText style={styles.emoji}>🎯</AppText>
        <AppText variant="caption">הרמה המומלצת בשבילך</AppText>
        <AppText variant="title" color={colors.primary}>
          {level} · {info.name}
        </AppText>
        <Card>
          <AppText>{info.description}</AppText>
          <AppText variant="caption">
            תשובות נכונות: A1 {correctByLevel.A1}/4 · A2 {correctByLevel.A2}/4 · B1 {correctByLevel.B1}/4
          </AppText>
        </Card>
        <Button title={`מתחילים ב-${level}!`} onPress={() => startAt(level)} />
        {level !== 'A1' && (
          <Button title="אני מעדיף/ה להתחיל מ-A1" variant="secondary" onPress={() => startAt('A1')} />
        )}
      </Screen>
    );
  }

  // ---------- שאלה ----------
  const question = placementQuestions[index];
  return (
    <Screen>
      <View style={styles.topRow}>
        {closeButton}
        <View style={styles.bar}>
          <ProgressBar progress={index / total} />
        </View>
      </View>
      <AppText variant="caption">
        מבחן מיון · שאלה {index + 1} מתוך {total}
      </AppText>

      {/* אותם תרגילים כמו בשיעור, אבל בלי בדיקה ומשוב */}
      <ExerciseView
        key={question.exercise.id}
        exercise={question.exercise}
        checked={false}
        onAnswerChange={setAnswer}
      />

      <Button title="הבא" disabled={answer === null} onPress={() => next()} />
      <Button title="לא יודע/ת" variant="secondary" onPress={() => next(true)} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  emoji: { fontSize: 48, lineHeight: 60 },
  topRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  bar: { flex: 1 },
});
