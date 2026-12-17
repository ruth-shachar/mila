import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AppText from '../components/AppText';
import Button from '../components/Button';
import Screen from '../components/Screen';
import SpeakButton from '../components/SpeakButton';
import { useLearner } from '../state/LearnerContext';
import { colors, englishText, radius, spacing } from '../theme/theme';

// המילים שלי: מחברת מילים שמתמלאת לבד מהשיעורים, ומהמילים שמוסיפים בלחיצה.
// מילה שטעו בה מסומנת "קשה", ואפשר לתרגל את המילים, קודם את הקשות.
export default function MyWordsScreen() {
  const navigation = useNavigation();
  const learner = useLearner();
  const [onlyHard, setOnlyHard] = useState(false);

  const all = Object.values(learner.myWords).sort((a, b) => b.wrong - a.wrong || a.en.localeCompare(b.en));
  const hard = all.filter((w) => w.wrong > 0);
  const shown = onlyHard ? hard : all;

  return (
    <Screen>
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
          <Pressable onPress={() => learner.removeWord(w.en)} accessibilityRole="button" accessibilityLabel={`מחיקת ${w.en}`} hitSlop={8}>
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
  hardBadge: { backgroundColor: colors.accentSoft, borderRadius: radius.pill, paddingHorizontal: spacing.sm },
});
