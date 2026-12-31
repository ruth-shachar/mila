import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AppText from '../components/AppText';
import LessonItem from '../components/LessonItem';
import ProgressBar from '../components/ProgressBar';
import Screen from '../components/Screen';
import { units, unitTests } from '../content';
import { testIdFor } from '../content/tests';
import { levelInfo } from '../content/levels';
import { LEVELS, levelBelow, type Level, type UnitContent } from '../content/types';
import { getUnitLessonStatuses, getUnitStatus, UnitStatus } from '../services/progress';
import { useLearner } from '../state/LearnerContext';
import { colors, radius, spacing } from '../theme/theme';

const levels: Level[] = LEVELS;

// מה מופיע בעיגול של כל יחידה
function circleLabel(status: UnitStatus, number: number) {
  if (status === 'done') return '✓';
  if (status === 'locked') return '🔒';
  return String(number);
}

// מפת הלמידה: כל הרמות, היחידות והשיעורים, כמו מפה של מסע.
// לוחצים על יחידה כדי לפתוח ולסגור את רשימת השיעורים שלה.
export default function MapScreen() {
  const learner = useLearner();
  const navigation = useNavigation();
  // איזו יחידה פתוחה. בהתחלה: היחידה הנוכחית
  const [openUnitId, setOpenUnitId] = useState<string | null>(learner.currentUnitId);

  function renderUnit(unit: UnitContent, isLast: boolean) {
    const status = getUnitStatus(learner, unit);
    const statuses = getUnitLessonStatuses(learner, unit);
    const done = unit.lessons.filter((l) => statuses[l.id] === 'done').length;
    const isOpen = openUnitId === unit.id;
    const test = unitTests.find((t) => t.id === testIdFor(unit.id));
    // יחידה נעולה: היחידות נפתחות לפי הסדר, אז מה שפותח אותה הוא סיום היחידה שלפניה
    const prev = units[units.indexOf(unit) - 1];
    const unlockText = prev ? `נפתחת אחרי שמסיימים את יחידה ${prev.number} (${prev.title}) ברמה ${prev.level}` : undefined;
    // יחידה מתחת לרמה של הלומדים (למשל אחרי מבחן מיון): זו חזרה, לא טעות
    const isReview = status !== 'current' && levelBelow(unit.level, learner.level);
    const lessonLock = status === 'locked' ? 'נפתח יחד עם היחידה' : 'נפתח אחרי שמסיימים את השיעור הקודם';

    return (
      <View key={unit.id} style={styles.unitRow}>
        {/* העיגול והקו שמחבר ליחידה הבאה */}
        <View style={styles.track}>
          <View
            style={[
              styles.circle,
              status === 'done' && styles.circleDone,
              status === 'current' && styles.circleCurrent,
              status === 'locked' && styles.circleLocked,
            ]}
          >
            <AppText
              variant="subtitle"
              color={status === 'current' ? colors.onPrimary : colors.text}
            >
              {circleLabel(status, unit.number)}
            </AppText>
          </View>
          {!isLast && <View style={[styles.line, status === 'done' && styles.lineDone]} />}
        </View>

        <View style={styles.unitBody}>
          <Pressable
            onPress={() => setOpenUnitId(isOpen ? null : unit.id)}
            accessibilityRole="button"
            accessibilityState={{ expanded: isOpen }}
            style={({ pressed }) => [
              styles.unitCard,
              status === 'current' && styles.unitCardCurrent,
              status === 'locked' && styles.locked,
              pressed && styles.pressed,
            ]}
          >
            <AppText variant="caption">
              יחידה {unit.number}
              {status === 'current' ? ' · אתם כאן 📍' : ''}
            </AppText>
            <AppText variant="subtitle">{unit.title}</AppText>
            {isReview && (
              <View style={styles.reviewTag}>
                <AppText variant="caption" color={colors.text}>🔁 חזרה: רמה {unit.level} מתחת לרמה שלכם ({learner.level}). אפשר להיכנס לרענון</AppText>
              </View>
            )}
            {status === 'locked' && unlockText && (
              <AppText variant="caption" color={colors.text}>🔒 {unlockText}</AppText>
            )}
            <AppText variant="caption">🎯 {unit.goal}</AppText>
            <ProgressBar progress={done / unit.lessons.length} />
            <AppText variant="caption">
              {done} מתוך {unit.lessons.length} שיעורים {isOpen ? '▲' : '▼'}
            </AppText>
          </Pressable>

          {isOpen && (
            <View style={styles.lessons}>
              {unit.lessons.map((lesson) => (
                <LessonItem
                  key={lesson.id}
                  lesson={lesson}
                  status={statuses[lesson.id]}
                  lockedReason={lessonLock}
                  onPress={() => navigation.navigate('Lesson', { lessonId: lesson.id })}
                />
              ))}
              {/* מבחן סוף היחידה: נפתח אחרי שמסיימים את כל השיעורים */}
              {test && (
                <LessonItem
                  lesson={test}
                  status={
                    learner.completedLessonIds.includes(test.id)
                      ? 'done'
                      : done === unit.lessons.length
                        ? 'current'
                        : 'locked'
                  }
                  lockedReason="נפתח אחרי שמסיימים את כל השיעורים ביחידה"
                  onPress={() => navigation.navigate('Lesson', { lessonId: test.id })}
                />
              )}
            </View>
          )}
        </View>
      </View>
    );
  }

  return (
    <Screen>
      <AppText variant="title" color={colors.primary}>המסלול שלי</AppText>

      {levels.map((level) => {
        const info = levelInfo[level];
        const levelUnits = units.filter((u) => u.level === level);
        const lessons = levelUnits.flatMap((u) => u.lessons);
        const done = lessons.filter((l) => learner.completedLessonIds.includes(l.id)).length;

        return (
          <View key={level} style={styles.level}>
            {/* כותרת הרמה */}
            <View style={styles.levelHeader}>
              <View style={styles.levelBadge}>
                <AppText variant="subtitle" color={colors.onPrimary}>{level}</AppText>
              </View>
              <View style={styles.flex}>
                <AppText variant="subtitle">{info.name}</AppText>
                <AppText variant="caption">📖 {info.story}</AppText>
              </View>
            </View>
            <AppText variant="caption">
              {done} מתוך {lessons.length} שיעורים ברמה הושלמו
            </AppText>

            {/* היחידות, ואחריהן יחידות שבדרך */}
            {levelUnits.map((unit) => renderUnit(unit, false))}
            {info.upcoming.map((title, i) => (
              <View key={title} style={styles.unitRow}>
                <View style={styles.track}>
                  <View style={[styles.circle, styles.circleLocked]}>
                    <AppText variant="caption">{levelUnits.length + i + 1}</AppText>
                  </View>
                  {i < info.upcoming.length - 1 && <View style={styles.line} />}
                </View>
                <View style={[styles.unitBody, styles.upcoming]}>
                  <AppText variant="caption">יחידה {levelUnits.length + i + 1} · בקרוב</AppText>
                  <AppText variant="subtitle" color={colors.textMuted}>{title}</AppText>
                  <AppText variant="caption">🔜 היחידה הזו עוד בהכנה, ואי אפשר להיכנס אליה כרגע. היא תתווסף בעדכון הבא.</AppText>
                </View>
              </View>
            ))}
          </View>
        );
      })}
    </Screen>
  );
}

