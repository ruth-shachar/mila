import { StyleSheet, View } from 'react-native';
import AppText from './AppText';
import type { DayActivity } from '../services/progress';
import { colors, radius, spacing } from '../theme/theme';

type Props = {
  activity: Record<string, DayActivity>;
  frozenDates: string[]; // ימים שהקרח הציל
};

const WEEKS = 5;
const DAY_NAMES = ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ש'];

function toKey(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

// צבע לפי כמה תרגילים נעשו באותו יום
function shade(exercises: number): string {
  if (exercises >= 30) return colors.primary;
  if (exercises >= 10) return colors.calendarMid;
  if (exercises > 0) return colors.primarySoft;
  return colors.background;
}

// לוח שנה של 5 השבועות האחרונים: כל משבצת = יום, וככל שלמדו יותר היא כהה יותר.
export default function ActivityCalendar({ activity, frozenDates }: Props) {
  const today = new Date();
  const todayKey = toKey(today);
  // מתחילים ביום ראשון, לפני 4 שבועות
  const start = new Date(today);
  start.setDate(today.getDate() - today.getDay() - (WEEKS - 1) * 7);

  const weeks = Array.from({ length: WEEKS }, (_, w) =>
    Array.from({ length: 7 }, (_, d) => {
      const date = new Date(start);
      date.setDate(start.getDate() + w * 7 + d);
      return date;
    }),
  );

  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        {DAY_NAMES.map((n) => (
          <AppText key={n} variant="caption" style={styles.dayName}>{n}</AppText>
        ))}
      </View>
      {weeks.map((week, w) => (
        <View key={w} style={styles.row}>
          {week.map((date) => {
            const key = toKey(date);
            const future = date > today;
            const exercises = activity[key]?.exercises ?? 0;
            const frozen = frozenDates.includes(key);
            return (
              <View
                key={key}
                style={[
                  styles.cell,
                  { backgroundColor: future ? 'transparent' : shade(exercises) },
                  key === todayKey && styles.today,
                ]}
                accessibilityLabel={`${date.getDate()}/${date.getMonth() + 1}: ${exercises} תרגילים`}
              >
                <AppText variant="caption" color={exercises >= 30 ? colors.onPrimary : colors.text}>
                  {frozen ? '🧊' : future ? '' : date.getDate()}
                </AppText>
              </View>
            );
          })}
        </View>
      ))}
      <View style={styles.legend}>
        <AppText variant="caption">פחות</AppText>
        {[0, 1, 10, 30].map((n) => (
          <View key={n} style={[styles.legendCell, { backgroundColor: shade(n) }]} />
        ))}
        <AppText variant="caption">יותר</AppText>
        <AppText variant="caption">· 🧊 = הרצף ניצל</AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 4 },
  row: { flexDirection: 'row', gap: 4 },
  dayName: { flex: 1, textAlign: 'center' },
  cell: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  today: { borderWidth: 2, borderColor: colors.accent },
  legend: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: spacing.xs, flexWrap: 'wrap' },
  legendCell: { width: 14, height: 14, borderRadius: 3, borderWidth: 1, borderColor: colors.border },
});
