import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import AppText from '../AppText';
import type { MatchExercise } from '../../content/types';
import { hash, seededRandom } from '../../content/shuffleAnswers';
import { speakEnglish } from '../../services/speech';
import { colors, ltrRow, radius, spacing } from '../../theme/theme';

type Props = {
  exercise: MatchExercise;
  checked: boolean; // האם כבר לחצו "בדיקה"
  onAnswerChange: (isCorrect: boolean | null) => void;
  onInput?: () => void; // נבחר/הוזן משהו שעוד לא שלם (בשביל אישור יציאה)
  silent?: boolean; // בלי הקראה בלחיצה (למשל במשחק חצאי המשפטים)
};

// מצבים של משבצת: רגילה, נבחרה, הותאמה (ירוק), טעות (אלמוג לרגע)
type TileState = 'idle' | 'selected' | 'matched' | 'wrong';

// כמה זמן (באלפיות שנייה) הטעות נשארת צבועה לפני שהיא מתאפסת
const WRONG_FLASH_MS = 600;

// מחזיר את המספרים 0..n-1 בסדר מעורבב (לפי מחולל נתון)
function shuffledIndexes(n: number, random: () => number): number[] {
  const result = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

// תרגיל התאמת זוגות. כל משבצת מזוהה לפי מספר הזוג שלה ברשימה pairs.
export default function MatchExerciseView({ exercise, checked, onAnswerChange, onInput, silent = false }: Props) {
  const total = exercise.pairs.length;
  // הסדר של כל עמודה, מעורבב פעם אחת כשהתרגיל עולה
  // הערבוב קבוע לכל תרגיל (לפי המזהה שלו), כדי שרענון באמצע שיעור לא יחליף את הסדר
  const [random] = useState(() => seededRandom(hash(exercise.id)));
  const [enOrder] = useState(() => shuffledIndexes(total, random));
  // העמודה העברית: מערבבים עד שאף תרגום לא עומד בדיוק מול המילה שלו (אחרת התשובה גלויה)
  const [heOrder] = useState(() => {
    let order = shuffledIndexes(total, random);
    for (let tries = 0; tries < 50 && total > 1 && order.some((p, i) => p === enOrder[i]); tries++) {
      order = shuffledIndexes(total, random);
    }
    return order;
  });

  const [selectedEn, setSelectedEn] = useState<number | null>(null);
  const [selectedHe, setSelectedHe] = useState<number | null>(null);
  const [matched, setMatched] = useState<number[]>([]); // הזוגות שכבר הותאמו
  const [wrong, setWrong] = useState<{ en: number; he: number } | null>(null); // הטעות שמהבהבת
  const [mistakes, setMistakes] = useState(0);

  // הטיימר של ההבהוב. שומרים אותו כדי לבטל אותו אם יוצאים מהתרגיל באמצע.
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  // נקרא אחרי כל לחיצה. אם נבחרה משבצת בשתי העמודות, בודקים אם הן זוג.
  function tryPair(en: number | null, he: number | null) {
    setSelectedEn(en);
    onInput?.();
    setSelectedHe(he);
    if (en === null || he === null) return;

    // מנקים את הבחירה בכל מקרה
    setSelectedEn(null);
    setSelectedHe(null);

    if (en === he) {
      // זוג נכון!
      const nextMatched = [...matched, en];
      setMatched(nextMatched);
      // כשכל הזוגות הותאמו: נכון רק אם לא היו טעויות בדרך
      if (nextMatched.length === total) onAnswerChange(mistakes === 0);
    } else {
      // טעות: מהבהבים באלמוג ואז מאפסים
      setMistakes(mistakes + 1);
      setWrong({ en, he });
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setWrong(null), WRONG_FLASH_MS);
    }
  }

  function getState(side: 'en' | 'he', pair: number): TileState {
    if (matched.includes(pair)) return 'matched';
    if (wrong && wrong[side] === pair) return 'wrong';
    const selected = side === 'en' ? selectedEn : selectedHe;
    return selected === pair ? 'selected' : 'idle';
  }

  function pressEn(pair: number) {
    if (!silent) speakEnglish(exercise.pairs[pair].en); // משמיעים את המילה באנגלית
    tryPair(pair, selectedHe);
  }

  function pressHe(pair: number) {
    tryPair(selectedEn, pair);
  }

  return (
    <>
      <AppText variant="caption">{exercise.prompt}</AppText>

      {/* שתי עמודות: אנגלית משמאל, עברית מימין */}
      <View style={styles.columns}>
        <View style={styles.column}>
          {enOrder.map((pair) => (
            <Tile
              key={`en-${pair}`}
              text={exercise.pairs[pair].en}
              state={getState('en', pair)}
              disabled={checked || matched.includes(pair)}
              onPress={() => pressEn(pair)}
            />
          ))}
        </View>
        <View style={styles.column}>
          {heOrder.map((pair) => (
            <Tile
              key={`he-${pair}`}
              text={exercise.pairs[pair].he}
              state={getState('he', pair)}
              disabled={checked || matched.includes(pair)}
              onPress={() => pressHe(pair)}
            />
          ))}
        </View>
      </View>

      <AppText variant="caption" style={styles.counter}>
        {matched.length} מתוך {total} זוגות
      </AppText>
    </>
  );
}

// משבצת אחת
function Tile({
  text,
  state,
  disabled,
  onPress,
}: {
  text: string;
  state: TileState;
  disabled: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ selected: state === 'selected', disabled }}
      style={({ pressed }) => [styles.tile, styles[state], pressed && styles.pressed]}
    >
      <AppText variant="subtitle" style={styles.tileText}>{text}</AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  columns: { flexDirection: ltrRow, gap: spacing.md },
  column: { flex: 1, gap: spacing.sm },
  tile: {
    minHeight: 56,
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 2,
    borderBottomWidth: 4,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  idle: {},
  selected: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
  // זוג שהותאם: ירוק רך, בלי שקיפות (כדי שהטקסט יישאר קריא)
  matched: { borderColor: colors.success, backgroundColor: colors.successSoft },
  wrong: { borderColor: colors.accent, backgroundColor: colors.accentSoft },
  pressed: { opacity: 0.7 },
  tileText: { textAlign: 'center' },
  counter: { textAlign: 'center' },
});
