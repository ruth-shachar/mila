import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import AppText from '../components/AppText';
import Screen from '../components/Screen';
import Button from '../components/Button';
import ChoiceOption, { ChoiceState } from '../components/ChoiceOption';
import ProgressBar from '../components/ProgressBar';
import { getLesson } from '../content';
import type { RootStackParamList } from '../navigation/types';
import { colors, radius, spacing } from '../theme/theme';

// מסך השיעור: עוברים על התרגילים אחד אחרי השני, ובסוף מסך סיום.
export default function LessonScreen() {
  const navigation = useNavigation();
  // route.params = הפרטים שמסך הבית שלח כשפתח את השיעור (כאן: lessonId)
  const route = useRoute<RouteProp<RootStackParamList, 'Lesson'>>();
  const lesson = getLesson(route.params.lessonId);

  // index = באיזה תרגיל אנחנו (מתחיל מ-0)
  // selected = איזו תשובה נבחרה (null = עוד לא נבחרה)
  // checked = האם כבר לחצו "בדיקה" בתרגיל הנוכחי
  // correctCount = כמה תשובות נכונות היו עד עכשיו
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);

  // ---------- שיעור שעוד לא כתבנו ----------
  // (חייב לבוא אחרי ה-useState: React דורש שה-hooks ירוצו תמיד, באותו סדר)
  if (!lesson) {
    return (
      <Screen scroll={false} contentStyle={styles.finish}>
        <AppText style={styles.finishEmoji}>🛠️</AppText>
        <AppText variant="title" color={colors.primary} style={styles.center}>
          השיעור הזה בדרך
        </AppText>
        <AppText variant="caption" style={styles.center}>
          אנחנו עדיין כותבים אותו. בינתיים אפשר לתרגל שיעור אחר.
        </AppText>
        <View style={styles.finishButtons}>
          <Button title="לחזרה לבית" onPress={() => navigation.goBack()} />
        </View>
      </Screen>
    );
  }

  const total = lesson.exercises.length;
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
      <Screen scroll={false} contentStyle={styles.finish}>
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
      </Screen>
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
    <Screen>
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
      </Screen>
  );
}

const styles = StyleSheet.create({
  top: { gap: spacing.xs },
  question: { gap: spacing.xs },
  options: { gap: spacing.sm },
  feedback: { padding: spacing.md, borderRadius: radius.md, gap: spacing.xs },
  feedbackCorrect: { backgroundColor: colors.successSoft },
  feedbackWrong: { backgroundColor: colors.accentSoft },
  finish: { justifyContent: 'center', gap: spacing.md },
  // lineHeight חייב להיות גדול מגודל האימוג'י, אחרת בטלפון הוא נחתך
  finishEmoji: { fontSize: 64, lineHeight: 80, textAlign: 'center' },
  center: { textAlign: 'center' },
  finishButtons: { marginTop: spacing.md, gap: spacing.sm },
  topRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  bar: { flex: 1 },
});
