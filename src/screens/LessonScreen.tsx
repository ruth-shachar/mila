import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import AppText from '../components/AppText';
import Button from '../components/Button';
import ChoiceOption, { ChoiceState } from '../components/ChoiceOption';
import ProgressBar from '../components/ProgressBar';
import { sampleLesson } from '../data/sampleLesson';
import { colors, radius, spacing } from '../theme/theme';

// מסך השיעור: עוברים על התרגילים אחד אחרי השני, ובסוף מסך סיום.
export default function LessonScreen() {
  const navigation = useNavigation();
  // בינתיים יש רק שיעור דוגמה אחד, אז כל שיעור פותח אותו.
  // בשלב 2 נטען את השיעור לפי route.params.lessonId.
  const lesson = sampleLesson;
  const total = lesson.exercises.length;

  // index = באיזה תרגיל אנחנו (מתחיל מ-0)
  // selected = איזו תשובה נבחרה (null = עוד לא נבחרה)
  // checked = האם כבר לחצו "בדיקה" בתרגיל הנוכחי
  // correctCount = כמה תשובות נכונות היו עד עכשיו
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);

  const finished = index >= total;

  // מתחילים את השיעור מההתחלה
  function restart() {
    setIndex(0);
    setSelected(null);
    setChecked(false);
    setCorrectCount(0);
  }

  // ---------- מסך סיום ----------
  if (finished) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.finish}>
          <AppText style={styles.finishEmoji}>🎉</AppText>
          <AppText variant="title" color={colors.primary} style={styles.center}>
            סיימת את השיעור!
          </AppText>
          <AppText variant="subtitle" style={styles.center}>
            {correctCount} מתוך {total} תשובות נכונות
          </AppText>
          <AppText variant="caption" style={styles.center}>
            {correctCount === total ? 'מושלם! אף טעות 🌟' : 'כל תרגול מקרב אותך. ממשיכים!'}
          </AppText>
          <View style={styles.finishButtons}>
            <Button title="לחזרה לבית" onPress={() => navigation.goBack()} />
            <Button title="לתרגל שוב" variant="secondary" onPress={restart} />
          </View>
        </View>
      </SafeAreaView>
    );
  }

  // ---------- תרגיל ----------
  const exercise = lesson.exercises[index];
  const isCorrect = selected === exercise.correctIndex;

  // מחשבים את המצב של כל תשובה לפי מה שקרה עד עכשיו
  function getState(i: number): ChoiceState {
    if (!checked) return i === selected ? 'selected' : 'idle';
    if (i === exercise.correctIndex) return 'correct'; // אחרי בדיקה תמיד מראים את הנכונה
    if (i === selected) return 'wrong';
    return 'faded';
  }

  function check() {
    setChecked(true);
    if (isCorrect) setCorrectCount(correctCount + 1);
  }

  // עוברים לתרגיל הבא ומנקים את הבחירה
  function next() {
    setIndex(index + 1);
    setSelected(null);
    setChecked(false);
  }

  // הפס מתמלא כשמסיימים כל תרגיל (אחרי הבדיקה)
  const progress = (index + (checked ? 1 : 0)) / total;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* כפתור יציאה, פס התקדמות ומספר התרגיל */}
        <View style={styles.top}>
          <View style={styles.topRow}>
            <Pressable
              onPress={() => navigation.goBack()}
              accessibilityRole="button"
              accessibilityLabel="יציאה מהשיעור"
              hitSlop={12}
            >
              <AppText variant="subtitle" color={colors.textMuted}>✕</AppText>
            </Pressable>
            <View style={styles.bar}>
              <ProgressBar progress={progress} />
            </View>
          </View>
          <AppText variant="caption">
            {lesson.title} · תרגיל {index + 1} מתוך {total}
          </AppText>
        </View>

        {/* השאלה */}
        <View style={styles.question}>
          <AppText variant="caption">{exercise.prompt}</AppText>
          <AppText variant="title" color={colors.primary}>{exercise.word}</AppText>
        </View>

        {/* התשובות. אחרי הבדיקה אי אפשר לשנות בחירה */}
        <View style={styles.options}>
          {exercise.options.map((option, i) => (
            <ChoiceOption
              key={`${exercise.id}-${i}`}
              label={option}
              state={getState(i)}
              disabled={checked}
              onPress={() => setSelected(i)}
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

        {/* לפני הבדיקה: "בדיקה" (פעיל רק אחרי שבחרו). אחרי: "המשך" */}
        {checked ? (
          <Button title={index + 1 === total ? 'לסיום השיעור' : 'המשך'} onPress={next} />
        ) : (
          <Button title="בדיקה" disabled={selected === null} onPress={check} />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, gap: spacing.lg },
  top: { gap: spacing.xs },
  question: { gap: spacing.xs },
  options: { gap: spacing.sm },
  feedback: { padding: spacing.md, borderRadius: radius.md, gap: spacing.xs },
  feedbackCorrect: { backgroundColor: colors.successSoft },
  feedbackWrong: { backgroundColor: colors.accentSoft },
  finish: { flex: 1, justifyContent: 'center', padding: spacing.lg, gap: spacing.md },
  finishEmoji: { fontSize: 64, textAlign: 'center' },
  center: { textAlign: 'center' },
  finishButtons: { marginTop: spacing.md, gap: spacing.sm },
  topRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  bar: { flex: 1 },
});
