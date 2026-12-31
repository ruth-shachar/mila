import { useEffect, useRef, useState } from 'react';
import { Animated, Platform, Pressable, StyleSheet, View } from 'react-native';
import AppText from '../AppText';
import ChoiceOption, { ChoiceState } from '../ChoiceOption';
import TapText from '../TapText';
import { getCastMember } from '../../content/cast';
import type { VideoExercise } from '../../content/types';
import { speakLine, stopSpeaking } from '../../services/speech';
import { useLearner } from '../../state/LearnerContext';
import { colors, englishText, radius, spacing } from '../../theme/theme';

type Props = {
  exercise: VideoExercise;
  checked: boolean;
  onAnswerChange: (isCorrect: boolean | null) => void;
  onInput?: () => void; // נבחר/הוזן משהו שעוד לא שלם (בשביל אישור יציאה)
};

// צבעי הסצנה: קיר בהיר ורצפת עץ
const SCENE = { wall: colors.sceneWall, floor: colors.sceneFloor };

// אנימציה: בדפדפן אין "native driver", אז משתמשים בו רק בטלפון
const useNativeDriver = Platform.OS !== 'web';

// כמה זמן לחכות לכל היותר לשורה, למקרה שהדפדפן לא מודיע שההקראה הסתיימה
const maxLineTime = (text: string, slow: boolean) => (1500 + text.length * 110) * (slow ? 3 : 1);

// כפתור קטן בשורת השליטה של הסרטון
function ControlButton({ label, a11y, active, onPress }: { label: string; a11y: string; active?: boolean; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={a11y}
      style={({ pressed }) => [styles.control, active && styles.controlActive, pressed && styles.pressed]}
    >
      <AppText variant="caption" color={active ? colors.onPrimary : colors.text}>{label}</AppText>
    </Pressable>
  );
}

