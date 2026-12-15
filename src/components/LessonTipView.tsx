import { StyleSheet, View } from 'react-native';
import AppText from './AppText';
import Button from './Button';
import Card from './Card';
import SpeakButton from './SpeakButton';
import type { LessonTip } from '../content/types';
import { colors, englishText, radius, spacing } from '../theme/theme';

type Props = {
  tip: LessonTip;
  onStart: () => void; // לחיצה על "בואו נתחיל"
};

// כרטיס טיפ בתחילת שיעור: נקודות קצרות בעברית, כל אחת עם דוגמה באנגלית בשורה משלה,
// ובסוף משפטים לדוגמה עם השמעה.
export default function LessonTipView({ tip, onStart }: Props) {
  return (
    <>
      <AppText style={styles.emoji}>💡</AppText>
      <AppText variant="title" color={colors.primary}>{tip.title}</AppText>

      {/* הנקודות: מספר, הסבר בעברית, ומתחתיו דוגמה באנגלית */}
      <View style={styles.points}>
        {tip.points.map((point, i) => (
          <View key={i} style={styles.point}>
            <View style={styles.number}>
              <AppText variant="caption" color={colors.onPrimary}>{i + 1}</AppText>
            </View>
            <View style={styles.pointTexts}>
              <AppText>{point.text}</AppText>
              {point.example && (
                <View style={styles.exampleBox}>
                  <AppText variant="subtitle" color={colors.primary} style={englishText}>
                    {point.example}
                  </AppText>
                </View>
              )}
            </View>
          </View>
        ))}
      </View>

      {tip.examples && (
        <Card>
          <AppText variant="caption">דוגמאות (לחצו לשמיעה)</AppText>
          {tip.examples.map((example, i) => (
            <View key={i} style={styles.example}>
              <SpeakButton text={example.en} size={40} />
              <View style={styles.pointTexts}>
                <AppText variant="subtitle" style={englishText}>{example.en}</AppText>
                <AppText variant="caption">{example.he}</AppText>
              </View>
            </View>
          ))}
        </Card>
      )}

      <Button title="בואו נתחיל" onPress={onStart} />
    </>
  );
}

const styles = StyleSheet.create({
  // lineHeight גדול מגודל האימוג'י, כדי שלא ייחתך בטלפון
  emoji: { fontSize: 48, lineHeight: 60 },
  points: { gap: spacing.md },
  point: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm },
  number: {
    width: 24,
    height: 24,
    marginTop: 2,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pointTexts: { flex: 1, gap: spacing.xs },
  exampleBox: {
    alignSelf: 'stretch',
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.sm,
    backgroundColor: colors.primarySoft,
  },
  example: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
});
