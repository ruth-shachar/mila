import { StyleSheet, View } from 'react-native';
import AppText from './AppText';
import Button from './Button';
import Card from './Card';
import SpeakButton from './SpeakButton';
import type { LessonTip } from '../content/types';
import { colors, englishText, spacing } from '../theme/theme';

type Props = {
  tip: LessonTip;
  onStart: () => void; // לחיצה על "בואו נתחיל"
};

// כרטיס טיפ בתחילת שיעור: הסבר קצר בעברית ודוגמאות באנגלית עם השמעה.
export default function LessonTipView({ tip, onStart }: Props) {
  return (
    <>
      <AppText style={styles.emoji}>💡</AppText>
      <AppText variant="title" color={colors.primary}>{tip.title}</AppText>
      <AppText>{tip.body}</AppText>

      {tip.examples && (
        <Card>
          {tip.examples.map((example, i) => (
            <View key={i} style={styles.example}>
              <SpeakButton text={example.en} size={40} />
              <View style={styles.texts}>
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
  example: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  texts: { flex: 1, gap: 2 },
});
