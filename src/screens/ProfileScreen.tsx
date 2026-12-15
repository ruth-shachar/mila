import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { StyleSheet, View } from 'react-native';
import AppText from '../components/AppText';
import Button from '../components/Button';
import Screen from '../components/Screen';
import Card from '../components/Card';
import ProgressBar from '../components/ProgressBar';
import WeeklyChart from '../components/WeeklyChart';
import { getUnit, units } from '../content';
import { currentStreak, levelProgress } from '../services/progress';
import { thisWeekKeys } from '../services/dates';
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
  const learner = useLearner();
  // הרמה נקבעת לפי היחידה הנוכחית
  const level = (getUnit(learner.currentUnitId) ?? units[0]).level;
  const info = levelInfo[level];
  const progress = levelProgress(learner);

  // דקות למידה בכל יום בשבוע הנוכחי (מעגלים למעלה, כדי שגם 20 שניות ייראו בגרף)
  const weeklyMinutes = thisWeekKeys().map((day) =>
    Math.ceil((learner.activity[day]?.seconds ?? 0) / 60),
  );
  const weekTotal = weeklyMinutes.reduce((sum, m) => sum + m, 0);

  // איפוס: לחיצה ראשונה שואלת "בטוח/ה?", לחיצה שנייה מאפסת
  const [confirmReset, setConfirmReset] = useState(false);
  const navigation = useNavigation();

  return (
    <Screen>
        <AppText variant="title" color={colors.primary}>{learner.name || 'הפרופיל שלי'}</AppText>

        {/* הרמה וההתקדמות לרמה הבאה */}
        <Card>
          <View style={styles.levelRow}>
            <View style={styles.levelBadge}>
              <AppText variant="subtitle" color={colors.onPrimary}>{level}</AppText>
            </View>
            <View style={styles.levelText}>
              <AppText variant="subtitle">רמה {level} · {info.name}</AppText>
              <AppText variant="caption">
                {Math.round(progress * 100)}% מהשיעורים ברמה {level} הושלמו
              </AppText>
            </View>
          </View>
          <ProgressBar progress={progress} />
        </Card>

        {/* שלושה נתונים בשורה */}
        <View style={styles.stats}>
          <Stat icon="🔥" value={currentStreak(learner)} label="ימים ברצף" />
          <Stat icon="✅" value={learner.completedLessonIds.length} label="שיעורים" />
          <Stat icon="🎯" value={learner.totalExercises} label="תרגילים" />
        </View>

        {/* גרף הפעילות השבועית */}
        <Card>
          <AppText variant="subtitle">הפעילות השבוע</AppText>
          <AppText variant="caption">{weekTotal} דקות למידה השבוע</AppText>
          <WeeklyChart minutes={weeklyMinutes} />
        </Card>

        {/* מבחן מיון: למי שמרגיש/ה שהרמה לא מתאימה */}
        <Card>
          <AppText variant="subtitle">🧭 הרמה לא מתאימה?</AppText>
          <AppText variant="caption">
            מבחן קצר של 12 שאלות יתאים לך את הרמה: A1, A2 או B1.
          </AppText>
          <Button
            title="למבחן המיון"
            variant="secondary"
            onPress={() => navigation.navigate('Placement')}
          />
        </Card>

        {/* איפוס כל ההתקדמות (חוזרים למסך הפתיחה) */}
        <Button
          title={confirmReset ? 'בטוח/ה? לחצו שוב כדי למחוק הכול' : 'איפוס ההתקדמות'}
          variant="secondary"
          onPress={() => (confirmReset ? learner.resetProgress() : setConfirmReset(true))}
        />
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
