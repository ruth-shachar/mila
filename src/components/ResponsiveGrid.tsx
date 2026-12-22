import { Children, ReactNode } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { spacing, WIDE_BREAKPOINT } from '../theme/theme';

// רשימה שבטלפון היא עמודה אחת, ובמחשב (מסך רחב) שתי עמודות.
export default function ResponsiveGrid({ children }: { children: ReactNode }) {
  const { width } = useWindowDimensions();
  const wide = width >= WIDE_BREAKPOINT;
  return (
    <View style={wide ? styles.grid : styles.list}>
      {Children.map(children, (child) => (wide ? <View style={styles.cell}>{child}</View> : child))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: spacing.sm },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  cell: { width: '49%', flexGrow: 1 },
});
