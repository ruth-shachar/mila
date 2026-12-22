import { StyleSheet, View } from 'react-native';
import { colors, radius } from '../theme/theme';

type Props = {
  progress: number; // מספר בין 0 (ריק) ל-1 (מלא)
  color?: string;
};

// פס התקדמות עבה עם "ברק" עדין למעלה. מתמלא מימין לשמאל, כמו שקוראים בעברית.
export default function ProgressBar({ progress, color = colors.primary }: Props) {
  // מוודאים שהמספר בין 0 ל-1, גם אם הגיע מספר לא תקין
  const safe = Math.min(Math.max(progress, 0), 1);

  return (
    <View style={styles.track} accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: 100, now: Math.round(safe * 100) }}>
      {safe > 0 && (
        <View style={[styles.fill, { width: `${Math.max(safe * 100, 6)}%`, backgroundColor: color }]}>
          <View style={styles.shine} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  // track = הפס של הרקע, fill = החלק הצבעוני, shine = פס בהיר דק בתוכו
  track: {
    height: 14,
    borderRadius: radius.pill,
    backgroundColor: colors.border,
    flexDirection: 'row',
    overflow: 'hidden',
  },
  fill: { height: '100%', borderRadius: radius.pill, paddingHorizontal: 5, paddingTop: 3 },
  shine: { height: 3, borderRadius: radius.pill, backgroundColor: 'rgba(255,255,255,0.35)' },
});
