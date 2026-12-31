import { StyleSheet, View } from 'react-native';
import AppText from './AppText';
import Card from './Card';
import { lastWeekKeys, thisWeekKeys } from '../services/dates';
import type { LearnerData } from '../services/progress';
import { colors, radius, spacing } from '../theme/theme';

// סיכום השבוע: כמה למדו השבוע, לעומת השבוע שעבר.
function sum(data: LearnerData, keys: string[]) {
  const exercises = keys.reduce((s, k) => s + (data.activity[k]?.exercises ?? 0), 0);
  const minutes = Math.ceil(keys.reduce((s, k) => s + (data.activity[k]?.seconds ?? 0), 0) / 60);
  const words = Object.values(data.myWords).filter((w) => keys.includes(w.added)).length;
  const days = keys.filter((k) => (data.activity[k]?.exercises ?? 0) > 0).length;
  return { exercises, minutes, words, days };
}

// חץ שמשווה לשבוע שעבר
function Trend({ now, before }: { now: number; before: number }) {
  if (now === before) return <AppText variant="caption">כמו בשבוע שעבר</AppText>;
  const up = now > before;
  return (
    <AppText variant="caption" color={up ? colors.successText : colors.textMuted}>
      {up ? '▲' : '▼'} {Math.abs(now - before)} מהשבוע שעבר
    </AppText>
  );
}

export default function WeekSummary({ data }: { data: LearnerData }) {
  const week = sum(data, thisWeekKeys());
  const last = sum(data, lastWeekKeys());
  const items = [
    { emoji: '⏱️', label: 'דקות', now: week.minutes, before: last.minutes },
    { emoji: '🎯', label: 'תרגילים', now: week.exercises, before: last.exercises },
    { emoji: '📒', label: 'מילים חדשות', now: week.words, before: last.words },
    { emoji: '📅', label: 'ימי למידה', now: week.days, before: last.days },
  ];

  return (
    <Card>
      <AppText variant="subtitle">📊 השבוע שלכם</AppText>
      <View style={styles.grid}>
        {items.map((it) => (
          <View key={it.label} style={styles.item}>
            <AppText variant="caption">
              {it.emoji} {it.label}
            </AppText>
            <AppText variant="title" color={colors.primary}>{it.now}</AppText>
            <Trend now={it.now} before={it.before} />
          </View>
        ))}
      </View>
      <AppText variant="caption">
        {week.days >= 5 ? 'שבוע מצוין! ככה בונים הרגל 🔥' : week.days > 0 ? 'כל יום שלומדים נחשב. ממשיכים! 💪' : 'עוד לא למדתם השבוע. 5 דקות היום? 🙂'}
      </AppText>
    </Card>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  item: { width: '47%', flexGrow: 1, gap: 2, padding: spacing.sm, borderRadius: radius.md, backgroundColor: colors.background },
});
