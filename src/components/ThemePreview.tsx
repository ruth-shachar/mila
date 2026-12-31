import { StyleSheet, View } from 'react-native';
import AppText from './AppText';
import type { lightColors } from '../theme/theme';
import { radius, spacing } from '../theme/theme';

// תצוגה מקדימה קטנה של האפליקציה בצבעים מסוימים (בהיר או כהה), לפני שמחליפים.
export default function ThemePreview({ palette }: { palette: typeof lightColors }) {
  return (
    <View style={[styles.frame, { backgroundColor: palette.background, borderColor: palette.border }]}>
      <View style={[styles.hero, { backgroundColor: palette.primary }]}>
        <AppText variant="caption" color={palette.onPrimary}>ערב טוב 👋</AppText>
        <AppText variant="subtitle" color={palette.onPrimary}>Mila</AppText>
      </View>
      <View style={[styles.card, { backgroundColor: palette.surface }]}>
        <AppText variant="subtitle" color={palette.text}>ממשיכים ▶</AppText>
        <AppText variant="caption" color={palette.textMuted}>השיעור הבא שלכם מחכה</AppText>
        <View style={[styles.track, { backgroundColor: palette.border }]}>
          <View style={[styles.fill, { backgroundColor: palette.primary }]} />
        </View>
        <View style={[styles.button, { backgroundColor: palette.primary, borderBottomColor: palette.primaryDark }]}>
          <AppText variant="caption" color={palette.onPrimary}>המשך</AppText>
        </View>
      </View>
      <View style={styles.tiles}>
        <View style={[styles.tile, { backgroundColor: palette.yellowSoft }]}>
          <AppText variant="caption" color={palette.text}>🎮 משחקים</AppText>
        </View>
        <View style={[styles.tile, { backgroundColor: palette.blueSoft }]}>
          <AppText variant="caption" color={palette.text}>📖 סיפורים</AppText>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  frame: { gap: spacing.sm, padding: spacing.sm, borderRadius: radius.lg, borderWidth: 2 },
  hero: { padding: spacing.md, borderRadius: radius.md },
  card: { gap: 4, padding: spacing.md, borderRadius: radius.md },
  track: { height: 8, borderRadius: radius.pill, overflow: 'hidden' },
  fill: { width: '60%', height: '100%', borderRadius: radius.pill },
  button: { alignItems: 'center', paddingVertical: 6, borderRadius: radius.sm, borderBottomWidth: 3, marginTop: 4 },
  tiles: { flexDirection: 'row', gap: spacing.sm },
  tile: { flex: 1, padding: spacing.sm, borderRadius: radius.md, alignItems: 'center' },
});
