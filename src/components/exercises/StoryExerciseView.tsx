import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import AppText from '../AppText';
import ChoiceOption, { ChoiceState } from '../ChoiceOption';
import SpeakButton from '../SpeakButton';
import TapText from '../TapText';
import type { StoryExercise } from '../../content/types';
import { stopSpeaking } from '../../services/speech';
import { colors, englishText, radius, spacing } from '../../theme/theme';

type Props = {
  exercise: StoryExercise;
  checked: boolean;
  onAnswerChange: (isCorrect: boolean | null) => void;
  onInput?: () => void; // נבחר/הוזן משהו שעוד לא שלם (בשביל אישור יציאה)
};

// תרגיל סיפור: הסיפור בכרטיס (עם השמעה ותרגום), ומתחתיו שאלות הבנה.
// "בדיקה" נדלק כשעונים על כל השאלות. "נכון" = כל התשובות נכונות.
export default function StoryExerciseView({ exercise, checked, onAnswerChange, onInput }: Props) {
  const [showTranslation, setShowTranslation] = useState(false);
  // התשובה שנבחרה לכל שאלה (null = עוד לא ענו עליה)
  const [answers, setAnswers] = useState<(number | null)[]>(() =>
    exercise.questions.map(() => null),
  );

  // עוצרים את ההקראה כשיוצאים מהתרגיל
  useEffect(() => () => stopSpeaking(), []);

  function select(q: number, option: number) {
    const next = [...answers];
    next[q] = option;
    setAnswers(next);
    onInput?.();
    const allAnswered = next.every((a) => a !== null);
    const allCorrect = next.every((a, i) => a === exercise.questions[i].correctIndex);
    onAnswerChange(allAnswered ? allCorrect : null);
  }

  function getState(q: number, option: number): ChoiceState {
    const chosen = answers[q];
    if (!checked) return option === chosen ? 'selected' : 'idle';
    if (option === exercise.questions[q].correctIndex) return 'correct';
    if (option === chosen) return 'wrong';
    return 'faded';
  }

  return (
    <>
      <AppText variant="caption">{exercise.prompt}</AppText>

      {/* כרטיס הסיפור */}
      <View style={styles.card}>
        <View style={styles.header}>
          <AppText variant="subtitle" style={[englishText, styles.title]}>{exercise.title}</AppText>
          <SpeakButton text={exercise.text} size={44} />
          <SpeakButton text={exercise.text} slow size={44} />
        </View>
        {/* לחיצה על מילה מציגה תרגום */}
        <TapText text={exercise.text} style={styles.text} />
        <AppText variant="caption">👆 לחצו על מילה כדי לראות תרגום</AppText>
        {exercise.translation && (
          <>
            <Pressable onPress={() => setShowTranslation(!showTranslation)} accessibilityRole="button">
              <AppText variant="caption" color={colors.primary}>
                {showTranslation ? 'הסתרת התרגום ▲' : 'הצגת תרגום ▼'}
              </AppText>
            </Pressable>
            {showTranslation && <AppText variant="caption">{exercise.translation}</AppText>}
          </>
        )}
      </View>

      {/* שאלות ההבנה */}
      {exercise.questions.map((question, q) => (
        <View key={q} style={styles.question}>
          <AppText variant="subtitle">
            {q + 1}. {question.question}
          </AppText>
          {question.options.map((option, i) => (
            <ChoiceOption
              key={i}
              label={option}
              state={getState(q, i)}
              disabled={checked}
              onPress={() => select(q, i)}
            />
          ))}
        </View>
      ))}
    </>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.sm,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  title: { flex: 1 },
  text: { lineHeight: 26 },
  question: { gap: spacing.sm, marginTop: spacing.sm },
});
