import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { Modal, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import AppText from '../components/AppText';
import Button from '../components/Button';
import Screen from '../components/Screen';
import Card from '../components/Card';
import ProgressBar from '../components/ProgressBar';
import WeeklyChart from '../components/WeeklyChart';
import { focusOptions, goalOptions } from '../content/preferences';
import { currentStreak, FREEZE_EVERY, levelProgress, MAX_FREEZES } from '../services/progress';
import { thisWeekKeys } from '../services/dates';
import { levelInfo } from '../content/levels';
import { useLearner } from '../state/LearnerContext';
import { achievements, isUnlocked } from '../services/achievements';
import { certificateStatus } from '../services/certificates';
import ActivityCalendar from '../components/ActivityCalendar';
import WeekSummary from '../components/WeekSummary';
import WeakPointsCard from '../components/WeakPointsCard';
import PlacementHistoryCard from '../components/PlacementHistoryCard';
import { LEVELS } from '../content/types';
import { colors, radius, spacing, WIDE_BREAKPOINT } from '../theme/theme';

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
  const level = learner.level;
  const goal = goalOptions.find((g) => g.id === learner.goal);
  const focus = focusOptions.find((f) => f.id === learner.focus);
  const info = levelInfo[level];
  const progress = levelProgress(learner);

  // דקות למידה בכל יום בשבוע הנוכחי (מעגלים למעלה, כדי שגם 20 שניות ייראו בגרף)
  const weeklyMinutes = thisWeekKeys().map((day) =>
    Math.ceil((learner.activity[day]?.seconds ?? 0) / 60),
  );
  const weekTotal = weeklyMinutes.reduce((sum, m) => sum + m, 0);

  // איפוס: לחיצה ראשונה שואלת "בטוח/ה?", לחיצה שנייה מאפסת
  const [confirmReset, setConfirmReset] = useState(false);
  const { width } = useWindowDimensions();
  const wide = width >= WIDE_BREAKPOINT;
  const navigation = useNavigation();

  return (
    <Screen contentStyle={wide ? styles.wideScreen : undefined}>
        <AppText variant="title" color={colors.primary}>{learner.name || 'הפרופיל שלי'}</AppText>

        {/* במחשב: שתי עמודות. בטלפון: עמודה אחת */}
        <View style={wide ? styles.columns : styles.stack}>
          <View style={styles.stack}>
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
          <Stat icon="⭐" value={learner.xp} label="נקודות" />
        </View>

        {/* סיכום השבוע */}
        <WeekSummary data={learner} />

        {/* הנושאים שהכי קשים, ותרגול ממוקד בהם */}
        <WeakPointsCard />

        {/* לוח שנה של ימי הלמידה + הקרח שמגן על הרצף */}
        <Card>
          <AppText variant="subtitle">🗓️ ימי הלמידה שלי</AppText>
          <ActivityCalendar activity={learner.activity} frozenDates={learner.frozenDates} />
          <View style={styles.freezeBox}>
            <AppText style={styles.freezeEmoji}>🧊</AppText>
            <View style={styles.flex}>
              <AppText variant="subtitle">
                {learner.streakFreezes} מתוך {MAX_FREEZES} הגנות רצף
              </AppText>
              <AppText variant="caption" color={colors.text}>
                פספסתם יום? הקרח שומר על הרצף. כל {FREEZE_EVERY} ימים ברצף מקבלים קרח חדש.
              </AppText>
            </View>
          </View>
        </Card>

        {/* גרף הפעילות השבועית */}
        <Card>
          <AppText variant="subtitle">הפעילות השבוע</AppText>
          <AppText variant="caption">{weekTotal} דקות למידה השבוע</AppText>
          <WeeklyChart minutes={weeklyMinutes} />
        </Card>

          </View>
          <View style={styles.stack}>
        {/* הישגים: פתוחים בצבע מלא, נעולים חלשים עם כמה נשאר */}
        <Card>
          <AppText variant="subtitle">
            הישגים · {achievements.filter((a) => isUnlocked(a, learner)).length} מתוך {achievements.length}
          </AppText>
          <View style={styles.badges}>
            {achievements.map((a) => {
              const unlocked = isUnlocked(a, learner);
              return (
                <View
                  key={a.id}
                  style={[styles.badge, !unlocked && styles.badgeLocked]}
                  accessible
                  accessibilityLabel={`${a.title}: ${a.description}${unlocked ? ', הושג' : ''}`}
                >
                  <AppText style={styles.badgeEmoji}>{unlocked ? a.emoji : '🔒'}</AppText>
                  <AppText variant="caption" color={colors.text} style={styles.center}>{a.title}</AppText>
                  <AppText variant="caption" style={styles.center}>
                    {unlocked ? a.description : `${Math.min(a.value(learner), a.goal)}/${a.goal} · ${a.description}`}
                  </AppText>
                </View>
              );
            })}
          </View>
        </Card>

        {/* התעודות */}
        <Card>
          <AppText variant="subtitle">🎓 התעודות שלי</AppText>
          <AppText variant="caption">עוברים את מבחן הסיום של כל יחידה ברמה ומקבלים תעודה.</AppText>
          {LEVELS.filter((l) => certificateStatus(learner, l).total > 0).map((l) => {
            const c = certificateStatus(learner, l);
            return (
              <Pressable
                key={l}
                onPress={() => navigation.navigate('Certificate', { level: l })}
                accessibilityRole="button"
                style={styles.certRow}
              >
                <AppText style={styles.certEmoji}>{c.earned ? '🏅' : '🔒'}</AppText>
                <AppText style={styles.flex}>רמה {l}</AppText>
                <AppText variant="caption">{c.earned ? 'לצפייה ←' : `${c.passed}/${c.total} מבחנים`}</AppText>
              </Pressable>
            );
          })}
        </Card>

        {/* ההעדפות מהשאלון */}
        <Card>
          <AppText variant="subtitle">ההעדפות שלי</AppText>
          <AppText>{goal ? `${goal.emoji} מטרה: ${goal.label}` : '🎯 מטרה: עוד לא נבחרה'}</AppText>
          <AppText>{focus ? `${focus.emoji} דגש: ${focus.label}` : '✨ דגש: עוד לא נבחר'}</AppText>
          <AppText>⏱️ {learner.dailyGoal} תרגילים ביום</AppText>
          <Button title="עריכה" variant="secondary" onPress={() => navigation.navigate('Preferences')} />
        </Card>

        {/* מבחן מיון: למי שמרגיש/ה שהרמה לא מתאימה */}
        <PlacementHistoryCard />

        {/* החשבון */}
        <Card>
          <AppText variant="subtitle">👤 החשבון שלי</AppText>
          {learner.account ? (
            <>
              <AppText>{learner.account.email}</AppText>
              <Button title="התנתקות" variant="secondary" onPress={learner.signOut} />
            </>
          ) : (
            <>
              <AppText variant="caption">
                אתם בלי חשבון, אז ההתקדמות שמורה רק במכשיר הזה. ביצירת חשבון כל מה שלמדתם נשאר.
              </AppText>
              <Button title="יצירת חשבון" variant="secondary" onPress={learner.signOut} />
            </>
          )}
        </Card>

        {/* אזור מסוכן: איפוס כל ההתקדמות, מופרד מהכפתורים הרגילים ודורש אישור בחלון נפרד */}
        <View style={styles.danger}>
          <AppText variant="subtitle" color={colors.accentText}>⚠️ אזור מסוכן</AppText>
          <AppText variant="caption" color={colors.text}>
            איפוס מוחק את כל ההתקדמות במכשיר הזה ומחזיר למסך הפתיחה.
          </AppText>
          <Pressable
            onPress={() => setConfirmReset(true)}
            accessibilityRole="button"
            style={({ pressed }) => [styles.dangerButton, pressed && styles.pressed]}
          >
            <AppText variant="subtitle" color={colors.accentText}>איפוס ההתקדמות</AppText>
          </Pressable>
        </View>

        <Modal visible={confirmReset} transparent animationType="fade" onRequestClose={() => setConfirmReset(false)}>
          <View style={styles.modalBackdrop}>
            <View style={styles.modalCard} accessibilityViewIsModal>
              <AppText variant="title" color={colors.accentText}>למחוק את כל ההתקדמות?</AppText>
              <AppText>זה יימחק מהמכשיר הזה, ואי אפשר לבטל:</AppText>
              <AppText variant="caption" color={colors.text}>
                • השיעורים שסיימתם והרמה{'\n'}• הכוכבים, הרצף והקרח{'\n'}• המילים שלי וכרטיסי החזרה{'\n'}• ההישגים, התעודות והשיאים במשחקים{'\n'}• ההעדפות מהשאלון
              </AppText>
              <Button title="ביטול, להשאיר הכול" onPress={() => setConfirmReset(false)} />
              <Pressable
                onPress={() => {
                  setConfirmReset(false);
                  learner.resetProgress();
                }}
                accessibilityRole="button"
                style={({ pressed }) => [styles.dangerButton, styles.dangerSolid, pressed && styles.pressed]}
              >
                <AppText variant="subtitle" color={colors.onAccent}>כן, למחוק הכול</AppText>
              </Pressable>
            </View>
          </View>
        </Modal>
          </View>
        </View>
      </Screen>
  );
}

