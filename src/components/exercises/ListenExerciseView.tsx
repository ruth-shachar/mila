import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from '../AppText';
import ChoiceOption, { ChoiceState } from '../ChoiceOption';
import SpeakButton from '../SpeakButton';
import type { ListenExercise } from '../../content/types';
import { speakEnglish, stopSpeaking } from '../../services/speech';
import { spacing } from '../../theme/theme';

type Props = {
  exercise: ListenExercise;
  checked: boolean; // האם כבר לחצו "בדיקה"
  onAnswerChange: (isCorrect: boolean | null) => void;
};

// תרגיל האזנה: כפתור רמקול גדול (ועוד אחד איטי), ומתחתיו התשובות.
export default function ListenExerciseView({ exercise, checked, onAnswerChange }: Props) {
  const [selected, setSelected] = useState<number | null>(null);

  // משמיעים פעם אחת אוטומטית כשהתרגיל עולה.
  // ה-return רץ כשהתרגיל יורד מהמסך: עוצרים את הקול כדי שלא ימשיך לדבר.
  useEffect(() => {
    speakEnglish(exercise.audio);
    return () => stopSpeaking();
  }, [exercise.audio]);

  function select(i: number) {
    setSelected(i);
    onAnswerChange(i === exercise.correctIndex);
  }

  // אותו היגיון כמו בתרגיל בחירה רגיל
  function getState(i: number): ChoiceState {
    if (!checked) return i === selected ? 'selected' : 'idle';
    if (i === exercise.correctIndex) return 'correct';
    if (i === selected) return 'wrong';
    return 'faded';
  }

  return (
    <>
      <AppText variant="caption">{exercise.prompt}</AppText>

      {/* רמקול רגיל גדול, ולידו רמקול איטי */}
      <View style={styles.speakers}>
        <SpeakButton text={exercise.audio} size={96} />
        <SpeakButton text={exercise.audio} slow size={64} />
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
  speakers: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-end',
    gap: spacing.md,
    marginVertical: spacing.sm,
  },
  options: { gap: spacing.sm },
});