// תרגיל סרטון: סצנה מונפשת. כל דמות מדברת בקול שלה, הדמות שמדברת "קופצת",
// בבועה מופיע המשפט באנגלית ומתחת כתוביות בעברית. אחרי הצפייה עונים על שאלות.
export default function VideoExerciseView({ exercise, checked, onAnswerChange, onInput }: Props) {
  const { lines } = exercise;
  const [lineIndex, setLineIndex] = useState(-1); // -1 = עוד לא התחילו
  const [playing, setPlaying] = useState(false);
  const [watched, setWatched] = useState(false); // צפו עד הסוף לפחות פעם אחת
  const [slow, setSlow] = useState(false);
  // תרגום לעברית: דלוק רק למתחילים (A1). מ-A2 ומעלה מתחיל כבוי, כדי להקשיב ולהבין לבד באנגלית
  const { level } = useLearner();
  const [subtitles, setSubtitles] = useState(level === 'A1');
  const [answers, setAnswers] = useState<(number | null)[]>(() => exercise.questions.map(() => null));
  // token = מספר "ההפעלה" הנוכחית. עצירה או הפעלה מחדש מחליפות אותו,
  // וכך הודעות מאוחרות מהקראה ישנה לא מקדמות את הסרטון בטעות.
  const token = useRef(0);
  // הקצב נשמר גם ב-ref, כדי שהשורות הבאות בסרטון ישתמשו תמיד בקצב העדכני
  const slowRef = useRef(false);
  const [bounce] = useState(() => new Animated.Value(1));
  // תמונה שקופצת: מתחילה קטנה וגדלה
  const [pop] = useState(() => new Animated.Value(1));

  // יציאה מהתרגיל: עוצרים הכול
  useEffect(
    () => () => {
      token.current++;
      stopSpeaking();
    },
    [],
  );

  // הדמות שמדברת קופצת קלות כל עוד היא מדברת
  useEffect(() => {
    if (!playing) {
      bounce.setValue(1);
      return;
    }
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(bounce, { toValue: 1.18, duration: 260, useNativeDriver }),
        Animated.timing(bounce, { toValue: 1, duration: 260, useNativeDriver }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [playing, lineIndex, bounce]);

  // כשמגיעה שורה עם תמונה, התמונה "קופצת" פנימה
  useEffect(() => {
    pop.setValue(0.4);
    Animated.spring(pop, { toValue: 1, friction: 5, useNativeDriver }).start();
  }, [lineIndex, pop]);

  // מנגן מהשורה i עד הסוף
  function playFrom(i: number) {
    const myToken = ++token.current;
    if (i >= lines.length) {
      setPlaying(false);
      setWatched(true);
      return;
    }
    setLineIndex(i);
    setPlaying(true);
    const line = lines[i];
    let advanced = false;
    const advance = () => {
      if (advanced || token.current !== myToken) return;
      advanced = true;
      clearTimeout(fallback);
      // הפסקה קצרה בין שורות, כמו בשיחה אמיתית
      setTimeout(() => {
        if (token.current === myToken) playFrom(i + 1);
      }, 450);
    };
    const isSlow = slowRef.current;
    const fallback = setTimeout(advance, maxLineTime(line.text, isSlow));
    speakLine(line.text, { speaker: line.speaker, slow: isSlow, onDone: advance });
  }

  // מחליפים קצב. אם הסרטון מתנגן, השורה הנוכחית מתחילה מחדש בקצב החדש
  function toggleSlow() {
    const next = !slowRef.current;
    slowRef.current = next;
    setSlow(next);
    if (playing) playFrom(lineIndex);
  }

  function pause() {
    token.current++;
    stopSpeaking();
    setPlaying(false);
  }

  function select(q: number, option: number) {
    const next = [...answers];
    next[q] = option;
    setAnswers(next);
    onInput?.();
    const allAnswered = next.every((a) => a !== null);
    const allCorrect = next.every((a, i) => a === exercise.questions[i].correctIndex);
    onAnswerChange(allAnswered ? allCorrect : null);
  }

  function getState(q: number, option: number): ChoiceState {
    const chosen = answers[q];
    if (!checked) return option === chosen ? 'selected' : 'idle';
    if (option === exercise.questions[q].correctIndex) return 'correct';
    if (option === chosen) return 'wrong';
    return 'faded';
  }

  // כל הדמויות בסצנה (כל אחת פעם אחת), לפי סדר ההופעה
  const speakers = [...new Set(lines.map((l) => l.speaker))];
  const current = lineIndex >= 0 ? lines[lineIndex] : null;
  const started = lineIndex >= 0;

  return (
    <>
      <AppText variant="caption">{exercise.prompt}</AppText>

      {/* ה"מסך" של הסרטון: חדר עם קיר ורצפה, חפצים, הדמויות ובועת דיבור */}
      <View style={styles.screen}>
        <View style={styles.wall} />
        <View style={styles.floor} />

        {/* שם הסרטון והמקום */}
        <View style={styles.titleChip}>
          <AppText variant="caption" color={colors.text} style={englishText}>
            {exercise.place} {exercise.title}
          </AppText>
        </View>

        {/* בועת הדיבור, או כפתור ניגון גדול לפני שמתחילים */}
        <View style={styles.bubbleArea}>
          {current ? (
            <View style={styles.bubble}>
              <AppText variant="caption">{getCastMember(current.speaker).name}</AppText>
              <TapText text={current.text} variant="subtitle" />
            </View>
          ) : (
            <Pressable
              onPress={() => playFrom(0)}
              accessibilityRole="button"
              accessibilityLabel="ניגון הסרטון"
              style={({ pressed }) => [styles.bigPlay, pressed && styles.pressed]}
            >
              <AppText style={styles.bigPlayIcon}>▶️</AppText>
              <AppText variant="subtitle" color={colors.text}>לחצו לצפייה</AppText>
            </Pressable>
          )}
        </View>

        {/* הבמה: חפצים ברקע, תמונה שקופצת, והדמויות על הרצפה */}
        <View style={styles.stage}>
          {exercise.props && (
            <View style={styles.props} importantForAccessibility="no-hide-descendants">
              {exercise.props.map((prop, i) => (
                <AppText key={i} style={styles.prop}>{prop}</AppText>
              ))}
            </View>
          )}

          {current?.show && (
            <Animated.View key={lineIndex} style={[styles.showCard, { transform: [{ scale: pop }] }]}>
              <AppText style={styles.showEmoji}>{current.show}</AppText>
            </Animated.View>
          )}

          <View style={styles.castRow}>
            {speakers.map((speaker) => {
              const member = getCastMember(speaker);
              const isTalking = current?.speaker === speaker;
              return (
                <Animated.View
                  key={speaker}
                  style={[
                    styles.character,
                    !isTalking && started && styles.characterQuiet,
                    isTalking && { transform: [{ scale: bounce }] },
                  ]}
                >
                  <AppText style={styles.characterEmoji}>{member.emoji}</AppText>
                  <AppText variant="caption" color={colors.text}>{member.name}</AppText>
                </Animated.View>
              );
            })}
          </View>
        </View>
      </View>

      {/* תרגום לעברית (אפשר להדליק ולכבות) */}
      {subtitles && current && (
        <AppText style={styles.subtitle}>{current.translation}</AppText>
      )}

      {/* שליטה בסרטון */}
      <View style={styles.controls}>
        {playing ? (
          <ControlButton label="⏸ עצירה" a11y="עצירה" onPress={pause} />
        ) : (
          <ControlButton
            label={started && !watched ? '▶️ המשך' : '▶️ ניגון'}
            a11y="ניגון"
            onPress={() => playFrom(started && !watched ? lineIndex : 0)}
          />
        )}
        <ControlButton label="⟲ מההתחלה" a11y="ניגון מההתחלה" onPress={() => playFrom(0)} />
        <ControlButton label="🐢 איטי" a11y="קצב איטי" active={slow} onPress={toggleSlow} />
        <ControlButton label="תרגום" a11y="תרגום לעברית" active={subtitles} onPress={() => setSubtitles(!subtitles)} />
      </View>
      {started && (
        <AppText variant="caption" style={styles.center}>
          {Math.min(lineIndex + 1, lines.length)} / {lines.length}
        </AppText>
      )}

      {/* השאלות מופיעות אחרי צפייה מלאה (או אם בוחרים לדלג) */}
      {watched ? (
        exercise.questions.map((question, q) => (
          <View key={q} style={styles.question}>
            <AppText variant="subtitle">
              {q + 1}. {question.question}
            </AppText>
            {question.options.map((option, i) => (
              <ChoiceOption
                key={i}
                label={option}
                state={getState(q, i)}
                disabled={checked}
                onPress={() => select(q, i)}
              />
            ))}
          </View>
        ))
      ) : (
        <Pressable onPress={() => { pause(); setWatched(true); }} accessibilityRole="button" hitSlop={8}>
          <AppText variant="caption" color={colors.primary} style={styles.center}>
            לדלג לשאלות
          </AppText>
        </Pressable>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  screen: {
    minHeight: 330,
    borderRadius: radius.lg,
    padding: spacing.md,
    gap: spacing.sm,
    overflow: 'hidden',
    backgroundColor: SCENE.wall,
  },
  // הקיר והרצפה: שני צבעים, כמו חדר
  wall: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: SCENE.wall },
  floor: { position: 'absolute', left: 0, right: 0, bottom: 0, height: 95, backgroundColor: SCENE.floor },
  titleChip: {
    alignSelf: 'flex-start',
    backgroundColor: colors.surface,
    borderRadius: radius.pill,
    paddingVertical: 2,
    paddingHorizontal: spacing.sm,
  },
  bubbleArea: { minHeight: 76, justifyContent: 'center' },
  bubble: {
    alignSelf: 'center',
    maxWidth: '92%',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    gap: 2,
    borderWidth: 2,
    borderColor: colors.primary,
  },
  bigPlay: { alignSelf: 'center', alignItems: 'center', gap: spacing.xs },
  bigPlayIcon: { fontSize: 48, lineHeight: 60 },
  stage: { flex: 1, minHeight: 190, justifyContent: 'flex-end' },
  // החפצים עומדים על קו הרצפה
  props: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 70,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.sm,
  },
  prop: { fontSize: 44, lineHeight: 56 },
  showCard: {
    position: 'absolute',
    alignSelf: 'center',
    top: 0,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderWidth: 3,
    borderColor: colors.accent,
  },
  showEmoji: { fontSize: 52, lineHeight: 66, textAlign: 'center' },
  castRow: { flexDirection: 'row', justifyContent: 'center', gap: spacing.lg },
  character: { alignItems: 'center' },
  characterQuiet: { opacity: 0.6 },
  characterEmoji: { fontSize: 58, lineHeight: 72 },
  subtitle: { textAlign: 'center' },
  controls: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: spacing.sm },
  control: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.primarySoft,
  },
  controlActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  pressed: { opacity: 0.7 },
  center: { textAlign: 'center' },
  question: { gap: spacing.sm, marginTop: spacing.sm },
});
