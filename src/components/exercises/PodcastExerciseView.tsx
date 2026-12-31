import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import AppText from '../AppText';
import ChoiceOption, { ChoiceState } from '../ChoiceOption';
import ProgressBar from '../ProgressBar';
import TapText from '../TapText';
import { getCastMember } from '../../content/cast';
import type { PodcastExercise } from '../../content/types';
import { speakLine, stopSpeaking } from '../../services/speech';
import { colors, englishText, radius, spacing } from '../../theme/theme';

type Props = {
  exercise: PodcastExercise;
  checked: boolean;
  onAnswerChange: (isCorrect: boolean | null) => void;
  onInput?: () => void; // נבחר/הוזן משהו שעוד לא שלם (בשביל אישור יציאה)
};

// כמה זמן לחכות לכל היותר לשורה, למקרה שהדפדפן לא מודיע שההקראה הסתיימה
const maxLineTime = (text: string, slow: boolean) => (1500 + text.length * 110) * (slow ? 3 : 1);

function Control({ label, a11y, active, onPress }: { label: string; a11y?: string; active?: boolean; onPress: () => void }) {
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

// פודקאסט: רק קול, בלי תמונות ובלי כתוביות (אלא אם פותחים את התמליל).
// ככה מתרגלים להבין אנגלית מדוברת, כמו ברדיו. אחרי ההאזנה עונים על שאלות.
export default function PodcastExerciseView({ exercise, checked, onAnswerChange, onInput }: Props) {
  const { lines } = exercise;
  const [lineIndex, setLineIndex] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const [listened, setListened] = useState(false);
  const [slow, setSlow] = useState(false);
  const [transcript, setTranscript] = useState(false);
  const [hebrew, setHebrew] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>(() => exercise.questions.map(() => null));
  const token = useRef(0);
  const slowRef = useRef(false);

  useEffect(
    () => () => {
      token.current++;
      stopSpeaking();
    },
    [],
  );

  function playFrom(i: number) {
    const myToken = ++token.current;
    if (i >= lines.length) {
      setPlaying(false);
      setListened(true);
      setLineIndex(lines.length - 1);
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
      setTimeout(() => {
        if (token.current === myToken) playFrom(i + 1);
      }, 500);
    };
    const isSlow = slowRef.current;
    const fallback = setTimeout(advance, maxLineTime(line.text, isSlow));
    speakLine(line.text, { speaker: line.speaker, slow: isSlow, onDone: advance });
  }

  function pause() {
    token.current++;
    stopSpeaking();
    setPlaying(false);
  }

  function toggleSlow() {
    const next = !slowRef.current;
    slowRef.current = next;
    setSlow(next);
    if (playing) playFrom(lineIndex);
  }

  // חוזרים 1 שורה אחורה (כמו "10 שניות אחורה" בנגן)
  function back() {
    playFrom(Math.max(0, lineIndex - 1));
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

  const speakers = [...new Set(lines.map((l) => l.speaker))];
  const current = lineIndex >= 0 ? lines[lineIndex] : null;
  const started = lineIndex >= 0;
  // בתמליל: רק השורות ששמעו עד עכשיו (או הכול אחרי האזנה מלאה)
  const shownLines = listened ? lines : lines.slice(0, lineIndex + 1);

  return (
    <>
      <AppText variant="caption">{exercise.prompt}</AppText>

      {/* ה"אולפן": המשתתפים, ומי מדבר עכשיו */}
      <View style={styles.studio}>
        <AppText variant="subtitle" color={colors.onPrimary} style={englishText}>🎙️ {exercise.title}</AppText>
        <View style={styles.hosts}>
          {speakers.map((speaker) => {
            const member = getCastMember(speaker);
            const talking = playing && current?.speaker === speaker;
            return (
              <View key={speaker} style={[styles.host, talking && styles.hostTalking]}>
                <AppText style={[styles.hostEmoji, !talking && styles.hostQuiet]}>{member.emoji}</AppText>
                <AppText variant="caption" color={colors.onPrimary}>{member.name}</AppText>
                {talking && <AppText variant="caption" color={colors.onPrimary}>🔊</AppText>}
              </View>
            );
          })}
        </View>
        {!started ? (
          <Pressable onPress={() => playFrom(0)} accessibilityRole="button" accessibilityLabel="האזנה לפודקאסט" style={({ pressed }) => [styles.bigPlay, pressed && styles.pressed]}>
            <AppText style={styles.bigPlayIcon}>▶️</AppText>
            <AppText variant="subtitle" color={colors.onPrimary}>לחצו להאזנה</AppText>
          </Pressable>
        ) : (
          <View style={styles.progress}>
            <ProgressBar progress={(lineIndex + (listened ? 1 : 0)) / lines.length} color={colors.accent} />
            <AppText variant="caption" color={colors.onPrimary}>
              {Math.min(lineIndex + 1, lines.length)} / {lines.length}
            </AppText>
          </View>
        )}
      </View>

      <View style={styles.controls}>
        {playing ? (
          <Control label="⏸ עצירה" onPress={pause} />
        ) : (
          <Control
            label={started && !listened ? '▶️ המשך' : '▶️ ניגון'}
            onPress={() => playFrom(started && !listened ? lineIndex : 0)}
          />
        )}
        {started && <Control label="↺ משפט אחורה" onPress={back} />}
        <Control label="🐢 איטי" a11y="השמעה איטית" active={slow} onPress={toggleSlow} />
        <Control label="📜 תמליל" active={transcript} onPress={() => setTranscript(!transcript)} />
      </View>
      {!transcript && !listened && (
        <AppText variant="caption" style={styles.center}>
          💡 נסו להאזין קודם בלי תמליל. אם קשה, פתחו אותו.
        </AppText>
      )}

      {transcript && (
        <View style={styles.transcript}>
          <Pressable onPress={() => setHebrew(!hebrew)} accessibilityRole="button" hitSlop={6}>
            <AppText variant="caption" color={colors.primary}>{hebrew ? 'הסתרת התרגום' : 'הצגת תרגום לעברית'}</AppText>
          </Pressable>
          {shownLines.length === 0 && <AppText variant="caption">התמליל יופיע כאן תוך כדי ההאזנה.</AppText>}
          {shownLines.map((line, i) => (
            <View key={i} style={[styles.line, i === lineIndex && playing && styles.lineNow]}>
              <AppText variant="caption">{getCastMember(line.speaker).emoji} {getCastMember(line.speaker).name}</AppText>
              <TapText text={line.text} />
              {hebrew && <AppText variant="caption" color={colors.text}>{line.translation}</AppText>}
            </View>
          ))}
        </View>
      )}

      {listened ? (
        exercise.questions.map((question, q) => (
          <View key={q} style={styles.question}>
            <AppText variant="subtitle">
              {q + 1}. {question.question}
            </AppText>
            {question.options.map((option, i) => (
              <ChoiceOption key={i} label={option} state={getState(q, i)} disabled={checked} onPress={() => select(q, i)} />
            ))}
          </View>
        ))
      ) : (
        <Pressable onPress={() => { pause(); setListened(true); }} accessibilityRole="button" hitSlop={8}>
          <AppText variant="caption" color={colors.primary} style={styles.center}>לדלג לשאלות</AppText>
        </Pressable>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  studio: { gap: spacing.md, padding: spacing.lg, borderRadius: radius.lg, backgroundColor: colors.primaryDark },
  hosts: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: spacing.md },
  host: { alignItems: 'center', padding: spacing.sm, borderRadius: radius.md },
  // מי שלא מדבר עכשיו: רק האימוג'י חיוור, השם נשאר קריא
  hostQuiet: { opacity: 0.6 },
  hostTalking: { opacity: 1, backgroundColor: 'rgba(255,255,255,0.15)' },
  hostEmoji: { fontSize: 40, lineHeight: 52 },
  bigPlay: { alignSelf: 'center', alignItems: 'center', gap: spacing.xs },
  bigPlayIcon: { fontSize: 44, lineHeight: 56 },
  progress: { gap: 4, alignItems: 'center' },
  controls: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: spacing.sm },
  control: { paddingHorizontal: spacing.md, paddingVertical: spacing.sm, borderRadius: radius.pill, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
  controlActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  pressed: { opacity: 0.8 },
  center: { textAlign: 'center' },
  transcript: { gap: spacing.sm, padding: spacing.md, borderRadius: radius.md, backgroundColor: colors.surface },
  line: { gap: 2, padding: spacing.xs, borderRadius: radius.sm },
  lineNow: { backgroundColor: colors.primarySoft },
  question: { gap: spacing.sm },
});
