import { Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AppText from '../components/AppText';
import Button from '../components/Button';
import ProgressBar from '../components/ProgressBar';
import QuestsCard from '../components/QuestsCard';
import HomeTour from '../components/HomeTour';
import LevelSuggestionCard from '../components/LevelSuggestionCard';
import ActivityCalendar from '../components/ActivityCalendar';
import Card from '../components/Card';
import SpeakButton from '../components/SpeakButton';
import LeoAvatar from '../components/LeoAvatar';
import { newLeoItems, wornItems } from '../services/leo';
import { getUnit, units } from '../content';
import { grammarFor } from '../content/grammar';
import { todayKey } from '../services/dates';
import { wordOfTheDay } from '../services/practice';
import { currentStreak, doneToday, getLessonStatuses, todayPlan, xpToday } from '../services/progress';
import { useLearner } from '../state/LearnerContext';
import { AI_CHAT_ENABLED } from '../config/features';
import { colors, englishText, radius, spacing, WIDE_BREAKPOINT } from '../theme/theme';

// ברכה לפי השעה ביום
function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'בוקר טוב';
  if (hour < 18) return 'צהריים טובים';
  return 'ערב טוב';
}

// מה ליאו אומר היום: מתחלף כל יום, ומתאים את עצמו לרצף ולמה שכבר נעשה היום
const LEO_LINES = [
  'עוד 5 דקות של אנגלית, ואני חוזר לישון 😴',
  'ידעתם? מי שלומדים כל יום זוכרים פי שניים!',
  'סבתא רות אפתה עוגה. מי שמסיימים שיעור מקבלים פרוסה 🍰',
  'סאם אומר שהוא יודע יותר מילים מכם. נראה אותו 😏',
  'היום יום מושלם לשבור את השיא באתגר ⚡',
  'מילה חדשה ביום = 365 מילים בשנה 🤓',
];
function leoLine(streak: number, doneAll: boolean, dateKey: string) {
  if (doneAll) return 'סיימתם את התוכנית של היום! אני גאה בכם 🐾';
  if (streak === 0) return 'בואו נתחיל רצף חדש היום! 🔥';
  if (streak >= 3) return `${streak} ימים ברצף! אל תשברו את זה עכשיו 🔥`;
  const seed = dateKey.split('-').reduce((sum, part) => sum + Number(part), 0);
  return LEO_LINES[seed % LEO_LINES.length];
}