const styles = StyleSheet.create({
  columns: { flexDirection: 'row', gap: spacing.lg, alignItems: 'flex-start' },
  wideScreen: { maxWidth: 1100 },
  stack: { flex: 1, gap: spacing.lg, minWidth: 0 },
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
  flex: { flex: 1 },
  freezeBox: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, padding: spacing.sm, borderRadius: radius.md, backgroundColor: colors.iceSoft },
  freezeEmoji: { fontSize: 30, lineHeight: 40 },
  certRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.xs },
  certEmoji: { fontSize: 24, lineHeight: 32 },
  danger: {
    gap: spacing.xs,
    marginTop: spacing.lg,
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.accent,
    borderStyle: 'dashed',
  },
  dangerButton: {
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 2,
    borderColor: colors.accentDark,
  },
  dangerSolid: { backgroundColor: colors.accentDark },
  pressed: { opacity: 0.8 },
  modalBackdrop: { flex: 1, backgroundColor: 'rgba(15, 23, 42, 0.55)', alignItems: 'center', justifyContent: 'center', padding: spacing.lg },
  modalCard: { width: '100%', maxWidth: 420, gap: spacing.sm, padding: spacing.lg, borderRadius: radius.lg, backgroundColor: colors.surface },
  badges: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  badge: {
    width: '31%',
    flexGrow: 1,
    alignItems: 'center',
    gap: 2,
    padding: spacing.sm,
    borderRadius: radius.md,
    backgroundColor: colors.primarySoft,
  },
  badgeLocked: { backgroundColor: colors.background, borderWidth: 1, borderColor: colors.border, borderStyle: 'dashed' },
  badgeEmoji: { fontSize: 30, lineHeight: 40 },
});
