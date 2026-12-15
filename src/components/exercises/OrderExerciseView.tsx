import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import AppText from '../AppText';
import type { OrderExercise } from '../../content/types';
import { colors, ltrRow, radius, spacing } from '../../theme/theme';

type Props = {
  exercise: OrderExercise;
  checked: boolean; // האם כבר לחצו "בדיקה"
  onAnswerChange: (isCorrect: boolean | null) => void;
};

// מילה אחת במאגר. id שונה לכל מילה, גם אם אותה מילה מופיעה פעמיים.
type Word = { id: number; text: string };

// מערבב רשימה (אלגוריתם Fisher-Yates): עוברים מהסוף להתחלה ומחליפים כל פריט עם פריט אקראי.
function shuffle<T>(items: T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

// בונה את מאגר המילים המעורבב, ומוודא שהוא לא יצא במקרה בסדר הנכון.
function makeBank(exercise: OrderExercise): Word[] {
  const words = [...exercise.answer, ...(exercise.extras ?? [])];
  const correct = exercise.answer.join(' ');
  let mixed = shuffle(words);
  for (let tries = 0; tries < 10 && mixed.join(' ').startsWith(correct); tries++) {
    mixed = shuffle(words);
  }
  return mixed.map((text, id) => ({ id, text }));
}

// תרגיל בניית משפט: לוחצים על מילים מהמאגר והן עולות לשורת התשובה.
// לחיצה על מילה בשורת התשובה מחזירה אותה למאגר.
export default function OrderExerciseView({ exercise, checked, onAnswerChange }: Props) {
  // המאגר נבנה פעם אחת, כשהתרגיל עולה (לכן הפונקציה בתוך useState)
  const [bank] = useState(() => makeBank(exercise));
  // המזהים של המילים שנבחרו, לפי הסדר שבו לחצו עליהן
  const [picked, setPicked] = useState<number[]>([]);

  // מעדכנים את הבחירה ומדווחים למסך השיעור אם המשפט נכון
  function update(next: number[]) {
    setPicked(next);
    if (next.length === 0) {
      onAnswerChange(null); // עוד לא בחרו כלום: כפתור "בדיקה" כבוי
      return;
    }
    const built = next.map((id) => bank[id].text).join(' ');
    onAnswerChange(built === exercise.answer.join(' '));
  }

  const isCorrect = picked.map((id) => bank[id].text).join(' ') === exercise.answer.join(' ');
  // אחרי בדיקה: מסגרת ירוקה או אלמוג סביב שורת התשובה
  const answerBoxStyle = checked
    ? isCorrect
      ? styles.answerCorrect
      : styles.answerWrong
    : null;

  return (
    <>
      {/* השאלה */}
      <View style={styles.question}>
        <AppText variant="caption">{exercise.prompt}</AppText>
        <AppText variant="title" color={colors.primary}>{exercise.sentence}</AppText>
      </View>

      {/* שורת התשובה: המילים שנבחרו, משמאל לימין כמו באנגלית */}
      <View style={[styles.answerBox, answerBoxStyle]}>
        {picked.length === 0 && (
          <AppText variant="caption" style={styles.hint}>לחצו על המילים לפי הסדר</AppText>
        )}
        {picked.map((id) => (
          <WordChip
            key={id}
            text={bank[id].text}
            disabled={checked}
            onPress={() => update(picked.filter((p) => p !== id))}
          />
        ))}
      </View>

      {/* מאגר המילים. מילה שכבר נבחרה משאירה "חור" כדי שהשאר לא יזוזו */}
      <View style={styles.bank}>
        {bank.map((word) =>
          picked.includes(word.id) ? (
            <View key={word.id} style={[styles.chip, styles.chipUsed]}>
              <AppText variant="subtitle" style={styles.hidden}>{word.text}</AppText>
            </View>
          ) : (
            <WordChip
              key={word.id}
              text={word.text}
              disabled={checked}
              onPress={() => update([...picked, word.id])}
            />
          ),
        )}
      </View>
    </>
  );
}

// כפתור של מילה אחת
function WordChip({ text, onPress, disabled }: { text: string; onPress: () => void; disabled: boolean }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      style={({ pressed }) => [styles.chip, pressed && styles.pressed]}
    >
      <AppText variant="subtitle">{text}</AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  question: { gap: spacing.xs },
  // ltrRow = המילים מסודרות משמאל לימין, גם כשכל האפליקציה בעברית
  answerBox: {
    flexDirection: ltrRow,
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: spacing.sm,
    minHeight: 72,
    padding: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 2,
    borderColor: colors.border,
    borderStyle: 'dashed',
  },
  answerCorrect: { borderColor: colors.success, borderStyle: 'solid', backgroundColor: colors.successSoft },
  answerWrong: { borderColor: colors.accent, borderStyle: 'solid', backgroundColor: colors.accentSoft },
  hint: { flex: 1, textAlign: 'center' },
  bank: {
    flexDirection: ltrRow,
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  chip: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    borderWidth: 2,
    borderBottomWidth: 4, // "עובי" קטן מלמטה, שייראה כמו כפתור שאפשר ללחוץ
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  chipUsed: { backgroundColor: colors.border, borderColor: colors.border },
  hidden: { opacity: 0 },
  pressed: { opacity: 0.7 },
});
