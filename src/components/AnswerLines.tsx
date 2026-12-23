import { StyleSheet, View } from 'react-native';
import AppText from './AppText';
import { colors, englishText, ltrRow } from '../theme/theme';

const HEBREW = /[\u0590-\u05FF]/;

type Props = { lines: string[]; color?: string; big?: boolean };

// התשובות הנכונות, כל אחת בשורה משלה. תשובה באנגלית נכתבת משמאל לימין,
// כדי שנקודות ופסיקים לא יקפצו למקום הלא נכון. כשיש כמה תשובות, הן ממוספרות.
export default function AnswerLines({ lines, color = colors.text, big = false }: Props) {
  const numbered = lines.length > 1;
  return (
    <View style={styles.list}>
      {lines.map((line, i) => {
        const hebrew = HEBREW.test(line);
        return (
          <View key={`${i}-${line}`} style={[styles.row, !hebrew && { flexDirection: ltrRow }]}>
            {numbered && <AppText color={colors.textMuted}>{i + 1}.</AppText>}
            <AppText
              variant={big ? 'subtitle' : 'body'}
              color={color}
              style={[styles.flex, !hebrew && englishText]}
            >
              {line}
            </AppText>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: 4 },
  row: { flexDirection: 'row', alignItems: 'baseline', gap: 6 },
  flex: { flex: 1 },
});
