import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import AppText from '../AppText';
import ChoiceOption, { ChoiceState } from '../ChoiceOption';
import SpeakButton from '../SpeakButton';
import { BLANK, FillExercise } from '../../content/types';
import { colors, englishText, radius, spacing } from '../../theme/theme';

type Props = {
  exercise: FillExercise;
  checked: boolean; // האם כבר לחצו "בדיקה"
  onAnswerChange: (isCorrect: boolean | null) => void;
};

// תרגיל השלמת משפט: המשפט עם מקום ריק, ומתחתיו המילים לבחירה.
// המילה שבוחרים נכנסת למקום הריק, כך שרואים את המשפט המלא.
export default function FillExerciseView({ exercise, checked, onAnswerChange }: Props) {
  const [selected, setSelected] = useState<number | null>(null);
  // התרגום לעברית מסתתר עד שמבקשים אותו (או עד הבדיקה), כי הוא מגלה את המילה החסרה
  const [showHint, setShowHint] = useState(false);

  // מחלקים את המשפט לשני חלקים: לפני המקום הריק ואחריו
  const [before, after = ''] = exercise.sentence.split(BLANK);
  const correctWord = exercise.options[exercise.correctIndex];
  // מה מופיע במקום הריק: אחרי בדיקה תמיד התשובה הנכונה, לפני כן מה שנבחר
  const blankWord = checked ? correctWord : selected !== null ? exercise.options[selected] : '_____';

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

      {/* המשפט: טקסט אחד, והמילה במקום הריק מודגשת בצבע */}
      <View style={styles.sentenceBox}>
        <View style={styles.sentenceRow}>
          <AppText variant="title" style={[englishText, styles.sentence]}>
            {before}
            <AppText
              variant="title"
              color={selected === null && !checked ? colors.textMuted : colors.primary}
              style={styles.blank}
            >
              {blankWord}
            </AppText>
            {after}
          </AppText>
          {/* אחרי הבדיקה אפשר לשמוע את המשפט המלא */}
          {checked && <SpeakButton text={exercise.sentence.replace(BLANK, correctWord)} size={40} />}
        </View>
        {exercise.translation &&
          (checked || showHint ? (
            <AppText variant="caption">{exercise.translation}</AppText>
          ) : (
            <Pressable onPress={() => setShowHint(true)} accessibilityRole="button" hitSlop={8} style={styles.hint}>
              <AppText variant="caption" color={colors.primary}>💡 צריך רמז? להצגת התרגום</AppText>
            </Pressable>
          ))}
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
  sentenceBox: {
    gap: spacing.sm,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  sentenceRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  sentence: { flex: 1 },
  blank: { textDecorationLine: 'underline' },
  hint: { alignSelf: 'flex-start' },
  options: { gap: spacing.sm },
});
