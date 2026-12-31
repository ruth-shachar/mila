import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { RouteProp, StackActions, useNavigation, useRoute } from '@react-navigation/native';
import AppText from '../components/AppText';
import Screen from '../components/Screen';
import Button from '../components/Button';
import ProgressBar from '../components/ProgressBar';
import ExerciseView from '../components/exercises/ExerciseView';
import LessonTipView from '../components/LessonTipView';
import { buildTestLesson, getLesson, getUnit, nextLessonAfter, units } from '../content';
import { useLearner } from '../state/LearnerContext';
import { buildReviewLesson, XP } from '../services/progress';
import { achievements, isUnlocked, unlockedIds } from '../services/achievements';
import { pickReaction } from '../content/reactions';
import { playSound } from '../services/sounds';
import { buildPracticeLesson, buildWordsPractice } from '../services/practice';
import { buildWeakPractice } from '../services/weakness';
import Confetti from '../components/Confetti';
import { isTestId, newTestSeed, TEST_PASS, testIdFor } from '../content/tests';
import { certificateStatus } from '../services/certificates';
import { getAnswerLines, getAnswerText, getExplanation, getQuestionText, isTeaching, levelBelow, type Exercise } from '../content/types';
import AnswerLines from '../components/AnswerLines';
import type { SpeakMode } from '../components/exercises/SpeakExerciseView';
import { clearActiveLesson, loadActiveLesson, saveActiveLesson, type StageAnswer } from '../services/activeLesson';
import type { RootStackParamList } from '../navigation/types';
import { colors, radius, spacing } from '../theme/theme';

// סוגי תרגילים שחוזרים בסוף השיעור אחרי טעות (סרטון, סיפור, שיחה ודיבור ארוכים מדי לחזרה)
const REPEATABLE: Exercise['type'][] = ['choice', 'fill', 'order', 'listen', 'match', 'picture', 'write'];

// הרמז מתחת ל"בדיקה" כשעוד לא ענו (הכפתור מושבת)
const WAITING_HINT: Partial<Record<Exercise['type'], string>> = {
  choice: 'בחרו תשובה כדי להמשיך',
  listen: 'בחרו תשובה כדי להמשיך',
  picture: 'בחרו תשובה כדי להמשיך',
  fill: 'בחרו מילה כדי להמשיך',
  order: 'סדרו את המילים כדי להמשיך',
  match: 'התאימו את כל הזוגות כדי להמשיך',
  write: 'כתבו תשובה כדי להמשיך',
  speak: 'אמרו או הקלידו את המשפט כדי להמשיך',
  dialogue: 'השלימו את השיחה כדי להמשיך',
  story: 'ענו על השאלות כדי להמשיך',
  video: 'ענו על השאלות כדי להמשיך',
  podcast: 'ענו על השאלות כדי להמשיך',
};

