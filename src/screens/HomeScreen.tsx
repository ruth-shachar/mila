import { StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AppText from '../components/AppText';
import Screen from '../components/Screen';
import Button from '../components/Button';
import Card from '../components/Card';
import ProgressBar from '../components/ProgressBar';
import LessonItem from '../components/LessonItem';
import { getUnit, units } from '../content';
import { currentStreak, doneToday, getLessonStatuses, reviewStats } from '../services/progress';
import { bankSize } from '../services/practice';
import { useLearner } from '../state/LearnerContext';
import { colors, radius, spacing } from '../theme/theme';

// ברכה לפי השעה ביום
function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'בוקר טוב';
  if (hour < 18) return 'צהריים טובים';
  return 'ערב טוב';
}

// מסך הבית: ברכה, רצף ימים, יעד יומי וכפתור להמשך הלמידה.
export default function HomeScreen() {
  // כל הנתונים מגיעים מהזיכרון המשותף, שנשמר במכשיר
  const learner = useLearner();
  const { name, dailyGoal, currentUnitId, completedLessonIds } = learner;
  const streakDays = currentStreak(learner);
  const exercisesToday = doneToday(learner);
  const goalReached = exercisesToday >= dailyGoal;
  const reviewDue = reviewStats(learner).due;

  // היחידה הנוכחית מתוך ספריית התוכן (אם המזהה לא נמצא, לוקחים את הראשונה)
  const unit = getUnit(currentUnitId) ?? units[0];
  // המצב של כל שיעור (סיים / נוכחי / נעול) לפי ההתקדמות של המשתמש
  const statuses = getLessonStatuses(unit, completedLessonIds);
  const doneLessons = unit.lessons.filter((l) => statuses[l.id] === 'done').length;
  // השיעור הנוכחי. אליו מוביל "המשך ללמוד"
  const currentLesson = unit.lessons.find((l) => statuses[l.id] === 'current');

  // navigation = הכלי שמעביר בין מסכים
  const navigation = useNavigation();
  function openLesson(lessonId?: string) {
    if (!lessonId) return;
    navigation.navigate('Lesson', { lessonId });
  }

  return (
    <Screen>
        {/* שורה עליונה: ברכה בצד אחד ותג רצף הימים בצד השני */}
        <View style={styles.header}>
          <View>
            <AppText variant="caption">{getGreeting()} 👋</AppText>
            <AppText variant="title" color={colors.primary}>{name || 'ברוכים הבאים'}</AppText>
          </View>
          <View style={styles.streak}>
            <AppText variant="subtitle" color={colors.onAccent}>🔥 {streakDays}</AppText>
            <AppText variant="caption" color={colors.onAccent}>ימים ברצף</AppText>
          </View>
        </View>

        {/* כרטיס היעד היומי */}
        <Card>
          <AppText variant="subtitle">היעד היומי</AppText>
          <ProgressBar progress={Math.min(exercisesToday / dailyGoal, 1)} />
          <AppText variant="caption">
            {goalReached
              ? 'עמדת ביעד של היום! 🎉'
              : `${exercisesToday} מתוך ${dailyGoal} תרגילים · עוד ${dailyGoal - exercisesToday} ועמדת ביעד`}
          </AppText>
        </Card>

        {/* פותח את השיעור הנוכחי במסך מלא */}
        <Button title="המשך ללמוד" onPress={() => openLesson(currentLesson?.id)} />

        {/* תרגול חופשי: סבבים חדשים מבנק המילים, בלי סוף */}
        <Card>
          <AppText variant="subtitle">🏋️ תרגול חופשי</AppText>
          <AppText variant="caption">
            סבב של 10 תרגילים חדשים בכל פעם, מתוך {bankSize(unit.level).words} מילים ו-
            {bankSize(unit.level).sentences} משפטים. תמיד יש עוד!
          </AppText>
          <Button
            title="לתרגול"
            variant="secondary"
            onPress={() => navigation.navigate('Lesson', { practice: true })}
          />
        </Card>

        {/* תזכורת לחזרה, רק כשיש תרגילים שהגיע זמנם */}
        {reviewDue > 0 && (
          <Card>
            <AppText variant="subtitle">🧠 {reviewDue} תרגילים מחכים לחזרה</AppText>
            <AppText variant="caption">כמה דקות של חזרה עכשיו ישמרו את מה שלמדת בזיכרון.</AppText>
            <Button
              title="לחזרה"
              variant="secondary"
              onPress={() => navigation.navigate('Lesson', { review: true })}
            />
          </Card>
        )}

        {/* היחידה הנוכחית ורשימת השיעורים שלה */}
        <View style={styles.unit}>
          <AppText variant="caption">
            רמה {unit.level} · יחידה {unit.number}
          </AppText>
          <AppText variant="subtitle">{unit.title}</AppText>
          <AppText variant="caption">🎯 בסוף היחידה: {unit.goal}</AppText>
          <AppText variant="caption">
            {doneLessons} מתוך {unit.lessons.length} שיעורים הושלמו
          </AppText>
        </View>
        <View style={styles.lessons}>
          {unit.lessons.map((lesson) => (
            <LessonItem
              key={lesson.id}
              lesson={lesson}
              status={statuses[lesson.id]}
              onPress={() => openLesson(lesson.id)}
            />
          ))}
        </View>

        {/* מבחן מיון: למי שיודע כבר קצת אנגלית */}
        <Card>
          <AppText variant="subtitle">🧭 לא בטוח/ה ברמה?</AppText>
          <AppText variant="caption">
            מבחן קצר של 12 שאלות יתאים לך את הרמה: A1, A2 או B1.
          </AppText>
          <Button
            title="למבחן המיון"
            variant="secondary"
            onPress={() => navigation.navigate('Placement')}
          />
        </Card>
      </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  unit: { gap: 2, marginTop: spacing.sm },
  lessons: { gap: spacing.sm },
  streak: {
    backgroundColor: colors.accent,
    borderRadius: radius.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    alignItems: 'center',
  },
});
