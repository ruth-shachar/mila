import { Pressable, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AppText from '../components/AppText';
import Screen from '../components/Screen';
import Button from '../components/Button';
import Card from '../components/Card';
import ProgressBar from '../components/ProgressBar';
import LessonItem from '../components/LessonItem';
import QuestsCard from '../components/QuestsCard';
import { getUnit, units } from '../content';
import { grammarFor } from '../content/grammar';
import { currentStreak, doneToday, getLessonStatuses, todayPlan, xpToday } from '../services/progress';
import { useLearner } from '../state/LearnerContext';
import { colors, radius, spacing } from '../theme/theme';

// ברכה לפי השעה ביום
function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'בוקר טוב';
  if (hour < 18) return 'צהריים טובים';
  return 'ערב טוב';
}

type StepProps = {
  number: number;
  title: string;
  detail: string;
  done: boolean;
  active: boolean; // השלב הבא שצריך לעשות
  onPress?: () => void;
};

// שורה אחת בתוכנית של היום: עיגול (מספר או ✓), כותרת והסבר קצר
function PlanStep({ number, title, detail, done, active, onPress }: StepProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole="button"
      accessibilityLabel={`${title}${done ? ', הושלם' : ''}`}
      style={({ pressed }) => [styles.step, active && styles.stepActive, pressed && styles.pressed]}
    >
      <View style={[styles.circle, done && styles.circleDone, active && styles.circleActive]}>
        <AppText variant="subtitle" color={active ? colors.onPrimary : done ? colors.text : colors.textMuted}>
          {done ? '✓' : number}
        </AppText>
      </View>
      <View style={styles.stepText}>
        <AppText variant="subtitle" color={done ? colors.textMuted : colors.text}>{title}</AppText>
        <AppText variant="caption">{detail}</AppText>
      </View>
    </Pressable>
  );
}

