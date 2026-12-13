import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import AppText from '../components/AppText';
import Button from '../components/Button';
import Card from '../components/Card';
import ProgressBar from '../components/ProgressBar';
import LessonItem from '../components/LessonItem';
import { sampleUser } from '../data/sampleUser';
import { sampleUnit } from '../data/sampleUnit';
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
  const { name, streakDays, dailyGoal, doneToday } = sampleUser;
  const goalReached = doneToday >= dailyGoal;
  // כמה שיעורים ביחידה כבר הושלמו
  const doneLessons = sampleUnit.lessons.filter((l) => l.status === 'done').length;
  // השיעור שמסומן כנוכחי. אליו מוביל "המשך ללמוד"
  const currentLesson = sampleUnit.lessons.find((l) => l.status === 'current');

  // navigation = הכלי שמעביר בין מסכים
  const navigation = useNavigation();
  function openLesson(lessonId?: string) {
    if (!lessonId) return;
    navigation.navigate('Lesson', { lessonId });
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* שורה עליונה: ברכה בצד אחד ותג רצף הימים בצד השני */}
        <View style={styles.header}>
          <View>
            <AppText variant="caption">{getGreeting()} 👋</AppText>
            <AppText variant="title" color={colors.primary}>{name}</AppText>
          </View>
          <View style={styles.streak}>
            <AppText variant="subtitle" color={colors.onAccent}>🔥 {streakDays}</AppText>
            <AppText variant="caption" color={colors.onAccent}>ימים ברצף</AppText>
          </View>
        </View>

        {/* כרטיס היעד היומי */}
        <Card>
          <AppText variant="subtitle">היעד היומי</AppText>
          <ProgressBar progress={doneToday / dailyGoal} />
          <AppText variant="caption">
            {goalReached
              ? 'עמדת ביעד של היום! 🎉'
              : `${doneToday} מתוך ${dailyGoal} תרגילים · עוד ${dailyGoal - doneToday} ועמדת ביעד`}
          </AppText>
        </Card>

        {/* פותח את השיעור הנוכחי במסך מלא */}
        <Button title="המשך ללמוד" onPress={() => openLesson(currentLesson?.id)} />

        {/* היחידה הנוכחית ורשימת השיעורים שלה */}
        <View style={styles.unit}>
          <AppText variant="caption">יחידה {sampleUnit.number}</AppText>
          <AppText variant="subtitle">{sampleUnit.title}</AppText>
          <AppText variant="caption">
            {doneLessons} מתוך {sampleUnit.lessons.length} שיעורים הושלמו
          </AppText>
        </View>
        <View style={styles.lessons}>
          {sampleUnit.lessons.map((lesson) => (
            <LessonItem key={lesson.id} lesson={lesson} onPress={() => openLesson(lesson.id)} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, gap: spacing.lg },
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
