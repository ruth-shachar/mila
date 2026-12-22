import { StyleSheet, View, ViewProps } from 'react-native';
import { colors, radius, spacing } from '../theme/theme';

// כרטיס: קופסה לבנה עם פינות מעוגלות וצל עדין. שמים בתוכו כל תוכן.
export default function Card({ style, ...rest }: ViewProps) {
  return <View style={[styles.card, style]} {...rest} />;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md + 2,
    gap: spacing.sm,
    borderWidth: 1,
    borderColor: 'rgba(15, 118, 110, 0.08)',
    // צל רך ורחב (boxShadow עובד גם בטלפון וגם בדפדפן)
    boxShadow: '0 6px 18px rgba(15, 23, 42, 0.06)',
  },
});