const CIRCLE = 40;

const styles = StyleSheet.create({
  flex: { flex: 1 },
  level: { gap: spacing.sm, marginBottom: spacing.md },
  levelHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  levelBadge: {
    width: 48,
    height: 48,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  unitRow: { flexDirection: 'row', gap: spacing.md },
  track: { width: CIRCLE, alignItems: 'center' },
  circle: {
    width: CIRCLE,
    height: CIRCLE,
    borderRadius: radius.pill,
    borderWidth: 2,
    borderColor: colors.primary,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleDone: { backgroundColor: colors.successSoft, borderColor: colors.success },
  circleCurrent: { backgroundColor: colors.primary },
  circleLocked: { borderColor: colors.border, backgroundColor: colors.background },
  line: { flex: 1, width: 3, minHeight: spacing.md, backgroundColor: colors.primarySoft },
  lineDone: { backgroundColor: colors.success },
  unitBody: { flex: 1, gap: spacing.sm, paddingBottom: spacing.md },
  unitCard: {
    gap: spacing.xs,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  unitCardCurrent: { borderColor: colors.primary },
  // נעול: רקע קרם ומסגרת מקווקוות במקום שקיפות (הטקסט נשאר קריא)
  locked: { backgroundColor: colors.background, borderColor: colors.border, borderStyle: 'dashed' },
  pressed: { opacity: 0.8 },
  reviewTag: { alignSelf: 'flex-start', paddingHorizontal: spacing.sm, paddingVertical: 2, borderRadius: radius.sm, backgroundColor: colors.yellowSoft },
  lessons: { gap: spacing.sm },
  upcoming: { paddingTop: spacing.xs },
});