// מסך השיעור: עוברים על התרגילים אחד אחרי השני, ובסוף מסך סיום.
export default function LessonScreen() {
  const navigation = useNavigation();
  // route.params = הפרטים שמסך הבית שלח כשפתח את השיעור (כאן: lessonId)
  const route = useRoute<RouteProp<RootStackParamList, 'Lesson'>>();
  const learner = useLearner();
  // סבב חזרה: בונים "שיעור" מהתרגילים שהגיע זמנם. פעם אחת בלבד, כשהמסך נפתח,
  // כדי שהרשימה לא תשתנה תוך כדי תשובות.
  const isReview = 'review' in route.params;
  // תרגול חופשי: סבב חדש מבנק המילים, לפי הרמה של היחידה הנוכחית
  const isPractice = 'practice' in route.params || 'myWords' in route.params || 'weak' in route.params;
  // תרגול ממוקד בנושאים החלשים
  const isWeak = 'weak' in route.params;
  // תרגול של "המילים שלי" (קודם המילים הקשות)
  const isMyWords = 'myWords' in route.params;
  const level = learner.level;
  // העדפות מהשאלון: התרגול החופשי מותאם להן
  const prefs = { goal: learner.goal, focus: learner.focus };
  const [sessionLesson, setSessionLesson] = useState(() =>
    isReview ? buildReviewLesson(learner) : isWeak ? buildWeakPractice(learner) : isMyWords ? buildWordsPractice(Object.values(learner.myWords), level) : isPractice ? buildPracticeLesson(level, prefs) : undefined,
  );
  const lessonId = 'lessonId' in route.params ? route.params.lessonId : undefined;
  // מבחן סוף יחידה: השאלות נבחרות באקראי לכל ניסיון, וה-seed נשמר עם השיעור הפעיל.
  // ככה רענון או יציאה וחזרה מראים בדיוק את אותן שאלות באותו סדר
  const [testSeed] = useState(() =>
    lessonId && isTestId(lessonId) ? (loadActiveLesson(lessonId)?.seed ?? newTestSeed()) : undefined,
  );
  const [testLesson] = useState(() => (lessonId && testSeed ? buildTestLesson(lessonId, testSeed) : undefined));
  const lesson = lessonId ? (testLesson ?? getLesson(lessonId)) : sessionLesson;
  // שיעור שעצרו באמצעו (רענון, יציאה): ממשיכים מאותו שלב. רק בשיעורים מהמסלול, לא בסבבים
  const [resume] = useState(() => {
    if (!lessonId || !lesson) return undefined;
    const saved = loadActiveLesson(lessonId);
    if (!saved) return undefined;
    const repeatIds = saved.repeatIds.filter((id) => lesson.exercises.some((e) => e.id === id));
    // השלב שבו עצרו כבר נענה? ממשיכים לשלב שאחריו
    const stageIndex = saved.answers[saved.stageIndex] ? saved.stageIndex + 1 : saved.stageIndex;
    if (stageIndex < 0 || stageIndex >= lesson.exercises.length + repeatIds.length) return undefined;
    // הזמן שנספר: עד השמירה האחרונה (לא כל הזמן שהדף היה סגור)
    const startedAt = Date.now() - Math.max(0, saved.savedAt - saved.startedAt);
    return { ...saved, repeatIds, stageIndex, startedAt };
  });
  // סבב (חזרה או תרגול) ולא שיעור מהמסלול
  const isSession = isReview || isPractice;
  const isTest = !!lesson && isTestId(lesson.id);
  // הרמה של היחידה שהמבחן שלה (בשביל התעודה)
  const testLevel = isTest && lesson ? units.find((u) => testIdFor(u.id) === lesson.id)?.level : undefined;
  // שיעור ביחידה מתחת לרמה של הלומדים: מסמנים אותו כחזרה (כדי שלא ייראה כמו טעות)
  const lessonUnit = lesson ? units.find((u) => u.lessons.some((l) => l.id === lesson.id) || testIdFor(u.id) === lesson.id) : undefined;
  const belowLevel = !!lessonUnit && levelBelow(lessonUnit.level, learner.level);

  // index = באיזה תרגיל אנחנו (מתחיל מ-0)
  // answer = מה התרגיל דיווח: true = נכון, false = לא נכון, null = עוד לא ענו
  // checked = האם כבר לחצו "בדיקה" בתרגיל הנוכחי
  // correctCount = כמה תשובות נכונות היו עד עכשיו
  const [index, setIndex] = useState(resume?.stageIndex ?? 0);
  const [answer, setAnswer] = useState<boolean | null>(null);
  const [checked, setChecked] = useState(false);
  // touched = התחילו לענות בתרגיל הנוכחי (למשל שאלה אחת מתוך כמה בסרטון) ועוד לא בדקו
  const [touched, setTouched] = useState(false);
  const [correctCount, setCorrectCount] = useState(resume?.correctCount ?? 0);
  // מה ענו בכל שלב (נשמר, כדי להמשיך אחרי רענון)
  const [answers, setAnswers] = useState<Record<number, StageAnswer>>(resume?.answers ?? {});
  // הודעה "ממשיכים מהשלב שבו עצרת" (נעלמת אחרי השלב הראשון)
  const [resumed, setResumed] = useState(!!resume);
  // תרגיל דיבור: דיברו, הקלידו במקום, או דילגו
  const [speakMode, setSpeakMode] = useState<SpeakMode>('spoken');
  // showTip = האם להציג את כרטיס הטיפ (רק אם לשיעור יש טיפ, ורק בהתחלה)
  const [showTip, setShowTip] = useState(!resume);
  // unitFinished = השיעור הזה סגר את היחידה (מציגים על זה הודעה במסך הסיום)
  const [unitFinished, setUnitFinished] = useState(false);
  // מבחן סוף יחידה: האם עברו (80% ומעלה)
  const [testPassed, setTestPassed] = useState(false);
  // אישור יציאה באמצע שיעור
  const [confirmExit, setConfirmExit] = useState(false);
  // nextLevel = אם השיעור סגר את הרמה כולה, הרמה החדשה (למשל A2)
  const [nextLevel, setNextLevel] = useState<string | null>(null);
  // מתי התחיל השיעור, כדי לחשב כמה זמן למדו
  const [startedAt, setStartedAt] = useState(() => resume?.startedAt ?? Date.now());
  // combo = כמה תשובות נכונות ברצף, earned = נקודות בשיעור הזה, lastGain = נקודות בתרגיל האחרון
  const [combo, setCombo] = useState(resume?.combo ?? 0);
  // ניסיון נוסף אחרי טעות בתרגיל כתיבה: לא משנה את הניקוד, רק עוזר לזכור
  const [retrying, setRetrying] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const [retryResult, setRetryResult] = useState<boolean | null>(null);
  // תיקון טעויות: תרגילים שטעו בהם חוזרים פעם אחת בסוף השיעור
  const [repeats, setRepeats] = useState<Exercise[]>(() =>
    (resume?.repeatIds ?? []).flatMap((id) => {
      const original = lesson?.exercises.find((e) => e.id === id);
      return original ? [{ ...original, id: `${original.id}-again` }] : [];
    }),
  );
  // צפייה בשלב קודם (רק לקריאה, בלי לשנות תשובות). null = לא צופים
  const [viewIndex, setViewIndex] = useState<number | null>(null);
  const [earned, setEarned] = useState(resume?.earned ?? 0);
  const [lastGain, setLastGain] = useState(0);
  // פירוק הנקודות (בשביל ההסבר במסך הסיום): כמה מבונוס רצף, כמה מבונוס הסיום, וכמה רצף בתרגיל האחרון
  const [comboEarned, setComboEarned] = useState(resume?.comboEarned ?? 0);
  const [finishBonus, setFinishBonus] = useState(0);
  const [lastCombo, setLastCombo] = useState(0);
  // reaction = המשפט במשוב (נבחר באקראי בזמן הבדיקה)
  const [reaction, setReaction] = useState('');
  // ההישגים שכבר היו פתוחים בהתחלה, כדי להראות בסוף מה חדש
  const [unlockedAtStart, setUnlockedAtStart] = useState(() => unlockedIds(learner));

  // שומרים איפה עומדים בשיעור בכל שינוי שלב או תשובה (רק אחרי שהתחילו, ועד הסיום)
  const stepCount = lesson ? lesson.exercises.length + repeats.length : 0;
  useEffect(() => {
    if (!lessonId || !lesson || index >= stepCount) return;
    // בשלב הראשון: שומרים רק אחרי שהתחילו באמת (עברו את מסך ההסבר או התחילו לענות)
    const begun = touched || answer !== null || (!!lesson.tip && !showTip);
    if (index === 0 && Object.keys(answers).length === 0 && !begun) return;
    saveActiveLesson({
      lessonId,
      stageIndex: index,
      answers,
      startedAt,
      correctCount,
      combo,
      earned,
      comboEarned,
      repeatIds: repeats.map((e) => e.id.replace(/-again$/, '')),
      seed: testSeed,
    });
  }, [lessonId, lesson, index, stepCount, answers, startedAt, correctCount, combo, earned, comboEarned, repeats, touched, answer, showTip, testSeed]);

  // ---------- שיעור שעוד לא כתבנו ----------
  // (חייב לבוא אחרי ה-useState: React דורש שה-hooks ירוצו תמיד, באותו סדר)
  if (!lesson && isReview) {
    return (
      <Screen scroll={false} contentStyle={styles.finish}>
        <AppText style={styles.finishEmoji}>🌿</AppText>
        <AppText variant="title" color={colors.primary} style={styles.center}>
          אין כרגע מה לחזור
        </AppText>
        <View style={styles.finishButtons}>
          <Button title="חזרה" onPress={() => navigation.goBack()} />
        </View>
      </Screen>
    );
  }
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

  // כל השלבים (שאלות וכרטיסי לימוד), ובסוף התרגילים לתיקון טעויות
  const steps = [...lesson.exercises, ...repeats];
  const total = steps.length;
  // רק השאלות נספרות בציון (כרטיסי לימוד הם בלי תשובה)
  const questionCount = lesson.exercises.filter((e) => !isTeaching(e)).length;
  const finished = index >= total;

  // מתחילים את השיעור מההתחלה
  function restart() {
    if (lessonId) clearActiveLesson(lessonId);
    setAnswers({});
    setResumed(false);
    setSpeakMode('spoken');
    setRepeats([]);
    setViewIndex(null);
    setRetrying(false);
    setRetryResult(null);
    setIndex(0);
    setAnswer(null);
    setTouched(false);
    setChecked(false);
    setCorrectCount(0);
    setUnitFinished(false);
    setStartedAt(Date.now());
    setCombo(0);
    setEarned(0);
    setComboEarned(0);
    setFinishBonus(0);
    setUnlockedAtStart(unlockedIds(learner));
  }

  // ---------- מסך סיום ----------
  if (finished) {
    // השיעור הבא במסלול (אם יש)
    const nextLesson = !isSession ? nextLessonAfter(lesson.id) : undefined;
    // הישגים שנפתחו עכשיו
    const newAchievements = achievements.filter(
      (a) => isUnlocked(a, learner) && !unlockedAtStart.includes(a.id),
    );
    return (
      <Screen scroll={false} contentStyle={styles.finish}>
        <AppText style={styles.finishEmoji}>🎉</AppText>
        <AppText variant="title" color={colors.primary} style={styles.center}>
          {isTest
            ? testPassed
              ? '🏅 עברתם את המבחן!'
              : 'כמעט! צריך 80% כדי לעבור'
            : isReview
              ? 'סיימתם את החזרה!'
              : isPractice
                ? 'סיימתם סבב תרגול!'
                : 'סיימתם את השיעור!'}
        </AppText>
        <AppText variant="subtitle" style={styles.center}>
          {correctCount} מתוך {questionCount} תשובות נכונות
        </AppText>
        <AppText variant="caption" style={styles.center}>
          {correctCount === questionCount ? 'מושלם! אף טעות 🌟' : 'כל תרגול מקרב אתכם. ממשיכים!'}
        </AppText>
        <View style={styles.xpBadge}>
          <AppText variant="subtitle" color={colors.onAccent}>⭐ {earned} נקודות</AppText>
        </View>
        {/* מאיפה הגיעו הנקודות, ואיך מרוויחים אותן */}
        <View style={styles.scoreCard}>
          <AppText variant="subtitle">איך צברתם את הנקודות</AppText>
          <View style={styles.scoreRow}>
            <AppText style={styles.flex}>✏️ תשובות</AppText>
            <AppText>+{earned - comboEarned - finishBonus}</AppText>
          </View>
          {comboEarned > 0 && (
            <View style={styles.scoreRow}>
              <AppText style={styles.flex}>🔥 בונוס רצף</AppText>
              <AppText>+{comboEarned}</AppText>
            </View>
          )}
          {finishBonus > 0 && (
            <View style={styles.scoreRow}>
              <AppText style={styles.flex}>{isSession ? '🏁 סיום הסבב' : correctCount === questionCount ? '🏁 סיום שיעור + בונוס בלי טעויות' : '🏁 סיום השיעור'}</AppText>
              <AppText>+{finishBonus}</AppText>
            </View>
          )}
          <AppText variant="caption">
            {`תשובה נכונה: ${XP.correct} · ניסיון: ${XP.tried} · מהתשובה הנכונה השלישית ברצף: עוד ${XP.comboBonus} · סיום שיעור בפעם הראשונה: ${XP.lesson}, ובלי טעויות עוד ${XP.perfect}. שלב שכבר קיבלתם עליו נקודות לא נותן אותן שוב.`}
          </AppText>
        </View>
        {newAchievements.map((a) => (
          <View key={a.id} style={styles.achievement}>
            <AppText style={styles.achievementEmoji}>{a.emoji}</AppText>
            <View style={styles.achievementText}>
              <AppText variant="caption">הישג חדש!</AppText>
              <AppText variant="subtitle">{a.title}</AppText>
            </View>
          </View>
        ))}
        {/* מבחן שהשלים רמה שלמה: מגיעה תעודה */}
        {isTest && testPassed && testLevel && certificateStatus(learner, testLevel).earned && (
          <Button
            title={`🎓 לתעודת רמה ${testLevel}`}
            onPress={() => navigation.navigate('Certificate', { level: testLevel })}
          />
        )}
        {isTest && !testPassed && (
          <AppText variant="caption" style={styles.center}>
            אפשר לחזור על השיעורים ולנסות שוב. כל ניסיון מחזק את הזיכרון 💪
          </AppText>
        )}
        {unitFinished && (
          <AppText variant="subtitle" color={colors.primary} style={styles.center}>
            {nextLevel
              ? `🚀 סיימתם את כל הרמה! עליתם לרמה ${nextLevel}`
              : '🏆 סיימתם את כל היחידה! היחידה הבאה מחכה לכם.'}
          </AppText>
        )}
        <View style={styles.finishButtons}>
          {/* בתרגול חופשי: סבב חדש עם תרגילים אחרים */}
          {isPractice && (
            <Button
              title="עוד סבב 💪"
              onPress={() => {
                setSessionLesson(
                  isWeak ? buildWeakPractice(learner) : isMyWords ? buildWordsPractice(Object.values(learner.myWords), level) : buildPracticeLesson(level, prefs),
                );
                restart();
              }}
            />
          )}
          {/* שיעור מהמסלול: הכפתור הראשי ממשיך לשיעור הבא, ובסוף יחידה חוזרים למסלול */}
          {!isSession && !(isTest && !testPassed) && (
            nextLesson ? (
              <Button
                title={`השיעור הבא: ${nextLesson.title} ←`}
                onPress={() => navigation.dispatch(StackActions.replace('Lesson', { lessonId: nextLesson.id }))}
              />
            ) : (
              <Button title="🗺️ למסלול" onPress={() => navigation.navigate('Tabs', { screen: 'Map' })} />
            )
          )}
          <Button
            title={isSession ? 'סגירה' : 'לחזרה לבית'}
            variant={isPractice || (!isSession && !(isTest && !testPassed)) ? 'secondary' : 'primary'}
            onPress={() => navigation.goBack()}
          />
          {!isSession && <Button title="לתרגל שוב" variant="secondary" onPress={restart} />}
        </View>
        {/* חגיגה! */}
        {(!isTest || testPassed) && <Confetti />}
      </Screen>
    );
  }

  // ---------- כרטיס טיפ (לפני התרגיל הראשון) ----------
  if (lesson.tip && showTip) {
    return (
      <Screen>
        {/* יציאה מהשיעור (עוד לא התחילו, אז אין מה לאבד) */}
        <Pressable
          onPress={() => navigation.goBack()}
          accessibilityRole="button"
          accessibilityLabel="יציאה מהשיעור"
          hitSlop={12}
          style={styles.tipClose}
        >
          <AppText variant="subtitle" color={colors.textMuted}>✕ יציאה</AppText>
        </Pressable>
        <LessonTipView tip={lesson.tip} onStart={() => setShowTip(false)} />
      </Screen>
    );
  }

  // ---------- תרגיל ----------
  const exercise = steps[index];
  // האם יציאה עכשיו מאבדת משהו (ואז שואלים קודם)
  const pending = (answer !== null || touched) && !checked;
  const exitLoses = isSession ? index > 0 || pending : pending;
  // האם זה תרגיל שחוזר לתיקון טעות (לא נספר בציון)
  const isRepeat = index >= lesson.exercises.length;
  const viewed = viewIndex !== null ? steps[viewIndex] : undefined;
  // כרטיס לימוד: אין בדיקה, רק "המשך"
  const teaching = isTeaching(exercise);
  const isCorrect = answer === true;
  const answerText = getAnswerText(exercise);
  const questionText = getQuestionText(exercise);
  const explanation = getExplanation(exercise);

  // מפתח השלב (תרגיל חוזר = אותו שלב כמו המקורי)
  const stageKey = `${lesson.id}|${exercise.id.replace(/-again$/, '')}`;

  // דילוג על תרגיל דיבור: לא נכון ולא טעות. בלי נקודות, בלי רצף, ובלי קידום משימות או סטטיסטיקה
  function skipStage() {
    setSpeakMode('skipped');
    setAnswer(null);
    setChecked(true);
    setLastGain(0);
    setAnswers({ ...answers, [index]: 'skip' });
  }

  function check() {
    setChecked(true);
    setAnswers({ ...answers, [index]: isCorrect ? 'right' : 'wrong' });
    if (isCorrect && !isRepeat) setCorrectCount(correctCount + 1);
    // טעות: התרגיל יחזור פעם אחת בסוף השיעור (לא במבחנים)
    if (!isCorrect && !isRepeat && !isTest && REPEATABLE.includes(exercise.type)) {
      setRepeats([...repeats, { ...exercise, id: `${exercise.id}-again` }]);
    }
    // נקודות: על תשובה נכונה, ובונוס מהשלישית ברצף
    const streak = isCorrect ? combo + 1 : 0;
    const base = isCorrect ? XP.correct : XP.tried;
    // בשיעור מהמסלול: כל שלב נותן נקודות פעם אחת. חזרה על שלב נותנת רק את השיפור (טעות ← נכון),
    // ובונוס הרצף רק כשהשלב נותן נקודות בפעם הראשונה. (בסבבי חזרה ותרגול: כמו תמיד)
    const already = isSession ? 0 : (learner.stageXp[stageKey] ?? 0);
    const baseGain = Math.max(0, base - already);
    const comboPart = isCorrect && streak >= 3 && already === 0 ? XP.comboBonus : 0;
    const gain = baseGain + comboPart;
    setLastCombo(comboPart);
    setComboEarned(comboEarned + comboPart);
    if (!isSession && baseGain > 0) learner.stageAwarded(stageKey, base);
    setCombo(streak);
    setLastGain(gain);
    setEarned(earned + gain);
    setReaction(pickReaction(isCorrect, streak));
    if (gain > 0) learner.earnXp(gain);
    playSound(isCorrect ? 'correct' : 'wrong');
    // נספר ליעד היומי ולרצף, ומעדכן את כרטיס החזרה של התרגיל
    // תרגיל חוזר לא משנה את החזרה החכמה ואת הסטטיסטיקה (נספר רק הניסיון הראשון)
    // הקלדה במקום דיבור נספרת כתרגול רגיל, לא כ"תרגיל דיבור מוצלח"
    if (!isRepeat) learner.exerciseChecked(exercise, isCorrect, isReview, exercise.type === 'speak' && speakMode === 'spoken');
  }

  // עוברים לתרגיל הבא ומנקים את התשובה. אחרי התרגיל האחרון: שומרים שהשיעור הושלם.
  function next() {
    // בונוס סיום: סבב, או שיעור (ועוד בונוס אם לא היו טעויות)
    if (index + 1 === total) {
      const perfect = !isSession && correctCount === questionCount;
      // בונוס סיום שיעור: רק בפעם הראשונה שמסיימים אותו (סבבים: תמיד)
      const firstTime = !learner.completedLessonIds.includes(lesson?.id ?? '');
      const bonus = isSession ? XP.session : firstTime ? XP.lesson + (perfect ? XP.perfect : 0) : 0;
      setEarned(earned + bonus);
      setFinishBonus(bonus);
      learner.earnXp(bonus, perfect);
      playSound('finish');
      if (lessonId) clearActiveLesson(lessonId);
    }
    if (isTest && lesson && index + 1 === total) {
      // מבחן: נחשב כעובר רק עם 80% ומעלה
      const passed = correctCount / Math.max(questionCount, 1) >= TEST_PASS;
      setTestPassed(passed);
      if (passed) learner.lessonCompleted(lesson.id, Math.round((Date.now() - startedAt) / 1000));
    } else if (isSession && index + 1 === total) {
      // סבב: רק מוסיפים את הזמן (אין שיעור לסמן כהושלם)
      learner.sessionCompleted(isReview ? 'review' : 'practice', Math.round((Date.now() - startedAt) / 1000));
    } else if (lesson && index + 1 === total) {
      // האם השיעור הזה סוגר את היחידה הנוכחית? (כל שאר השיעורים בה כבר הושלמו)
      const unit = getUnit(learner.currentUnitId);
      const closesUnit =
        !!unit &&
        unit.lessons.some((l) => l.id === lesson.id) &&
        unit.lessons.every((l) => l.id === lesson.id || learner.completedLessonIds.includes(l.id));
      setUnitFinished(closesUnit);
      const nextUnit = unit && closesUnit ? units[units.indexOf(unit) + 1] : undefined;
      setNextLevel(nextUnit && nextUnit.level !== unit?.level ? nextUnit.level : null);
      const seconds = Math.round((Date.now() - startedAt) / 1000);
      learner.lessonCompleted(lesson.id, seconds);
    }
    setIndex(index + 1);
    setAnswer(null);
    setTouched(false);
    setChecked(false);
    setSpeakMode('spoken');
    setResumed(false);
    setRetrying(false);
    setRetryResult(null);
    setViewIndex(null);
  }

  // מתחילים ניסיון כתיבה נוסף (שדה ריק)
  function startRetry() {
    setRetrying(true);
    setRetryResult(null);
    setAnswer(null);
    setRetryCount(retryCount + 1);
  }

  function checkRetry() {
    const ok = answer === true;
    setRetryResult(ok);
    playSound(ok ? 'correct' : 'wrong');
  }

  // הפס מתמלא כשמסיימים כל תרגיל (אחרי הבדיקה)
  const progress = (index + (checked ? 1 : 0)) / total;

  // הפס התחתון: לפני הבדיקה רק כפתור. אחרי הבדיקה הוא נצבע (ירוק או אלמוג) ומראה משוב.
  const retryFooter = (
    <>
      {retryResult !== null && (
        <View style={styles.feedback}>
          <View style={styles.feedbackTitle}>
            <AppText style={styles.feedbackEmoji}>{retryResult ? '🎉' : '💪'}</AppText>
            <AppText variant="subtitle" color={retryResult ? colors.successDark : colors.accentDark} style={styles.flex}>
              {retryResult ? 'יפה! עכשיו זה נכון ✓' : 'עוד לא מדויק. אפשר לנסות שוב'}
            </AppText>
          </View>
          {!retryResult && (
            <>
              <AppText>התשובה הנכונה:</AppText>
              <AnswerLines lines={getAnswerLines(exercise)} />
            </>
          )}
        </View>
      )}
      {retryResult === null ? (
        <Button title="בדיקה" disabled={answer === null} onPress={checkRetry} />
      ) : (
        <>
          {!retryResult && <Button title="✍️ לנסות שוב" variant="secondary" onPress={startRetry} />}
          <Button title={index + 1 === total ? (isSession ? 'לסיום הסבב' : 'לסיום השיעור') : 'המשך'} onPress={next} />
        </>
      )}
    </>
  );

  // בזמן צפייה בשלב קודם: מעבר אחורה, או חזרה לתרגיל הנוכחי
  const viewFooter = (
    <>
      {viewIndex !== null && viewIndex > 0 && (
        <Button title="→ לשלב הקודם" variant="secondary" onPress={() => setViewIndex(viewIndex - 1)} />
      )}
      {viewIndex !== null && viewIndex + 1 < index && (
        <Button title="לשלב הבא" variant="secondary" onPress={() => setViewIndex(viewIndex + 1)} />
      )}
      <Button title="חזרה לתרגיל הנוכחי ←" onPress={() => setViewIndex(null)} />
    </>
  );

  const footer = viewed ? viewFooter : retrying ? retryFooter : (
    <>
      {checked && speakMode === 'skipped' && (
        <View style={styles.feedback}>
          <View style={styles.feedbackTitle}>
            <AppText style={styles.feedbackEmoji}>⏭️</AppText>
            <AppText variant="subtitle" style={styles.flex}>דילגתם על התרגיל</AppText>
          </View>
          <AppText variant="caption" color={colors.text}>הוא לא נספר, ואפשר לתרגל דיבור בפעם אחרת.</AppText>
        </View>
      )}
      {checked && speakMode !== 'skipped' && (
        <View style={styles.feedback}>
          <View style={styles.feedbackTitle}>
            <AppText style={styles.feedbackEmoji}>{isCorrect ? '✅' : '💪'}</AppText>
            <AppText variant="subtitle" color={isCorrect ? colors.successDark : colors.accentDark} style={styles.flex}>
              {reaction}
            </AppText>
            {lastGain > 0 ? (
              <AppText variant="caption" color={colors.text}>
                +{lastGain} ⭐{lastCombo > 0 ? ` (כולל ${lastCombo} בונוס רצף)` : ''}
              </AppText>
            ) : (
              <AppText variant="caption" color={colors.textMuted}>⭐ כבר נספר</AppText>
            )}
          </View>
          {isCorrect ? (
            <AppText>
              {/* בהאזנה השאלה והתשובה זהות, אז אין טעם לכתוב "three = three" */}
              {questionText === answerText ? answerText : `${questionText} = ${answerText}`}
            </AppText>
          ) : (
            <>
              <AppText>התשובה הנכונה:</AppText>
              <AnswerLines lines={getAnswerLines(exercise)} />
            </>
          )}
          {/* הסבר קצר (אם יש לתרגיל), גם בתשובה נכונה וגם בטעות */}
          {explanation && <AppText variant="caption" color={colors.text}>💡 {explanation}</AppText>}
        </View>
      )}
      {/* לפני הבדיקה: "בדיקה" (פעיל רק אחרי שענו). אחרי: "המשך" */}
      {/* אחרי טעות בכתיבה: אפשר לכתוב שוב, אחרי שראינו את ההסבר */}
      {checked && !isCorrect && exercise.type === 'write' && (
        <Button title="✍️ לנסות לכתוב שוב" variant="secondary" onPress={startRetry} />
      )}
      {checked || teaching ? (
        <Button
          title={index + 1 === total ? (isSession ? 'לסיום הסבב' : 'לסיום השיעור') : teaching ? 'הבנתי, ממשיכים' : 'המשך'}
          onPress={next}
        />
      ) : (
        <>
          {/* "בדיקה" מושבת עד שעונים: רמז קצר מה צריך לעשות */}
          {answer === null && (
            <AppText variant="caption" style={styles.center}>
              {WAITING_HINT[exercise.type] ?? 'ענו על השאלה כדי להמשיך'}
            </AppText>
          )}
          <Button title="בדיקה" disabled={answer === null} onPress={check} />
        </>
      )}
    </>
  );

  return (
    <Screen
      footer={footer}
      footerStyle={
        viewed
          ? undefined
          : retrying
          ? retryResult === null ? undefined : retryResult ? styles.footerCorrect : styles.footerWrong
          : checked && speakMode !== 'skipped' ? (isCorrect ? styles.footerCorrect : styles.footerWrong) : undefined
      }
    >
        {/* כפתור יציאה, פס התקדמות ומספר התרגיל */}
        <View style={styles.top}>
          <View style={styles.topRow}>
            <Pressable
              // שואלים רק כשיש מה לאבד: בשיעור, תשובה שנבחרה ועוד לא נבדקה (המיקום עצמו נשמר).
              // בסבב חזרה/תרגול (שלא נשמר): כשכבר התחילו
              onPress={() => (exitLoses ? setConfirmExit(true) : navigation.goBack())}
              accessibilityRole="button"
              accessibilityLabel="יציאה מהשיעור"
              hitSlop={12}
            >
              <AppText variant="subtitle" color={colors.textMuted}>✕</AppText>
            </Pressable>
            <View style={styles.bar}>
              <ProgressBar progress={progress} />
            </View>
            {/* חזרה לצפייה בשלב הקודם (רק לקריאה) */}
            {index > 0 && !viewed && (
              <Pressable
                onPress={() => setViewIndex(index - 1)}
                accessibilityRole="button"
                accessibilityLabel="לצפות בשלב הקודם"
                hitSlop={8}
                style={({ pressed }) => [styles.backChip, pressed && styles.pressedChip]}
              >
                <AppText variant="caption" color={colors.primary}>→ הקודם</AppText>
              </Pressable>
            )}
          </View>
          <AppText variant="caption">
            {viewed
              ? `👀 מצב צפייה · שלב ${(viewIndex ?? 0) + 1} (אי אפשר לשנות תשובות)`
              : `${lesson.title} · שלב ${index + 1} מתוך ${total}${combo >= 3 ? ` · 🔥 ${combo} ברצף` : ''}`}
          </AppText>
        </View>

        {confirmExit && (
          <View style={styles.exitBox}>
            <AppText variant="subtitle">{isSession ? (isReview ? 'לצאת מהחזרה?' : 'לצאת מהתרגול?') : 'לצאת מהשיעור?'}</AppText>
            <AppText variant="caption" color={colors.text}>
              {isSession
                ? 'הכוכבים שצברתם נשמרו, אבל הסבב הזה לא יישמר ובפעם הבאה יתחיל סבב חדש.'
                : 'ההתקדמות נשמרה ותמשיכו מאותו שלב. רק התשובה שבחרתם ועוד לא בדקתם לא תישמר.'}
            </AppText>
            <View style={styles.exitButtons}>
              <View style={styles.flex}>
                <Button title="להישאר" onPress={() => setConfirmExit(false)} />
              </View>
              <View style={styles.flex}>
                <Button
                  title="לצאת"
                  variant="secondary"
                  // לא מוחקים את המיקום השמור: חוזרים לשיעור וממשיכים מאותו שלב
                  onPress={() => navigation.goBack()}
                />
              </View>
            </View>
          </View>
        )}

        {/* התרגיל עצמו. key = מזהה התרגיל, כדי שכל תרגיל חדש יתחיל נקי */}
        {/* צפייה בשלב קודם: כרטיס לימוד מוצג כמו שהוא, ושאלה מוצגת עם התשובה הנכונה */}
        {viewed &&
          (isTeaching(viewed) ? (
            <ExerciseView key={`view-${viewed.id}`} exercise={viewed} checked onAnswerChange={() => {}} />
          ) : (
            <View style={styles.viewCard}>
              <AppText variant="caption">{'prompt' in viewed ? viewed.prompt : ''}</AppText>
              {getQuestionText(viewed) !== getAnswerText(viewed) && (
                <AppText variant="subtitle">{getQuestionText(viewed)}</AppText>
              )}
              <AppText color={colors.text}>✅ התשובה הנכונה:</AppText>
              <AnswerLines lines={getAnswerLines(viewed)} color={colors.primary} big />
              {getExplanation(viewed) && <AppText variant="caption" color={colors.text}>💡 {getExplanation(viewed)}</AppText>}
            </View>
          ))}

        {/* התרגיל הנוכחי נשאר "חי" גם בזמן צפייה (רק מוסתר), כדי שלא תאבד התשובה */}
        <View style={viewed ? styles.hidden : styles.current}>
          {belowLevel && index === 0 && lessonUnit && (
            <View style={styles.repeatBanner}>
              <AppText variant="subtitle">🔁 חזרה על רמה {lessonUnit.level}</AppText>
              <AppText variant="caption" color={colors.text}>
                השיעור הזה מתחת לרמה שלכם ({learner.level}), אז הוא אמור להיות קל יותר. מעולה לרענון!
              </AppText>
            </View>
          )}
          {resumed && (
            <View style={styles.repeatBanner}>
              <AppText variant="subtitle">↩️ ממשיכים מהשלב שבו עצרתם</AppText>
            </View>
          )}
          {isRepeat && (
            <View style={styles.repeatBanner}>
              <AppText variant="subtitle">🔁 תיקון טעויות</AppText>
              <AppText variant="caption" color={colors.text}>עוד ניסיון לתרגיל שטעיתם בו קודם. הפעם זה לא משנה את הציון, רק עוזר לזכור.</AppText>
            </View>
          )}
          <ExerciseView
            key={`${exercise.id}-${retrying ? retryCount : 0}`}
            exercise={exercise}
            checked={retrying ? retryResult !== null : checked}
            onAnswerChange={setAnswer}
            onInput={() => setTouched(true)}
            onSpeakModeChange={(mode) => (mode === 'skipped' ? skipStage() : setSpeakMode(mode))}
          />
        </View>

      </Screen>
  );
}

