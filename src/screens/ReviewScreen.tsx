import { StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AppText from '../components/AppText';
import Button from '../components/Button';
import Card from '../components/Card';
import Screen from '../components/Screen';
import { reviewStats } from '../services/progress';
import { addDaysKey } from '../services/dates';
import { useLearner } from '../state/LearnerContext';
import { colors, spacing } from '../theme/theme';

// "2026-12-17" → "17.12"
function shortDate(key: string): string {
  const [, m, d] = key.split('-');
  return `${Number(d)}.${Number(m)}`;
}

// מתי החזרה הבאה, במילים
function whenText(key: string): string {
  if (key === addDaysKey(1)) return 'מחר';
  return `ב-${shortDate(key)}`;
}

// מסך החזרה: תרגול של מה שכבר נלמד, בדיוק כשזה מתחיל להישכח.
export default function ReviewScreen() {
  const learner = useLearner();
  const navigation = useNavigation();
  const { total, due, strong, nextDue } = reviewStats(learner);

  return (
    <Screen>
      <AppText variant="title" color={colors.primary}>חזרה</AppText>

      {/* המילים שלי */}
      <Card>
        <AppText variant="subtitle">📒 המילים שלי</AppText>
        <AppText variant="caption">
          {Object.keys(learner.myWords).length} מילים ·{' '}
          {Object.values(learner.myWords).filter((w) => w.wrong > 0).length} קשות. כל המילים שלמדתם במקום אחד.
        </AppText>
        <Button title="למילים שלי" variant="secondary" onPress={() => navigation.navigate('MyWords')} />
      </Card>

      {total === 0 ? (
        // עוד לא סיימו אף שיעור
        <Card>
          <AppText style={styles.icon}>🔁</AppText>
          <AppText variant="subtitle" style={styles.center}>עוד אין מה לחזור</AppText>
          <AppText style={styles.center}>
            אחרי שתסיימו שיעור, התרגילים שלו יחכו כאן. נחזור עליהם בדיוק כשהם מתחילים להישכח, כדי שיישארו בזיכרון לאורך זמן.
          </AppText>
        </Card>
      ) : due > 0 ? (
        // יש תרגילים שהגיע זמנם
        <Card>
          <AppText style={styles.icon}>🧠</AppText>
          <AppText variant="subtitle" style={styles.center}>
            {due} תרגילים מחכים לחזרה
          </AppText>
          <AppText variant="caption" style={styles.center}>
            סבב קצר של עד 10 תרגילים. מה שקשה יחזור מחר, ומה שקל יחזור רק בעוד כמה ימים.
          </AppText>
          <Button title="להתחיל חזרה" onPress={() => navigation.navigate('Lesson', { review: true })} />
        </Card>
      ) : (
        // הכול עודכן להיום
        <Card>
          <AppText style={styles.icon}>🌿</AppText>
          <AppText variant="subtitle" style={styles.center}>סיימתם את החזרה להיום!</AppText>
          {nextDue && (
            <AppText variant="caption" style={styles.center}>
              החזרה הבאה {whenText(nextDue)}
            </AppText>
          )}
        </Card>
      )}

      {total > 0 && (
        <View style={styles.stats}>
          <Card style={styles.stat}>
            <AppText variant="title" color={colors.primary} style={styles.center}>{total}</AppText>
            <AppText variant="caption" style={styles.center}>תרגילים בזיכרון</AppText>
          </Card>
          <Card style={styles.stat}>
            <AppText variant="title" color={colors.successText} style={styles.center}>{strong}</AppText>
            <AppText variant="caption" style={styles.center}>כבר יודעים טוב 💪</AppText>
          </Card>
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  // lineHeight חייב להיות גדול מגודל האימוג'י, אחרת בטלפון הוא נחתך
  icon: { fontSize: 48, lineHeight: 60, textAlign: 'center' },
  center: { textAlign: 'center' },
  stats: { flexDirection: 'row', gap: spacing.md },
  stat: { flex: 1 },
});
