import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppText from '../components/AppText';
import Button from '../components/Button';
import Card from '../components/Card';
import ProgressBar from '../components/ProgressBar';
import { sampleUser } from '../data/sampleUser';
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

        <Button title="המשך ללמוד" />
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
  streak: {
    backgroundColor: colors.accent,
    borderRadius: radius.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    alignItems: 'center',
  },
});