const styles = StyleSheet.create({
  top: { gap: spacing.xs },
  backChip: { paddingHorizontal: spacing.sm, paddingVertical: 4, borderRadius: radius.pill, borderWidth: 1, borderColor: colors.border },
  pressedChip: { opacity: 0.7 },
  viewCard: { gap: spacing.sm, padding: spacing.md, borderRadius: radius.md, backgroundColor: colors.surface },
  current: { gap: spacing.lg },
  hidden: { display: 'none' },
  repeatBanner: { gap: 2, padding: spacing.md, borderRadius: radius.md, backgroundColor: colors.yellowSoft },
  feedback: { gap: spacing.xs },
  feedbackEmoji: { fontSize: 24, lineHeight: 32 },
  // הפס התחתון נצבע לפי התשובה
  footerCorrect: { backgroundColor: colors.successSoft, borderTopColor: colors.success, borderTopWidth: 2 },
  footerWrong: { backgroundColor: colors.accentSoft, borderTopColor: colors.accent, borderTopWidth: 2 },
  finish: { justifyContent: 'center', gap: spacing.md },
  // lineHeight חייב להיות גדול מגודל האימוג'י, אחרת בטלפון הוא נחתך
  finishEmoji: { fontSize: 64, lineHeight: 80, textAlign: 'center' },
  center: { textAlign: 'center' },
  finishButtons: { marginTop: spacing.md, gap: spacing.sm },
  topRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  bar: { flex: 1 },
  flex: { flex: 1 },
  tipClose: { alignSelf: 'flex-start' },
  exitBox: { gap: spacing.xs, padding: spacing.md, borderRadius: radius.md, backgroundColor: colors.accentSoft },
  exitButtons: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.xs },
  feedbackTitle: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  scoreCard: { gap: spacing.xs, padding: spacing.md, borderRadius: radius.md, backgroundColor: colors.surface },
  scoreRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  xpBadge: {
    alignSelf: 'center',
    backgroundColor: colors.accent,
    borderRadius: radius.pill,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
  },
  achievement: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.primarySoft,
  },
  achievementEmoji: { fontSize: 36, lineHeight: 46 },
  achievementText: { flex: 1 },
});