// מסך הבית
export default function HomeScreen() {
  const learner = useLearner();
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  // במסך רחב (מחשב) מסדרים את המסך בשתי עמודות
  const { width } = useWindowDimensions();
  const wide = width >= WIDE_BREAKPOINT;
  const { name, dailyGoal, currentUnitId, completedLessonIds } = learner;
  const streakDays = currentStreak(learner);
  const exercisesToday = doneToday(learner);
  const today = todayKey();

  // השיעור הבא: מיחידת הסיפור (אם היא ברמה של הלומד/ת), או נושא הדקדוק הבא ברמה
  const unit = getUnit(currentUnitId) ?? units[0];
  const statuses = getLessonStatuses(unit, completedLessonIds);
  const doneLessons = unit.lessons.filter((l) => statuses[l.id] === 'done').length;
  const currentLesson = unit.lessons.find((l) => statuses[l.id] === 'current');
  const storyFits = unit.level === learner.level;
  const grammarTopics = grammarFor(learner.level);
  const nextGrammar = grammarTopics.find((g) => !completedLessonIds.includes(g.id));
  const nextLesson = (storyFits ? currentLesson : undefined) ?? nextGrammar;
  const isGrammarNext = !!nextLesson && nextLesson === nextGrammar;
  const grammarDone = grammarTopics.filter((g) => completedLessonIds.includes(g.id)).length;

  const plan = todayPlan(learner, !!nextLesson);
  const word = wordOfTheDay(learner.level, today);

  const openLesson = (lessonId: string) => navigation.navigate('Lesson', { lessonId });
  const openReview = () => navigation.navigate('Lesson', { review: true });
  const openPractice = () => navigation.navigate('Lesson', { practice: true });

  // התוכנית של היום: שלושה שלבים במסלול
  const steps = [
    { emoji: '📗', title: isGrammarNext ? 'דקדוק' : 'שיעור', done: plan.lessonDone, skipped: plan.lessonSkipped, onPress: nextLesson ? () => openLesson(nextLesson.id) : undefined },
    { emoji: '🧠', title: 'חזרה', done: plan.reviewDone, skipped: plan.reviewSkipped, onPress: plan.reviewDue > 0 ? openReview : undefined },
    { emoji: '🏋️', title: 'תרגול', done: plan.practiceDone, skipped: false, onPress: openPractice },
  ];
  // שלב שלא נדרש היום (אין מה לחזור / אין שיעור חדש) לא חוסם ולא מסומן ✅
  const activeIndex = steps.findIndex((s) => !s.done && !s.skipped);
  const allDone = activeIndex === -1;

  // פריטים חדשים של ליאו שעוד לא ראו
  const newItems = newLeoItems(learner).length;

  // אריחי גישה מהירה
  const tiles = [
    { emoji: '💬', title: 'שיחה עם AI', detail: AI_CHAT_ENABLED ? 'מדברים עם הדמויות' : '🔜 בקרוב', color: colors.blueSoft, onPress: () => navigation.navigate('Talk') },
    { emoji: '🎮', title: 'משחקים', detail: '13 משחקים: מילים, כתיבה והקשבה', color: colors.yellowSoft, onPress: () => navigation.navigate('Games') },
    { emoji: '📇', title: 'שיחון', detail: 'משפטים לכל מצב בחיים', color: colors.pinkSoft, onPress: () => navigation.navigate('Phrasebook') },
    { emoji: '🗣️', title: 'מעבדת הגייה', detail: 'th, v/w, ship/sheep', color: colors.primarySoft, onPress: () => navigation.navigate('Pronunciation') },
    { emoji: '📖', title: 'סיפורים', detail: '12 סיפורים לפי רמה', color: colors.greenSoft, onPress: () => navigation.navigate('Stories') },
    { emoji: '🎧', title: 'פודקאסטים', detail: 'רדיו מילה: 10 פרקים', color: colors.blueSoft, onPress: () => navigation.navigate('Podcasts') },
    { emoji: '📒', title: 'המילים שלי', detail: `${Object.keys(learner.myWords).length} מילים`, color: colors.purpleSoft, onPress: () => navigation.navigate('MyWords') },
    { emoji: '📘', title: 'דקדוק', detail: `רמה ${learner.level}`, color: colors.accentSoft, onPress: () => navigation.navigate('Tabs', { screen: 'Grammar' }) },
  ];

  // ---------- הבלוקים של המסך (מסודרים אחרת בטלפון ובמחשב) ----------

  // ברכה, רצף, ליאו והיעד היומי
  const heroContent = (
    <>
      <View style={styles.heroTop}>
        <View style={styles.flex}>
          <AppText variant="caption" color={colors.onPrimary}>{getGreeting()} 👋</AppText>
          <AppText variant="title" color={colors.onPrimary}>{name || 'ברוכים הבאים'}</AppText>
        </View>
        <View style={styles.chip} accessibilityLabel={`${streakDays} ימים ברצף`}>
          <AppText variant="subtitle" color={colors.onPrimary}>
            🔥 {streakDays}
            {learner.streakFreezes > 0 ? ` · 🧊${learner.streakFreezes}` : ''}
          </AppText>
        </View>
        <View style={styles.chip} accessibilityLabel={`${learner.xp} נקודות`}>
          <AppText variant="subtitle" color={colors.onPrimary}>⭐ {learner.xp}</AppText>
        </View>
      </View>

      {/* ליאו מדבר */}
      <View style={styles.leoRow}>
        <Pressable
          onPress={() => navigation.navigate('Leo')}
          accessibilityRole="button"
          accessibilityLabel={newItems > 0 ? 'הארון של ליאו, יש פריט חדש' : 'הארון של ליאו'}
          style={({ pressed }) => [styles.leoAvatar, pressed && { opacity: 0.8 }]}
        >
          <LeoAvatar size={30} worn={wornItems(learner)} />
          {newItems > 0 && (
            <View style={styles.leoBadge}>
              <AppText variant="caption" color={colors.onAccent}>✨{newItems}</AppText>
            </View>
          )}
        </Pressable>
        <View style={styles.leoBubble}>
          <AppText variant="caption" color={colors.primary}>ליאו</AppText>
          <AppText color={colors.text}>{leoLine(streakDays, allDone, today)}</AppText>
        </View>
      </View>

      {/* היעד היומי */}
      <View style={styles.goal}>
        <View style={styles.goalTop}>
          <AppText variant="caption" color={colors.onPrimary}>היעד היומי</AppText>
          <AppText variant="caption" color={colors.onPrimary}>
            {Math.min(exercisesToday, dailyGoal)}/{dailyGoal} תרגילים · +{xpToday(learner)} ⭐ היום
          </AppText>
        </View>
        <View style={styles.goalTrack}>
          <View style={[styles.goalFill, { width: `${Math.min(exercisesToday / dailyGoal, 1) * 100}%` }]} />
        </View>
      </View>
    </>
  );

  // כרטיס "ממשיכים"
  const continueCard = (
    <View style={styles.continueCard}>
      {nextLesson ? (
        <>
          <View style={styles.continueTop}>
            <View style={styles.continueIcon}>
              <AppText style={styles.continueEmoji}>{isGrammarNext ? '📘' : '📗'}</AppText>
            </View>
            <View style={styles.flex}>
              <AppText variant="caption">
                {isGrammarNext ? `דקדוק · רמה ${learner.level}` : `רמה ${unit.level} · יחידה ${unit.number} · ${unit.title}`}
              </AppText>
              <AppText variant="title" color={colors.primary}>{nextLesson.title}</AppText>
              <AppText variant="caption">{nextLesson.subtitle}</AppText>
            </View>
          </View>
          <ProgressBar progress={isGrammarNext ? grammarDone / grammarTopics.length : doneLessons / unit.lessons.length} />
          <AppText variant="caption">
            {isGrammarNext
              ? `${grammarDone} מתוך ${grammarTopics.length} נושאים`
              : `${doneLessons} מתוך ${unit.lessons.length} שיעורים ביחידה`}
          </AppText>
          <Button title="ממשיכים ▶" onPress={() => openLesson(nextLesson.id)} />
        </>
      ) : (
        <>
          <AppText variant="title" color={colors.primary}>🎉 סיימתם את כל השיעורים הזמינים!</AppText>
          <AppText>יחידות חדשות בדרך. בינתיים: תרגול חופשי, חזרה ואתגרים.</AppText>
          <Button title="לתרגול חופשי" onPress={openPractice} />
        </>
      )}
      <Pressable onPress={() => navigation.navigate('Tabs', { screen: 'Map' })} accessibilityRole="link" hitSlop={8}>
        <AppText variant="caption" color={colors.primary} style={styles.center}>לכל המסלול ←</AppText>
      </Pressable>
    </View>
  );

  // התוכנית של היום: מסלול של 3 תחנות
  const planSection = (
    <View style={[styles.section, wide && styles.panel]}>
      <AppText variant="subtitle">התוכנית של היום</AppText>
      <View style={styles.track}>
        {steps.map((step, i) => {
          const active = i === activeIndex;
          return (
            <View key={step.title} style={styles.trackItem}>
              {/* הקו שמחבר לתחנה הבאה */}
              {i < steps.length - 1 && <View style={[styles.trackLine, step.done && styles.trackLineDone]} />}
              <Pressable
                onPress={step.onPress}
                disabled={!step.onPress}
                accessibilityRole="button"
                accessibilityLabel={`${step.title}${step.done ? ', הושלם' : step.skipped ? ', אין צורך היום' : ''}`}
                style={[
                  styles.station,
                  step.done && styles.stationDone,
                  step.skipped && styles.stationSkipped,
                  active && styles.stationActive,
                ]}
              >
                <AppText style={styles.stationEmoji}>{step.done ? '✅' : step.emoji}</AppText>
              </Pressable>
              <AppText variant="caption" color={active ? colors.primary : colors.textMuted}>{step.title}</AppText>
            </View>
          );
        })}
      </View>
      <AppText variant="caption" style={styles.center}>
        {allDone
          ? 'כל הכבוד! סיימתם את התוכנית של היום 🎉'
          : plan.reviewDue > 0
            ? `🧠 ${plan.reviewDue} תרגילים מחכים לחזרה`
            : 'לחצו על תחנה כדי להתחיל'}
      </AppText>
    </View>
  );

  // אריחי גישה מהירה (במחשב: 3 בשורה)
  const tilesGrid = (
    <View style={styles.tiles}>
      {tiles.map((tile) => (
        <Pressable
          key={tile.title}
          onPress={tile.onPress}
          accessibilityRole="button"
          style={(state) => [
            styles.tile,
            wide && styles.tileWide,
            { backgroundColor: tile.color },
            (state as { hovered?: boolean }).hovered && styles.lift,
            state.pressed && styles.pressed,
          ]}
        >
          <AppText style={styles.tileEmoji}>{tile.emoji}</AppText>
          <AppText variant="subtitle">{tile.title}</AppText>
          <AppText variant="caption" color={colors.text}>{tile.detail}</AppText>
        </Pressable>
      ))}
    </View>
  );

  // מילת היום
  const wordCard = (
    <View style={styles.wordCard}>
      <View style={styles.wordBadge}>
        <AppText variant="caption" color={colors.onAccent}>🌟 מילת היום</AppText>
      </View>
      <View style={styles.wordRow}>
        {word.emoji && <AppText style={styles.wordEmoji}>{word.emoji}</AppText>}
        <View style={styles.flex}>
          <AppText variant="title" style={englishText}>{word.en}</AppText>
          <AppText>{word.he}</AppText>
        </View>
        <SpeakButton text={word.en} size={44} />
      </View>
      {word.example && (
        <View style={styles.wordExample}>
          <AppText style={englishText}>{word.example.en}</AppText>
          <AppText variant="caption">{word.example.he}</AppText>
        </View>
      )}
      <Pressable
        onPress={() => learner.addWord({ en: word.en, he: word.he, emoji: word.emoji })}
        disabled={!!learner.myWords[word.en.toLowerCase()]}
        accessibilityRole="button"
      >
        <AppText variant="caption" color={colors.primary}>
          {learner.myWords[word.en.toLowerCase()] ? '✓ במילים שלי' : '➕ להוסיף למילים שלי'}
        </AppText>
      </Pressable>
    </View>
  );

  const tour = !learner.tourDone && <HomeTour onDone={() => learner.setPreferences({ tourDone: true })} />;

  // ---------- מחשב (מסך רחב): שתי עמודות ----------
  if (wide) {
    return (
      <ScrollView style={styles.page} contentContainerStyle={styles.wideContent}>
        <View style={styles.wideRow}>
          {/* העמודה הראשית */}
          <View style={styles.wideMain}>
            <View style={styles.heroBanner}>{heroContent}</View>
            <LevelSuggestionCard />
            {continueCard}
            {planSection}
            <AppText variant="subtitle">עוד דרכים ללמוד</AppText>
            {tilesGrid}
          </View>
          {/* עמודת הצד */}
          <View style={styles.wideAside}>
            <QuestsCard />
            {wordCard}
            <Card>
              <AppText variant="subtitle">🗓️ הרצף שלי</AppText>
              <ActivityCalendar activity={learner.activity} frozenDates={learner.frozenDates} />
            </Card>
          </View>
        </View>
        {tour}
      </ScrollView>
    );
  }

  // ---------- טלפון: עמודה אחת ----------
  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.pageContent}>
      <View style={[styles.hero, { paddingTop: insets.top + spacing.lg }]}>
        <View style={styles.inner}>{heroContent}</View>
      </View>
      <View style={[styles.inner, styles.body]}>
        <LevelSuggestionCard />
        {continueCard}
        {planSection}
        {tilesGrid}
        {wordCard}
        <QuestsCard />
      </View>
      {tour}
    </ScrollView>
  );
}

