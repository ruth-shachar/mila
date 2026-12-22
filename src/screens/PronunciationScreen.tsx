import { Pressable, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AppText from '../components/AppText';
import ResponsiveGrid from '../components/ResponsiveGrid';
import LessonItem from '../components/LessonItem';
import Screen from '../components/Screen';
import { pronunciationGroups, pronunciationLessons } from '../content/pronunciation';
import { useLearner } from '../state/LearnerContext';
import { colors, radius, spacing } from '../theme/theme';

// מעבדת הגייה: הצלילים שהכי קשים לדוברי עברית, כל אחד בשיעור קצר.
export default function PronunciationScreen() {
  const navigation = useNavigation();
  const learner = useLearner();
  const done = pronunciationGroups.filter((g) => learner.completedLessonIds.includes(g.id)).length;

  return (
    <Screen>
      <Pressable onPress={() => navigation.goBack()} accessibilityRole="button" accessibilityLabel="סגירה" hitSlop={12}>
        <AppText variant="subtitle" color={colors.textMuted}>✕</AppText>
      </Pressable>
      <AppText variant="title" color={colors.primary}>🗣️ מעבדת הגייה</AppText>
      <AppText>
        יש באנגלית צלילים שלא קיימים בעברית, ולכן ship ו-sheep נשמעים לנו אותו דבר. כאן מתאמנים בדיוק עליהם:
        שומעים, מבחינים, ואומרים בעצמכם.
      </AppText>
      <View style={styles.progress}>
        <AppText variant="caption" color={colors.text}>
          {done} מתוך {pronunciationGroups.length} צלילים תורגלו
        </AppText>
      </View>
      <ResponsiveGrid>
        {pronunciationLessons.map((lesson) => (
          <LessonItem
            key={lesson.id}
            lesson={lesson}
            status={learner.completedLessonIds.includes(lesson.id) ? 'done' : 'open'}
            onPress={() => navigation.navigate('Lesson', { lessonId: lesson.id })}
          />
        ))}
      </ResponsiveGrid>
      <AppText variant="caption">💡 טיפ: עם אוזניות שומעים את ההבדלים הרבה יותר טוב.</AppText>
    </Screen>
  );
}

const styles = StyleSheet.create({
  progress: { alignSelf: 'flex-start', paddingHorizontal: spacing.sm, paddingVertical: 2, borderRadius: radius.pill, backgroundColor: colors.primarySoft },
  list: { gap: spacing.sm },
});
