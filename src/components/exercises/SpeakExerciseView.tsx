import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import AppText from '../AppText';
import SpeakButton from '../SpeakButton';
import type { SpeakExercise } from '../../content/types';
import { checkSpeech, SpeechResult } from '../../services/pronunciation';
import { isRecognitionSupported, listenEnglish } from '../../services/recognition';
import { stopSpeaking } from '../../services/speech';
import { colors, englishText, ltrRow, radius, spacing } from '../../theme/theme';

type Props = {
  exercise: SpeakExercise;
  checked: boolean; // האם כבר לחצו "בדיקה"
  onAnswerChange: (isCorrect: boolean | null) => void;
};

// אחרי כמה ניסיונות לא מוצלחים מאפשרים להמשיך
const MAX_TRIES = 3;

// הודעה ברורה לכל סוג תקלה
function errorText(code: string): string {
  switch (code) {
    case 'not-allowed':
    case 'service-not-allowed':
      return 'צריך לאשר לדפדפן גישה למיקרופון (בחלון שקופץ, או ליד שורת הכתובת).';
    case 'no-speech':
      return 'לא שמענו כלום. נסו שוב, ודברו קרוב למיקרופון.';
    case 'network':
      return 'זיהוי הדיבור צריך חיבור לאינטרנט.';
    case 'audio-capture':
      return 'לא מצאנו מיקרופון במכשיר.';
    default:
      return 'משהו השתבש. נסו שוב.';
  }
}

