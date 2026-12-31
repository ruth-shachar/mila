import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AppText from '../components/AppText';
import Button from '../components/Button';
import Screen from '../components/Screen';
import SpeakButton from '../components/SpeakButton';
import { useLearner } from '../state/LearnerContext';
import type { MyWord } from '../services/progress';
import { colors, englishText, radius, spacing } from '../theme/theme';

// כמה זמן מוצג "בטלו" אחרי מחיקה
const UNDO_MS = 6000;

// המילים שלי: מחברת מילים שמתמלאת לבד מהשיעורים, ומהמילים שמוסיפים בלחיצה.
// מילה שטעו בה מסומנת "קשה", ואפשר לתרגל את המילים, קודם את הקשות.
export default function MyWordsScreen() {
  const navigation = useNavigation();
  const learner = useLearner();
  const [onlyHard, setOnlyHard] = useState(false);
  // המילה האחרונה שנמחקה: מוצגת הודעה עם "בטלו" לכמה שניות
  const [removed, setRemoved] = useState<MyWord | null>(null);

  // ההודעה נעלמת אחרי 6 שניות
  useEffect(() => {
    if (!removed) return undefined;
    const timer = setTimeout(() => setRemoved(null), UNDO_MS);
    return () => clearTimeout(timer);
  }, [removed]);

  function remove(word: MyWord) {
    learner.removeWord(word.en);
    setRemoved(word);
  }

  function undo() {
    if (removed) learner.restoreWord(removed);
    setRemoved(null);
  }

  const all = Object.values(learner.myWords).sort((a, b) => b.wrong - a.wrong || a.en.localeCompare(b.en));
  const hard = all.filter((w) => w.wrong > 0);
  const shown = onlyHard ? hard : all;

  const undoBar = removed ? (
    <View style={styles.undoBar} accessibilityLiveRegion="polite">
      <AppText style={styles.flex} color={colors.onPrimary}>
        המילה {removed.en} נמחקה
      </AppText>
      <Pressable onPress={undo} accessibilityRole="button" hitSlop={8} style={styles.undoButton}>
        <AppText variant="subtitle" color={colors.primary}>בטלו</AppText>
      </Pressable>
    </View>
  ) : undefined;

  return (
    <Screen footer={undoBar}>
      <Pressable onPress={() => navigation.goBack()} accessibilityRole="button" accessibilityLabel="סגירה" hitSlop={12}>
        <AppText variant="subtitle" color={colors.textMuted}>✕</AppText>
      </Pressable>
      <AppText variant="title" color={colors.primary}>📒 המילים שלי</AppText>
      <AppText variant="caption">
        {all.length} מילים · {hard.length} קשות. מילים נכנסות לכאן כשמסיימים שיעור, כשטועים, או בלחיצה על מילה בסיפור.
      </AppText>

      <Button
        title="לתרגל את המילים שלי"
        disabled={all.length < 4}
        onPress={() => navigation.navigate('Lesson', { myWords: true })}
      />
      {all.length < 4 && <AppText variant="caption">צריך לפחות 4 מילים כדי לתרגל.</AppText>}

      {/* סינון */}
      <View style={styles.filters}>
        {[
          { label: `הכול (${all.length})`, value: false },
          { label: `קשות (${hard.length})`, value: true },
        ].map((f) => (
          <Pressable
            key={f.label}
            onPress={() => setOnlyHard(f.value)}
            accessibilityRole="tab"
            accessibilityState={{ selected: onlyHard === f.value }}
            style={[styles.filter, onlyHard === f.value && styles.filterOn]}
          >
            <AppText variant="caption" color={onlyHard === f.value ? colors.onPrimary : colors.text}>{f.label}</AppText>
          </Pressable>
        ))}
      </View>

      {shown.length === 0 && (
        <AppText style={styles.empty}>{onlyHard ? 'אין מילים קשות. כל הכבוד! 🌟' : 'עוד אין מילים. סיימו שיעור ראשון 🙂'}</AppText>
      )}

      {shown.map((w) => (
        <View key={w.en} style={styles.row}>
          <AppText style={styles.emoji}>{w.emoji ?? '🔤'}</AppText>
          <View style={styles.flex}>
            <AppText variant="subtitle" style={englishText}>{w.en}</AppText>
            <AppText variant="caption">{w.he}</AppText>
          </View>
          {w.wrong > 0 && (
            <View style={styles.hardBadge}>
              <AppText variant="caption" color={colors.text}>קשה</AppText>
            </View>
          )}
          <SpeakButton text={w.en} size={36} />
          <Pressable onPress={() => remove(w)} accessibilityRole="button" accessibilityLabel={`מחיקת ${w.en}`} hitSlop={8}>
            <AppText variant="caption" color={colors.textMuted}>✕</AppText>
          </Pressable>
        </View>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  filters: { flexDirection: 'row', gap: spacing.sm },
  filter: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  filterOn: { backgroundColor: colors.primary, borderColor: colors.primary },
  empty: { textAlign: 'center', marginTop: spacing.lg },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.sm,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  emoji: { fontSize: 26, lineHeight: 34 },
  undoBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.primaryDark,
  },
  undoButton: { paddingHorizontal: spacing.md, paddingVertical: spacing.xs, borderRadius: radius.pill, backgroundColor: colors.surface },
  hardBadge: { backgroundColor: colors.accentSoft, borderRadius: radius.pill, paddingHorizontal: spacing.sm },
});
