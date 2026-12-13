import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppText from '../components/AppText';
import Button from '../components/Button';
import ChoiceOption, { ChoiceState } from '../components/ChoiceOption';
import { sampleExercise } from '../data/sampleExercise';
import { colors, radius, spacing } from '../theme/theme';

// מסך השיעור. כרגע: תרגיל בחירה אחד שעובד מתחילתו ועד סופו.
export default function LessonScreen() {
  const exercise = sampleExercise;

  // selected = איזו תשובה נבחרה (null = עוד לא נבחרה)
  // checked = האם כבר לחצו "בדיקה"
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);

  const isCorrect = selected === exercise.correctIndex;

  // מחשבים את המצב של כל תשובה לפי מה שקרה עד עכשיו
  function getState(index: number): ChoiceState {
    if (!checked) return index === selected ? 'selected' : 'idle';
    if (index === exercise.correctIndex) return 'correct'; // אחרי בדיקה תמיד מראים את הנכונה
    if (index === selected) return 'wrong';
    return 'faded';
  }

  function reset() {
    setSelected(null);
    setChecked(false);
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* השאלה */}
        <View style={styles.question}>
          <AppText variant="caption">{exercise.prompt}</AppText>
          <AppText variant="title" color={colors.primary}>{exercise.word}</AppText>
        </View>

        {/* התשובות. אחרי הבדיקה אי אפשר לשנות בחירה */}
        <View style={styles.options}>
          {exercise.options.map((option, index) => (
            <ChoiceOption
              key={option}
              label={option}
              state={getState(index)}
              disabled={checked}
              onPress={() => setSelected(index)}
            />
          ))}
        </View>

        {/* משוב אחרי הבדיקה */}
        {checked && (
          <View style={[styles.feedback, isCorrect ? styles.feedbackCorrect : styles.feedbackWrong]}>
            <AppText variant="subtitle">{isCorrect ? 'כל הכבוד! 🎉' : 'כמעט! 💪'}</AppText>
            <AppText>
              {isCorrect
                ? `${exercise.word} = ${exercise.options[exercise.correctIndex]}`
                : `התשובה הנכונה: ${exercise.options[exercise.correctIndex]}`}
            </AppText>
          </View>
        )}

        {/* לפני הבדיקה: "בדיקה" (פעיל רק אחרי שבחרו). אחרי: "נסו שוב" */}
        {checked ? (
          <Button title="נסו שוב" variant="secondary" onPress={reset} />
        ) : (
          <Button title="בדיקה" disabled={selected === null} onPress={() => setChecked(true)} />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, gap: spacing.lg },
  question: { gap: spacing.xs },
  options: { gap: spacing.sm },
  feedback: { padding: spacing.md, borderRadius: radius.md, gap: spacing.xs },
  feedbackCorrect: { backgroundColor: colors.successSoft },
  feedbackWrong: { backgroundColor: colors.accentSoft },
});
