import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AppText from './AppText';
import Button from './Button';
import Card from './Card';
import { LEVELS } from '../content/types';
import { useLearner } from '../state/LearnerContext';
import { colors, radius, spacing } from '../theme/theme';

const RETAKE_DAYS = 30;
const BAR_MAX = 110;

const shortDate = (key: string) => {
  const [, m, d] = key.split('-');
  return `${Number(d)}/${Number(m)}`;
};

// מבחן מיון חודשי: גרף של הרמות לאורך הזמן, ותזכורת לעשות מבחן חוזר כל 30 יום.
export default function PlacementHistoryCard() {
  const navigation = useNavigation();
  const learner = useLearner();
  const [now] = useState(() => Date.now());
  const history = learner.placementHistory;
  const last = history[history.length - 1];
  const daysSince = last ? Math.floor((now - new Date(`${last.date}T00:00:00`).getTime()) / 86400000) : null;
  const due = daysSince === null || daysSince >= RETAKE_DAYS;
  const shown = history.slice(-6);

  const first = history[0];
  const climbed = first && last ? LEVELS.indexOf(last.level) - LEVELS.indexOf(first.level) : 0;

  return (
    <Card>
      <AppText variant="subtitle">📈 מבחן מיון חודשי</AppText>
      {!last ? (
        <AppText variant="caption">
          מבחן קצר שבודק באיזו רמה את/ה. כדאי לחזור עליו פעם בחודש ולראות בגרף איך מתקדמים.
        </AppText>
      ) : (
        <>
          <View style={styles.chart} accessibilityLabel={`הרמות במבחנים האחרונים: ${shown.map((r) => r.level).join(', ')}`}>
            {shown.map((r, i) => {
              const step = LEVELS.indexOf(r.level) + 1;
              const isLast = i === shown.length - 1;
              return (
                <View key={`${r.date}-${i}`} style={styles.column}>
                  <AppText variant="caption" color={isLast ? colors.primary : colors.textMuted}>{r.level}</AppText>
                  <View style={[styles.bar, { height: (BAR_MAX * step) / LEVELS.length }, isLast && styles.barLast]} />
                  <AppText variant="caption" color={colors.textMuted}>{shortDate(r.date)}</AppText>
                </View>
              );
            })}
          </View>
          {climbed > 0 && <AppText>🚀 עלית {climbed === 1 ? 'רמה אחת' : `${climbed} רמות`} מאז המבחן הראשון!</AppText>}
          <AppText variant="caption">
            המבחן האחרון: {shortDate(last.date)} · {last.correct} מתוך {last.total} נכון
          </AppText>
          <AppText color={due ? colors.accent : colors.textMuted}>
            {due ? '📅 הגיע הזמן למבחן החודשי!' : `המבחן הבא בעוד ${RETAKE_DAYS - (daysSince ?? 0)} ימים`}
          </AppText>
        </>
      )}
      <Button
        title={last ? 'למבחן חוזר' : 'למבחן המיון'}
        variant={due ? 'primary' : 'secondary'}
        onPress={() => navigation.navigate('Placement')}
      />
    </Card>
  );
}

const styles = StyleSheet.create({
  chart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-around',
    gap: spacing.sm,
    paddingTop: spacing.sm,
    minHeight: BAR_MAX + 50,
  },
  column: { alignItems: 'center', gap: 4, flex: 1, maxWidth: 56 },
  bar: { width: '70%', borderRadius: radius.sm, backgroundColor: colors.primarySoft },
  barLast: { backgroundColor: colors.primary },
});
