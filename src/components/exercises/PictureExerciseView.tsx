import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from '../AppText';
import ChoiceOption, { ChoiceState } from '../ChoiceOption';
import type { PictureExercise } from '../../content/types';
import { speakEnglish, stopSpeaking } from '../../services/speech';
import { colors, radius, spacing } from '../../theme/theme';

type Props = {
  exercise: PictureExercise;
  checked: boolean; // האם כבר לחצו "בדיקה"
  onAnswerChange: (isCorrect: boolean | null) => void;
};

// תרגיל תמונה: תמונה גדולה (אימוג'י) ובוחרים את המילה באנגלית.
// אחרי הבדיקה משמיעים את המילה הנכונה, כדי לחבר בין התמונה, המילה והצליל.
export default function PictureExerciseView({ exercise, checked, onAnswerChange }: Props) {
  const [selected, setSelected] = useState<number | null>(null);
  const answer = exercise.options[exercise.correctIndex];

  useEffect(() => {
    if (checked) speakEnglish(answer);
    return () => stopSpeaking();
  }, [checked, answer]);

  function select(i: number) {
    setSelected(i);
    onAnswerChange(i === exercise.correctIndex);
  }

  function getState(i: number): ChoiceState {
    if (!checked) return i === selected ? 'selected' : 'idle';
    if (i === exercise.correctIndex) return 'correct';
    if (i === selected) return 'wrong';
    return 'faded';
  }

  return (
    <>
      <AppText variant="caption">{exercise.prompt}</AppText>

      <View style={styles.picture} accessible accessibilityLabel="תמונה">
        {/* lineHeight גדול מהגופן כדי שהאימוג'י לא ייחתך */}
        <AppText style={styles.emoji}>{exercise.emoji}</AppText>
      </View>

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
  picture: {
    alignSelf: 'center',
    width: 160,
    height: 160,
    borderRadius: radius.lg,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: spacing.sm,
  },
  emoji: { fontSize: 88, lineHeight: 110, textAlign: 'center' },
  options: { gap: spacing.sm },
});
