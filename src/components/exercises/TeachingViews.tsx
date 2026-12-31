import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import AppText from '../AppText';
import SpeakButton from '../SpeakButton';
import type { FactExercise, LearnExercise, WordsExercise } from '../../content/types';
import { speakEnglish } from '../../services/speech';
import { colors, englishText, ltrRow, radius, spacing } from '../../theme/theme';

// שלבי לימוד: כרטיסים שמלמדים בין השאלות. אין בהם תשובה ובדיקה, רק "המשך".

// כמה מילים ברשימה ("sheep · leave · beat"): נקודה ביניהן גורמת לקול לעצור לרגע אחרי כל מילה
const withPauses = (text: string) => text.replace(/\s*·\s*/g, '. ');

// ---------- כרטיס הסבר ----------
export function LearnCardView({ exercise }: { exercise: LearnExercise }) {
  return (
    <View style={[styles.card, styles.learnCard]}>
      <View style={styles.badge}>
        <AppText variant="caption" color={colors.onPrimary}>📖 לומדים</AppText>
      </View>
      {exercise.emoji && <AppText style={styles.bigEmoji}>{exercise.emoji}</AppText>}
      <AppText variant="title" color={colors.primary}>{exercise.title}</AppText>
      <AppText style={styles.body}>{exercise.text}</AppText>

      {/* נקודות ממוספרות, כל אחת עם הדוגמה שלה בשורה נפרדת */}
      {exercise.points?.map((point, i) => (
        <View key={i} style={styles.point}>
          <View style={styles.pointNumber}>
            <AppText variant="caption" color={colors.onPrimary}>{i + 1}</AppText>
          </View>
          <View style={styles.flex}>
            <AppText style={styles.body}>{point.text}</AppText>
            {point.example && (
              <View style={styles.pointExample}>
                <AppText variant="subtitle" style={[englishText, styles.flex]}>{point.example}</AppText>
                <SpeakButton text={withPauses(point.example)} size={34} />
                <SpeakButton text={withPauses(point.example)} slow size={34} />
              </View>
            )}
          </View>
        </View>
      ))}

      {exercise.example && (
        <View style={styles.exampleBox}>
          <AppText variant="subtitle" style={[englishText, styles.flex]}>{exercise.example}</AppText>
          <SpeakButton text={withPauses(exercise.example)} size={40} />
          <SpeakButton text={withPauses(exercise.example)} slow size={40} />
        </View>
      )}

      {exercise.examples?.map((ex) => (
        <View key={ex.en} style={styles.exampleRow}>
          <SpeakButton text={ex.en} size={36} />
          <View style={styles.flex}>
            <AppText style={englishText}>{ex.en}</AppText>
            <AppText variant="caption">{ex.he}</AppText>
          </View>
        </View>
      ))}
    </View>
  );
}

// ---------- כרטיסי מילים חדשות ----------
// כל כרטיס: תמונה ומילה באנגלית. לחיצה משמיעה את המילה והופכת את הכרטיס לתרגום.
export function WordsCardView({ exercise }: { exercise: WordsExercise }) {
  const [flipped, setFlipped] = useState<string[]>([]);

  function tap(en: string) {
    speakEnglish(en);
    setFlipped((f) => (f.includes(en) ? f.filter((w) => w !== en) : [...f, en]));
  }

  return (
    <View style={styles.wordsWrap}>
      <View style={styles.badgeRow}>
        <View style={styles.badge}>
          <AppText variant="caption" color={colors.onPrimary}>🃏 מילים חדשות</AppText>
        </View>
      </View>
      <AppText variant="title" color={colors.primary}>{exercise.title}</AppText>
      <AppText variant="caption">לחצו על כרטיס כדי לשמוע את המילה ולראות את התרגום</AppText>
      <View style={styles.grid}>
        {exercise.words.map((w) => {
          const isFlipped = flipped.includes(w.en);
          return (
            <Pressable
              key={w.en}
              onPress={() => tap(w.en)}
              accessibilityRole="button"
              // לפני ההיפוך: רק המילה באנגלית והוראה (בלי לגלות את התרגום). אחרי ההיפוך: גם התרגום
              accessibilityLabel={isFlipped ? `${w.en}: ${w.he}` : `${w.en}. כרטיס מילה, לחצו כדי לשמוע ולהפוך לתרגום`}
              accessibilityState={{ expanded: isFlipped }}
              style={({ pressed }) => [styles.wordCard, isFlipped && styles.wordCardFlipped, pressed && styles.pressed]}
            >
              {w.emoji && <AppText style={styles.wordEmoji}>{w.emoji}</AppText>}
              <AppText variant="subtitle" style={styles.textCenter}>{isFlipped ? w.he : w.en}</AppText>
              <AppText variant="caption" style={styles.textCenter}>{isFlipped ? w.en : '🔊 לחצו'}</AppText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

// ---------- הידעת? ----------
export function FactCardView({ exercise }: { exercise: FactExercise }) {
  return (
    <View style={[styles.card, styles.factCard]}>
      <View style={[styles.badge, styles.factBadge]}>
        <AppText variant="caption" color={colors.onAccent}>💡 הידעתם?</AppText>
      </View>
      <AppText style={styles.bigEmoji}>{exercise.emoji}</AppText>
      <AppText variant="title">{exercise.title}</AppText>
      <AppText style={styles.body}>{exercise.text}</AppText>
      {exercise.en && (
        <View style={styles.exampleBox}>
          <AppText variant="subtitle" style={[englishText, styles.flex]}>{exercise.en}</AppText>
          <SpeakButton text={withPauses(exercise.en)} size={40} />
          <SpeakButton text={withPauses(exercise.en)} slow size={40} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  textCenter: { textAlign: 'center' },
  card: { gap: spacing.md, padding: spacing.lg, borderRadius: radius.lg },
  learnCard: { backgroundColor: colors.surface, borderWidth: 2, borderColor: colors.primarySoft },
  factCard: { backgroundColor: colors.warmSoft, borderWidth: 2, borderColor: colors.accentSoft },
  badgeRow: { flexDirection: 'row' },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primary,
    borderRadius: radius.pill,
    paddingVertical: 2,
    paddingHorizontal: spacing.sm,
  },
  factBadge: { backgroundColor: colors.accent },
  bigEmoji: { fontSize: 56, lineHeight: 70, textAlign: 'center' },
  body: { fontSize: 17, lineHeight: 28 },
  exampleBox: {
    flexDirection: ltrRow,
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.primarySoft,
  },
  exampleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  point: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm },
  pointNumber: {
    width: 26,
    height: 26,
    marginTop: 2,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pointExample: {
    flexDirection: ltrRow,
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.xs,
    padding: spacing.sm,
    borderRadius: radius.md,
    backgroundColor: colors.primarySoft,
  },
  wordsWrap: { gap: spacing.sm },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  wordCard: {
    width: '47%',
    flexGrow: 1,
    alignItems: 'center',
    gap: 2,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderColor: colors.primarySoft,
  },
  wordCardFlipped: { backgroundColor: colors.primarySoft, borderColor: colors.primary },
  pressed: { opacity: 0.8 },
  wordEmoji: { fontSize: 40, lineHeight: 52 },
});
