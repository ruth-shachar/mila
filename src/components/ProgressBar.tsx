import { StyleSheet, View } from 'react-native';
import { colors, radius } from '../theme/theme';

type Props = {
  progress: number; // מספר בין 0 (ריק) ל-1 (מלא)
  color?: string;
};

// פס התקדמות. מתמלא מימין לשמאל, כמו שקוראים בעברית.
export default function ProgressBar({ progress, color = colors.primary }: Props) {
  // מוודאים שהמספר בין 0 ל-1, גם אם הגיע מספר לא תקין
  const safe = Math.min(Math.max(progress, 0), 1);

  return (
    <View style={styles.track} accessibilityRole="progressbar">
      <View style={[styles.fill, { width: `${safe * 100}%`, backgroundColor: color }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  // track = הפס האפור של הרקע, fill = החלק הצבעוני
  track: {
    height: 10,
    borderRadius: radius.pill,
    backgroundColor: colors.primarySoft,
    flexDirection: 'row',
    overflow: 'hidden',
  },
  fill: { height: '100%', borderRadius: radius.pill },
});
