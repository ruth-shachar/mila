import { Pressable, StyleSheet, View } from 'react-native';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import AppText from './AppText';
import { currentStreak } from '../services/progress';
import { useLearner } from '../state/LearnerContext';
import { colors, fonts, radius, spacing } from '../theme/theme';

// האייקונים של הלשוניות (לפי שם המסך)
const ICONS: Record<string, string> = { Home: '🏠', Map: '🗺️', Grammar: '📘', Review: '🔁', Profile: '👤' };

// תפריט צד למחשב: במקום הסרגל התחתון. לוגו למעלה, הלשוניות, ובתחתית רצף ונקודות.
export default function SideBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const learner = useLearner();

  return (
    <View style={styles.bar}>
      <AppText style={styles.logo}>Mila</AppText>
      <AppText variant="caption" style={styles.tagline}>אנגלית שבאמת מדברים</AppText>

      <View style={styles.items}>
        {state.routes.map((route, index) => {
          const focused = state.index === index;
          const { options } = descriptors[route.key];
          const label = typeof options.title === 'string' ? options.title : route.name;
          return (
            <Pressable
              key={route.key}
              onPress={() => {
                const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
                if (!focused && !event.defaultPrevented) navigation.navigate(route.name, route.params);
              }}
              accessibilityRole="tab"
              accessibilityState={{ selected: focused }}
              style={({ pressed, hovered }: { pressed: boolean; hovered?: boolean }) => [
                styles.item,
                hovered && !focused && styles.itemHover,
                focused && styles.itemOn,
                pressed && styles.pressed,
              ]}
            >
              <AppText style={styles.icon}>{ICONS[route.name] ?? '•'}</AppText>
              <AppText variant="subtitle" color={focused ? colors.primary : colors.text}>{label}</AppText>
            </Pressable>
          );
        })}
      </View>

      {/* בתחתית: מצב מהיר */}
      <View style={styles.footer}>
        <View style={styles.stat}>
          <AppText variant="subtitle">🔥 {currentStreak(learner)}</AppText>
          <AppText variant="caption">ימים ברצף</AppText>
        </View>
        <View style={styles.stat}>
          <AppText variant="subtitle">⭐ {learner.xp}</AppText>
          <AppText variant="caption">נקודות</AppText>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    width: 240,
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.surface,
    borderLeftWidth: 1,
    borderLeftColor: colors.border,
    gap: spacing.xs,
  },
  logo: { fontFamily: fonts.bold, fontSize: 34, lineHeight: 44, color: colors.primary, paddingHorizontal: spacing.sm },
  tagline: { paddingHorizontal: spacing.sm, marginBottom: spacing.lg },
  items: { gap: spacing.xs, flex: 1 },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.sm + 2,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  itemHover: { backgroundColor: colors.background },
  itemOn: { backgroundColor: colors.primarySoft, borderColor: colors.primary },
  pressed: { opacity: 0.8 },
  icon: { fontSize: 22, lineHeight: 30 },
  footer: { flexDirection: 'row', gap: spacing.sm },
  stat: { flex: 1, alignItems: 'center', padding: spacing.sm, borderRadius: radius.md, backgroundColor: colors.background },
});
