import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import AppText from '../AppText';
import SpeakButton from '../SpeakButton';
import type { WriteExercise } from '../../content/types';
import WriteFeedback from '../WriteFeedback';
import { checkWriting } from '../../services/writing';
import { colors, englishText, fonts, ltrRow, radius, spacing } from '../../theme/theme';

type Props = {
  exercise: WriteExercise;
  checked: boolean; // האם כבר לחצו "בדיקה"
  onAnswerChange: (isCorrect: boolean | null) => void;
};

// תרגיל כתיבה: מקלידים את המשפט באנגלית. אחרי הבדיקה רואים בדיוק איפה הטעות.
export default function WriteExerciseView({ exercise, checked, onAnswerChange }: Props) {
  const [text, setText] = useState('');
  // הרמז מוסתר עד שמבקשים אותו, כדי לנסות קודם לבד
  const [showHint, setShowHint] = useState(false);
  const result = checked && text.trim() ? checkWriting(text, exercise.answers) : null;

  function change(value: string) {
    setText(value);
    onAnswerChange(value.trim() ? checkWriting(value, exercise.answers).correct : null);
  }

  return (
    <>
      <AppText variant="caption">{exercise.prompt}</AppText>
      <View style={styles.card}>
        <AppText variant="title">{exercise.sentence}</AppText>
        {exercise.hint &&
          (showHint || checked ? (
            <AppText variant="caption">💡 רמז: {exercise.hint}</AppText>
          ) : (
            <Pressable onPress={() => setShowHint(true)} accessibilityRole="button" hitSlop={8} style={styles.hint}>
              <AppText variant="caption" color={colors.primary}>💡 צריך רמז?</AppText>
            </Pressable>
          ))}
      </View>

      <TextInput
        value={text}
        maxLength={200}
        onChangeText={change}
        editable={!checked}
        placeholder="Type in English…"
        placeholderTextColor={colors.textMuted}
        // בלי תיקון אוטומטי ובלי אות גדולה אוטומטית: כאן מתרגלים בדיוק את זה
        autoCapitalize="none"
        autoCorrect={false}
        spellCheck={false}
        multiline
        style={[styles.input, englishText, checked && styles.inputDone]}
        accessibilityLabel="התשובה שלכם באנגלית"
      />
      {!checked && <AppText variant="caption">שימו לב לאות גדולה בהתחלה ולסימן בסוף המשפט ✍️</AppText>}

      {result && !result.correct && <WriteFeedback result={result} />}

      {checked && (
        <View style={[{ flexDirection: ltrRow }, styles.answerRow]}>
          <AppText variant="subtitle" color={colors.primary} style={[englishText, styles.flex]}>
            {result?.answer ?? exercise.answers[0]}
          </AppText>
          <SpeakButton text={result?.answer ?? exercise.answers[0]} size={40} />
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  hint: { alignSelf: 'flex-start' },
  card: { gap: spacing.sm, padding: spacing.md, borderRadius: radius.md, backgroundColor: colors.surface },
  input: {
    minHeight: 90,
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 2,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    color: colors.text,
    fontFamily: fonts.regular,
    fontSize: 20,
    textAlignVertical: 'top',
  },
  inputDone: { opacity: 0.8 },
  answerRow: { alignItems: 'center', gap: spacing.sm },
  flex: { flex: 1 },
});
