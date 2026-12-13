import { StyleSheet } from 'react-native';
import AppText from '../components/AppText';
import Card from '../components/Card';
import Screen from '../components/Screen';
import { colors } from '../theme/theme';

// מסך החזרה. כרגע רק הסבר שהוא בקרוב.
// בשלב 4 יהיה כאן תרגול של מילים שנלמדו, לפי מה שעומד להישכח.
export default function ReviewScreen() {
  return (
    <Screen>
      <AppText variant="title" color={colors.primary}>חזרה</AppText>
      <Card>
        <AppText style={styles.icon}>🔁</AppText>
        <AppText variant="subtitle" style={styles.center}>בקרוב!</AppText>
        <AppText style={styles.center}>
          כאן נתרגל מילים שכבר למדת, בדיוק כשהן מתחילות להישכח, כדי שיישארו בזיכרון לאורך זמן.
        </AppText>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  // lineHeight חייב להיות גדול מגודל האימוג'י, אחרת בטלפון הוא נחתך
  icon: { fontSize: 48, lineHeight: 60, textAlign: 'center' },
  center: { textAlign: 'center' },
});
