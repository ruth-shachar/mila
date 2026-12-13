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
    padding: spacing.md,
    gap: spacing.sm,
    // צל עדין (boxShadow עובד גם בטלפון וגם בדפדפן)
    boxShadow: '0 2px 8px rgba(31, 41, 55, 0.08)',
  },
});
