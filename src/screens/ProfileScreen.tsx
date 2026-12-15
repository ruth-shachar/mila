import { StyleSheet, View } from 'react-native';
import AppText from '../components/AppText';
import Screen from '../components/Screen';
import Card from '../components/Card';
import ProgressBar from '../components/ProgressBar';
import WeeklyChart from '../components/WeeklyChart';
import { sampleUser } from '../data/sampleUser';
import { getUnit, units } from '../content';
import { levelInfo } from '../content/levels';
import { useLearner } from '../state/LearnerContext';
import { colors, radius, spacing } from '../theme/theme';

// כרטיס קטן של נתון אחד: אייקון, מספר ותיאור
function Stat({ icon, value, label }: { icon: string; value: number; label: string }) {
  return (
    <Card style={styles.stat}>
      <AppText style={styles.center}>{icon}</AppText>
      <AppText variant="subtitle" style={styles.center}>{value}</AppText>
      <AppText variant="caption" style={styles.center}>{label}</AppText>
    </Card>
  );
}

// מסך הפרופיל: רמה, התקדמות, נתונים וגרף שבועי.
export default function ProfileScreen() {
  const u = sampleUser;
  // הרמה נקבעת לפי היחידה הנוכחית (שמבחן המיון יכול לשנות)
  const { currentUnitId } = useLearner();
  const level = (getUnit(currentUnitId) ?? units[0]).level;
  const info = levelInfo[level];
  const weekTotal = u.weeklyMinutes.reduce((sum, m) => sum + m, 0);

  return (
    <Screen>
        <AppText variant="title" color={colors.primary}>{u.name}</AppText>

        {/* הרמה וההתקדמות לרמה הבאה */}
        <Card>
          <View style={styles.levelRow}>
            <View style={styles.levelBadge}>
              <AppText variant="subtitle" color={colors.onPrimary}>{level}</AppText>
            </View>
            <View style={styles.levelText}>
              <AppText variant="subtitle">רמה {level} · {info.name}</AppText>
              <AppText variant="caption">
                {Math.round(u.levelProgress * 100)}% מהדרך לרמה {info.next}
              </AppText>
            </View>
          </View>
          <ProgressBar progress={u.levelProgress} />
        </Card>

        {/* שלושה נתונים בשורה */}
        <View style={styles.stats}>
          <Stat icon="🔥" value={u.streakDays} label="ימים ברצף" />
          <Stat icon="📚" value={u.wordsLearned} label="מילים" />
          <Stat icon="✅" value={u.lessonsDone} label="שיעורים" />
        </View>

        {/* גרף הפעילות השבועית */}
        <Card>
          <AppText variant="subtitle">הפעילות השבוע</AppText>
          <AppText variant="caption">{weekTotal} דקות למידה השבוע</AppText>
          <WeeklyChart minutes={u.weeklyMinutes} />
        </Card>
      </Screen>
  );
}

const styles = StyleSheet.create({
  levelRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  levelBadge: {
    width: 52,
    height: 52,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  levelText: { flex: 1, gap: 2 },
  stats: { flexDirection: 'row', gap: spacing.sm },
  stat: { flex: 1, alignItems: 'center', gap: 2 },
  center: { textAlign: 'center' },
});
