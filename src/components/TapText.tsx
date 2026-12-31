import { useState } from 'react';
import { Pressable, StyleSheet, View, type TextStyle } from 'react-native';
import AppText, { WordSpace } from './AppText';
import SpeakButton from './SpeakButton';
import { lookup } from '../services/dictionary';
import { useLearner } from '../state/LearnerContext';
import { colors, englishText, ltrRow, radius, spacing } from '../theme/theme';

type Props = {
  text: string;
  variant?: 'body' | 'subtitle' | 'title';
  style?: TextStyle;
};

// טקסט באנגלית שאפשר ללחוץ על כל מילה בו: רואים תרגום, שומעים, ומוסיפים ל"המילים שלי".
export default function TapText({ text, variant = 'body', style }: Props) {
  const learner = useLearner();
  const [selected, setSelected] = useState<number | null>(null);
  const words = text.split(/\s+/).filter(Boolean);
  const entry = selected !== null ? lookup(words[selected]) : undefined;
  const saved = entry ? !!learner.myWords[entry.en.toLowerCase()] : false;

  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        {words.map((word, i) => (
          <Pressable
            key={i}
            onPress={() => setSelected(selected === i ? null : i)}
            accessibilityRole="button"
            accessibilityHint="לחיצה מציגה תרגום"
          >
            <AppText variant={variant} style={[englishText, styles.word, selected === i && styles.wordSelected, style]}>
              {word}
              <WordSpace />
            </AppText>
          </Pressable>
        ))}
      </View>

      {/* חלונית התרגום של המילה שנלחצה */}
      {selected !== null && (
        <View style={styles.popup}>
          {entry ? (
            <>
              {entry.emoji && <AppText style={styles.emoji}>{entry.emoji}</AppText>}
              <View style={styles.flex}>
                <AppText variant="subtitle" style={englishText}>{entry.en}</AppText>
                <AppText>{entry.he}</AppText>
              </View>
              <SpeakButton text={entry.en} size={36} />
              <Pressable
                onPress={() => learner.addWord(entry)}
                disabled={saved}
                accessibilityRole="button"
                style={[styles.add, saved && styles.added]}
              >
                <AppText variant="caption" color={saved ? colors.text : colors.onPrimary}>
                  {saved ? '✓ שמור' : '➕ למילים שלי'}
                </AppText>
              </Pressable>
            </>
          ) : (
            <AppText variant="caption" style={styles.flex}>
              {`עוד אין לנו תרגום למילה "${words[selected]}". נסו מילה אחרת 🙂`}
            </AppText>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.xs },
  row: { flexDirection: ltrRow, flexWrap: 'wrap', columnGap: 5 },
  word: {
    textDecorationLine: 'underline',
    textDecorationColor: colors.primarySoft,
  },
  wordSelected: { backgroundColor: colors.primarySoft, borderRadius: 4, textDecorationLine: 'none' },
  popup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.sm,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderColor: colors.primary,
  },
  emoji: { fontSize: 28, lineHeight: 36 },
  flex: { flex: 1 },
  add: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
  },
  added: { backgroundColor: colors.successSoft },
});