// תרגיל דיבור: שומעים את המשפט, לוחצים על המיקרופון ואומרים אותו.
// כל מילה שנשמעה נצבעת בירוק, ומילה שלא נשמעה באלמוג. אפשר לנסות כמה פעמים.
export default function SpeakExerciseView({ exercise, checked, onAnswerChange }: Props) {
  const supported = isRecognitionSupported();
  const [listening, setListening] = useState(false);
  const [result, setResult] = useState<SpeechResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [skipped, setSkipped] = useState(false);
  // כמה ניסיונות היו, והאם כבר הצליחו פעם אחת
  const [attempts, setAttempts] = useState(0);
  const [passedOnce, setPassedOnce] = useState(false);
  // הפונקציה שעוצרת את ההקשבה (כדי לעצור אם יוצאים מהתרגיל באמצע)
  const stopRef = useRef<(() => void) | null>(null);

  useEffect(() => () => stopRef.current?.(), []);

  function startListening() {
    stopSpeaking(); // שהמיקרופון לא ישמע את הרמקול
    setError(null);
    setListening(true);
    stopRef.current = listenEnglish({
      onResult: (alternatives) => {
        const checkedSpeech = checkSpeech(exercise.sentence, alternatives);
        setResult(checkedSpeech);
        const tries = attempts + 1;
        setAttempts(tries);
        if (checkedSpeech.passed || passedOnce) {
          setPassedOnce(true);
          onAnswerChange(true);
        } else {
          // לא הצליח: ממשיכים לנסות ("בדיקה" כבוי). אחרי 3 ניסיונות אפשר להמשיך הלאה.
          onAnswerChange(tries >= MAX_TRIES ? false : null);
        }
      },
      onError: (code) => setError(errorText(code)),
      onEnd: () => setListening(false),
    });
  }

  function stopListening() {
    stopRef.current?.();
    setListening(false);
  }

  // "אי אפשר לדבר עכשיו": ממשיכים בלי לספור טעות
  function skip() {
    stopListening();
    setSkipped(true);
    onAnswerChange(true);
  }

  const locked = checked || skipped;

  return (
    <>
      <AppText variant="caption">{exercise.prompt}</AppText>

      {/* המשפט. אחרי ניסיון: כל מילה צבועה לפי מה שנשמע */}
      <View style={styles.words}>
        {exercise.sentence.split(' ').map((word, i) => {
          const ok = result?.words[i]?.ok;
          return (
            <View
              key={i}
              style={[styles.word, result && (ok ? styles.wordOk : styles.wordMissed)]}
            >
              <AppText variant="title" style={englishText}>{word}</AppText>
            </View>
          );
        })}
      </View>
      {exercise.translation && <AppText variant="caption">{exercise.translation}</AppText>}

      {/* קודם מקשיבים איך אומרים: רגיל ואיטי */}
      <View style={styles.row}>
        <SpeakButton text={exercise.sentence} />
        <SpeakButton text={exercise.sentence} slow />
        <AppText variant="caption">הקשיבו קודם, ואז נסו בעצמכם</AppText>
      </View>

      {supported ? (
        <View style={styles.micArea}>
          <Pressable
            onPress={listening ? stopListening : startListening}
            disabled={locked}
            accessibilityRole="button"
            accessibilityLabel={listening ? 'עצירת ההקלטה' : 'לחצו ודברו'}
            style={({ pressed }) => [
              styles.mic,
              listening && styles.micListening,
              locked && styles.micDisabled,
              pressed && styles.pressed,
            ]}
          >
            {/* lineHeight גדול מהגופן כדי שהאימוג'י לא ייחתך */}
            <AppText style={styles.micIcon}>{listening ? '⏹️' : '🎤'}</AppText>
          </Pressable>
          <AppText variant="subtitle" style={styles.center}>
            {listening ? 'מקשיבים… דברו עכשיו' : result ? 'אפשר לנסות שוב' : 'לחצו ודברו'}
          </AppText>
        </View>
      ) : (
        <View style={styles.note}>
          <AppText>
            הדפדפן הזה לא תומך בזיהוי דיבור (זה עובד ב-Chrome וב-Edge). אפשר להקשיב, להגיד את המשפט בקול
            ולהמשיך.
          </AppText>
        </View>
      )}

      {/* מה שמענו */}
      {result && !listening && (
        <View style={[styles.note, result.passed ? styles.noteOk : styles.noteMissed]}>
          <AppText variant="subtitle">
            {result.passed
              ? 'מצוין! הבנו את המשפט 🎉'
              : attempts >= MAX_TRIES
                ? 'אפשר לנסות שוב, או ללחוץ "בדיקה" כדי להמשיך'
                : 'כמעט! לחצו על המיקרופון ונסו שוב, בעיקר את המילים המסומנות'}
          </AppText>
          <AppText variant="caption" color={colors.text}>
            שמענו: {result.heard || '…'}
          </AppText>
        </View>
      )}
      {error && !listening && (
        <View style={[styles.note, styles.noteMissed]}>
          <AppText>{error}</AppText>
        </View>
      )}

      {/* דילוג, למשל כשנמצאים במקום ציבורי */}
      {!locked && (
        <Pressable onPress={skip} accessibilityRole="button" hitSlop={8}>
          <AppText variant="caption" color={colors.primary} style={styles.center}>
            {supported ? 'אי אפשר לדבר עכשיו? דלגו' : 'אמרתי את המשפט, להמשיך'}
          </AppText>
        </Pressable>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  // ltrRow = המילים מסודרות משמאל לימין, גם כשכל האפליקציה בעברית
  words: { flexDirection: ltrRow, flexWrap: 'wrap', gap: spacing.xs },
  word: { paddingHorizontal: spacing.xs, borderRadius: radius.sm },
  wordOk: { backgroundColor: colors.successSoft },
  wordMissed: { backgroundColor: colors.accentSoft },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  micArea: { alignItems: 'center', gap: spacing.sm, marginVertical: spacing.sm },
  mic: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  micListening: { backgroundColor: colors.primary },
  micDisabled: { opacity: 0.4 },
  pressed: { opacity: 0.7 },
  micIcon: { fontSize: 40, lineHeight: 52 },
  center: { textAlign: 'center' },
  note: { padding: spacing.md, borderRadius: radius.md, gap: spacing.xs, backgroundColor: colors.primarySoft },
  noteOk: { backgroundColor: colors.successSoft },
  noteMissed: { backgroundColor: colors.accentSoft },
});