const SHADOW = {
  shadowColor: '#000',
  shadowOpacity: 0.07,
  shadowRadius: 14,
  shadowOffset: { width: 0, height: 5 },
  elevation: 3,
};

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.background },
  pageContent: { paddingBottom: spacing.xl },
  inner: { width: '100%', maxWidth: 560, alignSelf: 'center', paddingHorizontal: spacing.lg },
  body: { gap: spacing.lg, marginTop: -56 },
  flex: { flex: 1 },
  center: { textAlign: 'center' },
  pressed: { opacity: 0.85 },

  // החלק העליון
  hero: {
    backgroundColor: colors.primary,
    paddingBottom: 80,
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
  },
  heroTop: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  chip: {
    // שכבה כהה (ולא בהירה) מתחת לטקסט הלבן, כדי שהניגודיות תספיק
    backgroundColor: 'rgba(0,0,0,0.2)',
    borderRadius: radius.pill,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
  },
  leoRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginTop: spacing.md },
  leoAvatar: {
    width: 52,
    height: 52,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(255,255,255,0.22)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  leoBadge: {
    position: 'absolute',
    top: -6,
    right: -10,
    paddingHorizontal: 5,
    borderRadius: radius.pill,
    backgroundColor: colors.accent,
  },
  leoBubble: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderTopRightRadius: 4,
    padding: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  goal: { gap: 6, marginTop: spacing.md },
  goalTop: { flexDirection: 'row', justifyContent: 'space-between' },
  goalTrack: { height: 10, borderRadius: radius.pill, backgroundColor: 'rgba(255,255,255,0.25)', overflow: 'hidden' },
  goalFill: { height: '100%', borderRadius: radius.pill, backgroundColor: colors.gold },

  // כרטיס "ממשיכים"
  continueCard: { gap: spacing.sm, padding: spacing.lg, borderRadius: radius.lg, backgroundColor: colors.surface, ...SHADOW },
  continueTop: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  continueIcon: {
    width: 64,
    height: 64,
    borderRadius: radius.md,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  continueEmoji: { fontSize: 34, lineHeight: 44 },

  // התוכנית של היום
  section: { gap: spacing.sm },
  track: { flexDirection: 'row', justifyContent: 'space-between' },
  trackItem: { flex: 1, alignItems: 'center', gap: 4 },
  trackLine: {
    position: 'absolute',
    top: 27,
    // הקו יוצא מאמצע התחנה ומגיע לתחנה הבאה (בעברית: שמאלה)
    left: '-50%',
    width: '100%',
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.border,
  },
  trackLineDone: { backgroundColor: colors.success },
  station: {
    width: 58,
    height: 58,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    borderWidth: 3,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stationDone: { backgroundColor: colors.successSoft, borderColor: colors.success },
  stationSkipped: { opacity: 0.45 },
  stationActive: { borderColor: colors.primary, backgroundColor: colors.primarySoft, transform: [{ scale: 1.1 }] },
  stationEmoji: { fontSize: 26, lineHeight: 34 },

  // אריחים
  tiles: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  tile: { width: '47%', flexGrow: 1, gap: 2, padding: spacing.md, borderRadius: radius.lg },
  tileWide: { width: '31%' },
  // מעבר עכבר (במחשב): האריח "מתרומם" קצת
  lift: { transform: [{ translateY: -3 }], boxShadow: '0 10px 22px rgba(15, 23, 42, 0.12)' },

  // פריסת מחשב
  wideContent: { paddingVertical: spacing.xl, paddingHorizontal: spacing.xl },
  wideRow: { flexDirection: 'row', gap: spacing.xl, width: '100%', maxWidth: 1160, alignSelf: 'center', alignItems: 'flex-start' },
  wideMain: { flex: 1, gap: spacing.lg, minWidth: 0 },
  wideAside: { width: 340, gap: spacing.lg },
  heroBanner: { backgroundColor: colors.primary, borderRadius: radius.lg, padding: spacing.lg, paddingBottom: spacing.lg },
  panel: { padding: spacing.lg, borderRadius: radius.lg, backgroundColor: colors.surface, ...SHADOW },
  tileEmoji: { fontSize: 30, lineHeight: 40 },

  // מילת היום
  wordCard: { gap: spacing.sm, padding: spacing.lg, borderRadius: radius.lg, backgroundColor: colors.surface, ...SHADOW },
  wordBadge: { alignSelf: 'flex-start', backgroundColor: colors.gold, borderRadius: radius.pill, paddingHorizontal: spacing.sm, paddingVertical: 2 },
  wordRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  wordEmoji: { fontSize: 44, lineHeight: 56 },
  wordExample: { padding: spacing.sm, borderRadius: radius.md, backgroundColor: colors.background, gap: 2 },
});
