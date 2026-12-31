import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import AppText, { WordSpace } from '../AppText';
import SpeakButton from '../SpeakButton';
import type { SpeakExercise } from '../../content/types';
import { checkSpeech, SpeechResult } from '../../services/pronunciation';
import { isRecognitionSupported, listenEnglish } from '../../services/recognition';
import { stopSpeaking } from '../../services/speech';
import { expand } from '../../services/writing';
import { colors, englishText, fonts, ltrRow, radius, spacing } from '../../theme/theme';

// איך עונים על התרגיל: בדיבור, בהקלדה (כשאין מיקרופון), או דילוג
export type SpeakMode = 'spoken' | 'typed' | 'skipped';

type Props = {
  exercise: SpeakExercise;
  checked: boolean; // האם כבר לחצו "בדיקה"
  onAnswerChange: (isCorrect: boolean | null) => void;
  onInput?: () => void; // נבחר/הוזן משהו שעוד לא שלם (בשביל אישור יציאה)
  // דיווח למסך השיעור: דילוג לא נספר בכלל, והקלדה נספרת כתרגול כתיבה ולא כדיבור
  onModeChange?: (mode: SpeakMode) => void;
};

// תקלות שבגללן אי אפשר לתרגל דיבור (אין הרשאה, אין מיקרופון, הדפדפן לא תומך)
const MIC_BLOCKED = ['not-allowed', 'service-not-allowed', 'audio-capture', 'not-supported'];

// השוואה סלחנית להקלדה: בלי אותיות גדולות, סימני פיסוק וקיצורים (I'm = I am)
const normalize = (t: string) =>
  expand(t)
    .toLowerCase()
    .replace(/[^a-z0-9' ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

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
export default function SpeakExerciseView({ exercise, checked, onAnswerChange, onInput, onModeChange }: Props) {
  const supported = isRecognitionSupported();
  const [listening, setListening] = useState(false);
  const [result, setResult] = useState<SpeechResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [skipped, setSkipped] = useState(false);
  // אין מיקרופון / אין הרשאה: מציגים הסבר עם "נסו שוב" ואפשרות להקליד
  const [micBlocked, setMicBlocked] = useState(!supported);
  const [typing, setTyping] = useState(false);
  const [typed, setTyped] = useState('');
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
        onInput?.();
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
      onError: (code) => {
        if (MIC_BLOCKED.includes(code)) setMicBlocked(true);
        else setError(errorText(code));
      },
      onEnd: () => setListening(false),
    });
  }

  function stopListening() {
    stopRef.current?.();
    setListening(false);
  }

  // דילוג: התרגיל לא נספר (לא נכון, לא טעות, בלי נקודות ובלי קידום משימות דיבור)
  function skip() {
    stopListening();
    setSkipped(true);
    onModeChange?.('skipped');
  }

  // מנסים שוב את המיקרופון (למשל אחרי שאישרו הרשאה)
  function retryMic() {
    setMicBlocked(false);
    startListening();
  }

  // במקום לדבר: מקלידים את המשפט (נספר כתרגול כתיבה)
  function startTyping() {
    stopListening();
    setTyping(true);
    onModeChange?.('typed');
    onAnswerChange(null);
  }

  function changeTyped(value: string) {
    setTyped(value);
    onAnswerChange(value.trim() ? normalize(value) === normalize(exercise.sentence) : null);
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
              <AppText variant="title" style={englishText}>
                {word}
                <WordSpace />
              </AppText>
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

      {typing ? (
        <View style={styles.typeArea}>
          <AppText variant="caption">הקלידו את המשפט באנגלית (זה נספר כתרגול כתיבה, לא דיבור)</AppText>
          <TextInput
            value={typed}
            onChangeText={changeTyped}
            editable={!checked}
            placeholder="Type the sentence…"
            maxLength={200}
            placeholderTextColor={colors.textMuted}
            autoCapitalize="none"
            autoCorrect={false}
            spellCheck={false}
            style={[styles.input, englishText]}
            accessibilityLabel="הקלדת המשפט באנגלית"
          />
        </View>
      ) : micBlocked ? (
        <View style={[styles.note, styles.noteMissed]}>
          <AppText variant="subtitle">🎤 כדי לתרגל דיבור צריך לאפשר מיקרופון</AppText>
          <AppText variant="caption" color={colors.text}>
            {supported
              ? 'אשרו לדפדפן גישה למיקרופון (בחלון שקופץ, או ליד שורת הכתובת), ואז לחצו "נסו שוב".'
              : 'הדפדפן הזה לא תומך בזיהוי דיבור (זה עובד ב-Chrome וב-Edge).'}
          </AppText>
          {!locked && (
            <View style={styles.choices}>
              {supported && (
                <Pressable onPress={retryMic} accessibilityRole="button" style={({ pressed }) => [styles.choice, pressed && styles.pressed]}>
                  <AppText variant="subtitle" color={colors.primary}>🔄 נסו שוב</AppText>
                </Pressable>
              )}
              <Pressable onPress={startTyping} accessibilityRole="button" style={({ pressed }) => [styles.choice, pressed && styles.pressed]}>
                <AppText variant="subtitle" color={colors.primary}>⌨️ להקליד את המשפט במקום</AppText>
              </Pressable>
            </View>
          )}
        </View>
      ) : (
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

      {/* הקלדה במקום דיבור: גלוי מההתחלה, לא רק אחרי שהמיקרופון נחסם */}
      {!locked && !typing && !micBlocked && (
        <Pressable onPress={startTyping} accessibilityRole="button" hitSlop={8}>
          <AppText variant="caption" color={colors.primary} style={styles.center}>
            ⌨️ אין מיקרופון? אפשר להקליד
          </AppText>
        </Pressable>
      )}

      {/* דילוג, למשל כשנמצאים במקום ציבורי */}
      {!locked && !typing && (
        <Pressable onPress={skip} accessibilityRole="button" hitSlop={8}>
          <AppText variant="caption" color={colors.primary} style={styles.center}>
            אי אפשר לדבר עכשיו? דלגו (התרגיל לא ייספר)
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
  choices: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginTop: spacing.xs },
  choice: { paddingVertical: spacing.xs, paddingHorizontal: spacing.md, borderRadius: radius.pill, backgroundColor: colors.surface },
  typeArea: { gap: spacing.xs },
  input: {
    minHeight: 52,
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 2,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    color: colors.text,
    fontFamily: fonts.regular,
    fontSize: 18,
  },
});