// מסך הבית: ברכה, התוכנית של היום (3 שלבים), והשיעורים ביחידה הנוכחית.
export default function HomeScreen() {
  const learner = useLearner();
  const navigation = useNavigation();
  const { name, dailyGoal, currentUnitId, completedLessonIds } = learner;
  const streakDays = currentStreak(learner);
  const exercisesToday = doneToday(learner);

  // היחידה הנוכחית, המצב של כל שיעור בה, והשיעור הבא
  const unit = getUnit(currentUnitId) ?? units[0];
  const statuses = getLessonStatuses(unit, completedLessonIds);
  const doneLessons = unit.lessons.filter((l) => statuses[l.id] === 'done').length;
  const currentLesson = unit.lessons.find((l) => statuses[l.id] === 'current');

  // יש יחידת סיפור ברמה של הלומד/ת? אז השיעור הבא ממנה.
  // אחרת (למשל B2, שעוד אין בה סיפור): נושא הדקדוק הבא ברמה.
  const storyFits = unit.level === learner.level;
  const grammarTopics = grammarFor(learner.level);
  const nextGrammar = grammarTopics.find((g) => !completedLessonIds.includes(g.id));
  const nextLesson = (storyFits ? currentLesson : undefined) ?? nextGrammar;
  const isGrammarNext = !!nextLesson && nextLesson === nextGrammar;

  const plan = todayPlan(learner, !!nextLesson);

  const openLesson = (lessonId: string) => navigation.navigate('Lesson', { lessonId });
  const openReview = () => navigation.navigate('Lesson', { review: true });
  const openPractice = () => navigation.navigate('Lesson', { practice: true });

  // השלבים לפי הסדר. השלב הפעיל = הראשון שעוד לא הושלם.
  const steps = [
    {
      title: isGrammarNext ? 'שיעור דקדוק' : 'שיעור חדש',
      detail: nextLesson ? nextLesson.title : 'סיימת את כל השיעורים הזמינים 🎉',
      done: plan.lessonDone,
      onPress: nextLesson ? () => openLesson(nextLesson.id) : undefined,
    },
    {
      title: 'חזרה',
      detail: plan.reviewDue > 0 ? `${plan.reviewDue} תרגילים מחכים` : 'אין מה לחזור כרגע',
      done: plan.reviewDone,
      onPress: plan.reviewDue > 0 ? openReview : undefined,
    },
    {
      title: 'תרגול חופשי',
      detail: '10 תרגילים, בכל פעם חדשים',
      done: plan.practiceDone,
      onPress: openPractice,
    },
  ];
  const activeIndex = steps.findIndex((s) => !s.done);
  const allDone = activeIndex === -1;

  return (
    <Screen>
      {/* שורה עליונה: ברכה ותג רצף הימים */}
      <View style={styles.header}>
        <View>
          <AppText variant="caption">{getGreeting()} 👋</AppText>
          <AppText variant="title" color={colors.primary}>{name || 'ברוכים הבאים'}</AppText>
        </View>
        <View style={styles.badges}>
          <View style={[styles.streak, styles.xp]}>
            <AppText variant="subtitle">⭐ {learner.xp}</AppText>
            <AppText variant="caption" color={colors.text}>+{xpToday(learner)} היום</AppText>
          </View>
          <View style={styles.streak}>
            <AppText variant="subtitle" color={colors.onAccent}>🔥 {streakDays}</AppText>
            <AppText variant="caption" color={colors.onAccent}>ימים ברצף</AppText>
          </View>
        </View>
      </View>

      {/* התוכנית של היום */}
      <Card>
        <AppText variant="subtitle">התוכנית של היום</AppText>
        <View style={styles.steps}>
          {steps.map((step, i) => (
            <PlanStep
              key={step.title}
              number={i + 1}
              title={step.title}
              detail={step.detail}
              done={step.done}
              active={i === activeIndex}
              onPress={step.onPress}
            />
          ))}
        </View>

        {allDone ? (
          <>
            <AppText style={styles.center}>סיימת את התוכנית של היום! 🎉</AppText>
            <Button title="עוד סבב תרגול 💪" onPress={openPractice} />
          </>
        ) : (
          <Button
            title={`לשלב הבא: ${steps[activeIndex].title}`}
            onPress={steps[activeIndex].onPress ?? openPractice}
          />
        )}

        {/* היעד היומי */}
        <View style={styles.goal}>
          <ProgressBar progress={Math.min(exercisesToday / dailyGoal, 1)} />
          <AppText variant="caption">
            {exercisesToday >= dailyGoal
              ? `עמדת ביעד היומי של ${dailyGoal} תרגילים ⭐`
              : `היעד היומי: ${exercisesToday} מתוך ${dailyGoal} תרגילים`}
          </AppText>
        </View>
      </Card>

      {/* משימות היום */}
      <QuestsCard />

      {/* אתגר 60 שניות */}
      <Pressable
        onPress={() => navigation.navigate('Challenge')}
        accessibilityRole="button"
        style={({ pressed }) => [styles.challenge, pressed && styles.pressed]}
      >
        <AppText style={styles.challengeEmoji}>⚡</AppText>
        <View style={styles.stepText}>
          <AppText variant="subtitle" color={colors.onPrimary}>אתגר 60 שניות</AppText>
          <AppText variant="caption" color={colors.onPrimary}>
            כמה מילים תספיק/י בדקה? השיא שלך: {learner.bestChallenge}
          </AppText>
        </View>
        <AppText variant="subtitle" color={colors.onPrimary}>←</AppText>
      </Pressable>

      {/* ברמה בלי יחידות סיפור: נושאי הדקדוק של הרמה */}
      {!storyFits && (
        <>
          <View style={styles.unit}>
            <AppText variant="caption">רמה {learner.level} · יחידות סיפור בדרך</AppText>
            <AppText variant="subtitle">📘 דקדוק ברמה שלך</AppText>
            <AppText variant="caption">
              {grammarTopics.filter((g) => completedLessonIds.includes(g.id)).length} מתוך {grammarTopics.length} נושאים נלמדו
            </AppText>
          </View>
          <View style={styles.lessons}>
            {grammarTopics.map((topic) => (
              <LessonItem
                key={topic.id}
                lesson={topic}
                status={completedLessonIds.includes(topic.id) ? 'done' : topic.id === nextGrammar?.id ? 'current' : 'open'}
                onPress={() => openLesson(topic.id)}
              />
            ))}
          </View>
        </>
      )}

      {/* היחידה הנוכחית ורשימת השיעורים שלה */}
      {storyFits && (
      <>
      <View style={styles.unit}>
        <AppText variant="caption">
          רמה {unit.level} · יחידה {unit.number} · {doneLessons} מתוך {unit.lessons.length} שיעורים
        </AppText>
        <AppText variant="subtitle">{unit.title}</AppText>
        <AppText variant="caption">🎯 בסוף היחידה: {unit.goal}</AppText>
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
      </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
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
  badges: { flexDirection: 'row', gap: spacing.sm },
  xp: { backgroundColor: colors.primarySoft },
  steps: { gap: spacing.xs },
  step: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.sm,
    borderRadius: radius.md,
  },
  stepActive: { backgroundColor: colors.primarySoft },
  challenge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: colors.primary,
  },
  challengeEmoji: { fontSize: 32, lineHeight: 42 },
  pressed: { opacity: 0.7 },
  circle: {
    width: 36,
    height: 36,
    borderRadius: radius.pill,
    borderWidth: 2,
    borderColor: colors.textMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // ירוק רך עם טקסט כהה (טקסט לבן על ירוק לא קריא מספיק)
  circleDone: { backgroundColor: colors.successSoft, borderColor: colors.success },
  circleActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  stepText: { flex: 1, gap: 2 },
  center: { textAlign: 'center' },
  goal: { gap: spacing.xs, marginTop: spacing.xs },
  unit: { gap: 2, marginTop: spacing.sm },
  lessons: { gap: spacing.sm },
});
