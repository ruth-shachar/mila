import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import AppText from '../AppText';
import SpeakButton from '../SpeakButton';
import type { WriteExercise } from '../../content/types';
import { checkWriting, MarkStatus } from '../../services/writing';
import { colors, englishText, fonts, ltrRow, radius, spacing } from '../../theme/theme';

type Props = {
  exercise: WriteExercise;
  checked: boolean; // האם כבר לחצו "בדיקה"
  onAnswerChange: (isCorrect: boolean | null) => void;
};

// הצבע של כל מילה אחרי הבדיקה: ירוק = נכון, אלמוג = משהו לא נכון
const markColor = (status: MarkStatus) => (status === 'ok' ? colors.successSoft : colors.accentSoft);

// תרגיל כתיבה: מקלידים את המשפט באנגלית. אחרי הבדיקה רואים בדיוק איפה הטעות.
export default function WriteExerciseView({ exercise, checked, onAnswerChange }: Props) {
  const [text, setText] = useState('');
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
        {exercise.hint && <AppText variant="caption">💡 {exercise.hint}</AppText>}
      </View>

      <TextInput
        value={text}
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

      {result && !result.correct && (
        <View style={styles.result}>
          <View style={[{ flexDirection: ltrRow }, styles.marks]}>
            {result.marks.map((m, i) => (
              <View key={i} style={[styles.mark, { backgroundColor: markColor(m.status) }]}>
                <AppText style={englishText}>{m.text}</AppText>
              </View>
            ))}
          </View>
          {result.notes.map((note) => (
            <AppText key={note} variant="caption" color={colors.text}>{note}</AppText>
          ))}
        </View>
      )}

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
  result: { gap: spacing.xs, padding: spacing.md, borderRadius: radius.md, backgroundColor: colors.surface },
  marks: { flexWrap: 'wrap', gap: spacing.xs },
  mark: { paddingHorizontal: spacing.sm, paddingVertical: 2, borderRadius: radius.sm },
  answerRow: { alignItems: 'center', gap: spacing.sm },
  flex: { flex: 1 },
});
