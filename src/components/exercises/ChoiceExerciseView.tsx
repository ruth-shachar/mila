import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from '../AppText';
import ChoiceOption, { ChoiceState } from '../ChoiceOption';
import SpeakButton from '../SpeakButton';
import type { ChoiceExercise } from '../../content/types';
import { colors, spacing } from '../../theme/theme';

// האם יש בטקסט אותיות באנגלית (ואז יש מה להשמיע)
const hasEnglish = (text: string) => /[a-zA-Z]/.test(text);

type Props = {
  exercise: ChoiceExercise;
  checked: boolean; // האם כבר לחצו "בדיקה"
  // מודיעים למסך השיעור מה המצב: true = נכון, false = לא נכון, null = עוד לא ענו
  onAnswerChange: (isCorrect: boolean | null) => void;
};

// תרגיל בחירה: השאלה ו-4 תשובות. מסך השיעור אחראי על הכפתורים והמשוב.
export default function ChoiceExerciseView({ exercise, checked, onAnswerChange }: Props) {
  // איזו תשובה נבחרה (null = עוד לא נבחרה)
  const [selected, setSelected] = useState<number | null>(null);

  function select(i: number) {
    setSelected(i);
    onAnswerChange(i === exercise.correctIndex);
  }

  // מחשבים את המצב של כל תשובה לפי מה שקרה עד עכשיו
  function getState(i: number): ChoiceState {
    if (!checked) return i === selected ? 'selected' : 'idle';
    if (i === exercise.correctIndex) return 'correct'; // אחרי בדיקה תמיד מראים את הנכונה
    if (i === selected) return 'wrong';
    return 'faded';
  }

  return (
    <>
      {/* השאלה */}
      <View style={styles.question}>
        <AppText variant="caption">{exercise.prompt}</AppText>
        <View style={styles.wordRow}>
          <AppText variant="title" color={colors.primary}>{exercise.word}</AppText>
          {/* כפתור רמקול, רק כשהמילה באנגלית */}
          {hasEnglish(exercise.word) && <SpeakButton text={exercise.word} size={44} />}
        </View>
      </View>

      {/* התשובות. אחרי הבדיקה אי אפשר לשנות בחירה */}
      <View style={styles.options}>
        {exercise.options.map((option, i) => (
          <ChoiceOption
            key={i}
            label={option}
            state={getState(i)}
            disabled={checked}
            onPress={() => select(i)}
          />
        ))}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  question: { gap: spacing.xs },
  wordRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  options: { gap: spacing.sm },
});
