import { Pressable, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AppText from './AppText';
import Button from './Button';
import Card from './Card';
import ProgressBar from './ProgressBar';
import { useLearner } from '../state/LearnerContext';
import { topicResults, weakTopics } from '../services/weakness';
import { colors, radius, spacing } from '../theme/theme';

// "הנקודות החלשות שלי": נושאי הדקדוק עם הכי הרבה טעויות, ותרגול ממוקד בהם.
export default function WeakPointsCard() {
  const learner = useLearner();
  const navigation = useNavigation();
  const judged = topicResults(learner);
  const weak = weakTopics(learner).slice(0, 3);

  return (
    <Card>
      <AppText variant="subtitle">🎯 הנקודות החלשות שלי</AppText>

      {judged.length === 0 && (
        <AppText variant="caption">
          תרגלו עוד קצת דקדוק (בשיעורי הדקדוק או בתרגול החופשי), ואנחנו נמצא לבד באילו נושאים כדאי להתחזק.
        </AppText>
      )}

      {judged.length > 0 && weak.length === 0 && (
        <AppText variant="caption">אין כרגע נקודות חלשות. כל הנושאים שתרגלתם מעל 75% הצלחה 💪</AppText>
      )}

      {weak.map((w) => (
        <Pressable
          key={w.topic.id}
          onPress={() => navigation.navigate('Lesson', { lessonId: w.topic.id })}
          accessibilityRole="button"
          accessibilityLabel={`ללמוד שוב: ${w.topic.title}`}
          style={({ pressed }) => [styles.row, pressed && styles.pressed]}
        >
          <View style={styles.rowTop}>
            <AppText style={styles.flex}>{w.topic.title}</AppText>
            <AppText variant="caption">{w.level} · {Math.round(w.accuracy * 100)}% הצלחה</AppText>
          </View>
          <ProgressBar progress={w.accuracy} color={colors.accent} />
          <AppText variant="caption" color={colors.primary}>📘 לחצו כדי לקרוא שוב את ההסבר</AppText>
        </Pressable>
      ))}

      {weak.length > 0 && (
        <Button title="🎯 תרגול ממוקד (10 תרגילים)" onPress={() => navigation.navigate('Lesson', { weak: true })} />
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  row: { gap: spacing.xs, padding: spacing.sm, borderRadius: radius.md, backgroundColor: colors.background },
  rowTop: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  flex: { flex: 1 },
  pressed: { opacity: 0.8 },
});
