import { StyleSheet, View, type TextStyle } from 'react-native';
import AppText from './AppText';
import type { MarkStatus, WriteResult } from '../services/writing';
import { colors, englishText, ltrRow, radius, spacing } from '../theme/theme';

// צבע לכל מילה: ירוק = נכון, צהוב = במקום הלא נכון, אלמוג = טעות
const markColor = (status: MarkStatus) =>
  status === 'ok' ? colors.successSoft : status === 'order' ? colors.yellowSoft : colors.accentSoft;

// המשוב של תרגיל כתיבה: מה שכתבתם (צבוע), ומתחת הסבר על כל טעות.
// המילים באנגלית מוצגות כתגיות נפרדות, כדי שלא יתבלבלו בתוך הטקסט העברי.
export default function WriteFeedback({ result }: { result: WriteResult }) {
  return (
    <View style={styles.box}>
      <AppText variant="caption">מה שכתבתם:</AppText>
      <View style={[styles.wrap, { flexDirection: ltrRow }]}>
        {result.marks.map((m, i) => (
          <View key={i} style={[styles.tag, { backgroundColor: markColor(m.status) }]}>
            <AppText style={[englishText, styles.breakAnywhere]}>{m.text}</AppText>
          </View>
        ))}
      </View>
      {result.notes.map((note) => (
        <View key={note.icon + note.text} style={styles.note}>
          <AppText color={colors.text}>
            {note.icon} {note.text}
          </AppText>
          <View style={[styles.wrap, { flexDirection: ltrRow }]}>
            {note.words.map((w, i) => (
              <View key={i} style={styles.wordTag}>
                <AppText variant="subtitle" style={[englishText, styles.breakAnywhere]}>{w}</AppText>
              </View>
            ))}
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { gap: spacing.sm, padding: spacing.md, borderRadius: radius.md, backgroundColor: colors.surface },
  wrap: { flexWrap: 'wrap', gap: spacing.xs },
  tag: { maxWidth: '100%', paddingHorizontal: spacing.sm, paddingVertical: 2, borderRadius: radius.sm },
  // מילה ארוכה מאוד (בלי רווחים) נשברת בתוך התגית ולא בורחת מהכרטיס
  breakAnywhere: { overflowWrap: 'anywhere', wordBreak: 'break-word' } as TextStyle,
  note: { gap: 4, paddingTop: spacing.xs, borderTopWidth: 1, borderTopColor: colors.border },
  wordTag: { maxWidth: '100%', paddingHorizontal: spacing.sm, paddingVertical: 2, borderRadius: radius.sm, borderWidth: 1, borderColor: colors.border },
});
