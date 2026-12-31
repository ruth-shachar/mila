import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import AppText from '../AppText';
import ChoiceOption from '../ChoiceOption';
import type { DialogueExercise, DialogueLine } from '../../content/types';
import { speakLine, speakLines, stopSpeaking } from '../../services/speech';
import { colors, englishText, radius, spacing } from '../../theme/theme';
import TapText from '../TapText';

type Props = {
  exercise: DialogueExercise;
  checked: boolean;
  onAnswerChange: (isCorrect: boolean | null) => void;
  onInput?: () => void; // נבחר/הוזן משהו שעוד לא שלם (בשביל אישור יציאה)
};

const WRONG_FLASH_MS = 600;

// המיקום של שורת הבחירה הבאה, החל מ-start (או סוף הדיאלוג אם אין עוד)
function nextChoiceFrom(lines: DialogueLine[], start: number): number {
  for (let i = start; i < lines.length; i++) {
    if (lines[i].kind === 'choose') return i;
  }
  return lines.length;
}

// תרגיל דיאלוג: הבועות מופיעות עד שמגיע תורך, בוחרים תשובה, והשיחה ממשיכה.
// תשובה שגויה מהבהבת ואפשר לנסות שוב. "נכון" = סיימתם בלי אף טעות.
export default function DialogueExerciseView({ exercise, checked, onAnswerChange, onInput }: Props) {
  const { lines } = exercise;
  // pos = שורת הבחירה הנוכחית. כל השורות שלפניה כבר מוצגות.
  const [pos, setPos] = useState(() => nextChoiceFrom(lines, 0));
  const [mistakes, setMistakes] = useState(0);
  const [wrong, setWrong] = useState<number | null>(null);

  // בכל פעם שהשיחה מתקדמת, משמיעים ברצף את כל השורות החדשות:
  // התשובה שבחרת, ואחריה מה שהצד השני עונה
  const spokenUpTo = useRef(0);
  useEffect(() => {
    const newLines = lines.slice(spokenUpTo.current, pos);
    // כל שורה בקול של הדמות שאומרת אותה. התשובות שלך נאמרות בקול של נועה.
    const spoken = newLines.map((l) =>
      l.kind === 'say' ? { speaker: l.speaker, text: l.text } : { speaker: 'Noa', text: l.options[l.correctIndex] },
    );
    if (spoken.length > 0) speakLines(spoken);
    spokenUpTo.current = pos;
  }, [pos, lines]);

  // ביציאה מהתרגיל: עוצרים קול וטיימר
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      stopSpeaking();
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const current = pos < lines.length ? lines[pos] : null;

  function choose(i: number) {
    if (!current || current.kind !== 'choose') return;
    onInput?.();
    if (i === current.correctIndex) {
      const next = nextChoiceFrom(lines, pos + 1);
      setPos(next);
      setWrong(null);
      if (next >= lines.length) onAnswerChange(mistakes === 0);
    } else {
      setMistakes(mistakes + 1);
      setWrong(i);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setWrong(null), WRONG_FLASH_MS);
    }
  }

  return (
    <>
      <AppText variant="caption">{exercise.prompt}</AppText>
      {exercise.scene && <AppText variant="subtitle">{exercise.scene}</AppText>}

      {/* הבועות: הצד השני משמאל, את/ה מימין */}
      <View style={styles.chat}>
        {lines.slice(0, pos).map((line, i) =>
          line.kind === 'say' ? (
            // הבועה עצמה לא כפתור (כדי שלא יהיו כפתורים בתוך כפתור): השם עם 🔊 משמיע את המשפט,
            // וכל מילה במשפט היא כפתור נפרד שמציג תרגום
            <View key={i} style={[styles.bubble, styles.them]}>
              <Pressable
                onPress={() => speakLine(line.text, { speaker: line.speaker, slow: false, onDone: () => {} })}
                accessibilityRole="button"
                accessibilityLabel={`השמעה: ${line.text}`}
                hitSlop={8}
                style={styles.speaker}
              >
                <AppText variant="caption" color={colors.primary}>{line.speaker} 🔊</AppText>
              </Pressable>
              <TapText text={line.text} />
              {line.translation && <AppText variant="caption">{line.translation}</AppText>}
            </View>
          ) : (
            <View key={i} style={[styles.bubble, styles.you]}>
              <AppText variant="caption" color={colors.onPrimary}>אתם</AppText>
              <AppText color={colors.onPrimary} style={englishText}>
                {line.options[line.correctIndex]}
              </AppText>
            </View>
          ),
        )}
      </View>

      {/* האפשרויות לתשובה, כשמגיע תורך */}
      {current && current.kind === 'choose' && !checked && (
        <View style={styles.options}>
          {current.options.map((option, i) => (
            <ChoiceOption
              key={`${pos}-${i}`}
              label={option}
              state={wrong === i ? 'wrong' : 'idle'}
              onPress={() => choose(i)}
            />
          ))}
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  chat: { gap: spacing.sm },
  bubble: {
    maxWidth: '85%',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.lg,
    gap: 2,
  },
  // באפליקציה בכיוון RTL: flex-end = שמאל, flex-start = ימין
  them: { alignSelf: 'flex-end', backgroundColor: colors.surface, borderBottomLeftRadius: radius.sm },
  you: { alignSelf: 'flex-start', backgroundColor: colors.primary, borderBottomRightRadius: radius.sm },
  options: { gap: spacing.sm },
  speaker: { alignSelf: 'flex-start' },
});
