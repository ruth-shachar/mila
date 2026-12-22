import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import AppText from './AppText';
import { currentStreak } from '../services/progress';
import { useLearner } from '../state/LearnerContext';
import { colors, fonts, radius, spacing } from '../theme/theme';

// האייקונים של הלשוניות (לפי שם המסך)
const ICONS: Record<string, string> = { Home: '🏠', Map: '🗺️', Grammar: '📘', Review: '🔁', Profile: '👤' };


type ItemProps = { emoji: string; label: string; focused?: boolean; small?: boolean; onPress: () => void };

// פריט בתפריט: אימוג'י וטקסט, מודגש כשהוא פעיל, ומשנה רקע כשהעכבר עליו
function Item({ emoji, label, focused = false, small = false, onPress }: ItemProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole={small ? 'link' : 'tab'}
      accessibilityState={{ selected: focused }}
      style={(state) => {
        const hovered = (state as { hovered?: boolean }).hovered;
        return [
          styles.item,
          small && styles.itemSmall,
          hovered && !focused && styles.itemHover,
          focused && styles.itemOn,
          state.pressed && styles.pressed,
        ];
      }}
    >
      <AppText style={small ? styles.iconSmall : styles.icon}>{emoji}</AppText>
      <AppText variant={small ? 'body' : 'subtitle'} color={focused ? colors.primary : colors.text}>{label}</AppText>
    </Pressable>
  );
}

// תפריט צד למחשב: במקום הסרגל התחתון. לוגו למעלה, הלשוניות, ובתחתית רצף ונקודות.
export default function SideBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const learner = useLearner();

  return (
    <View style={styles.bar}>
      <AppText style={styles.logo}>Mila</AppText>
      <AppText variant="caption" style={styles.tagline}>אנגלית שבאמת מדברים</AppText>

      {/* הרשימה נגללת לבד אם המסך נמוך, בלי פס גלילה */}
      <ScrollView style={styles.flex} contentContainerStyle={styles.items} showsVerticalScrollIndicator={false}>
        {state.routes.map((route, index) => {
          const focused = state.index === index;
          const { options } = descriptors[route.key];
          const label = typeof options.title === 'string' ? options.title : route.name;
          return (
            <Item
              key={route.key}
              emoji={ICONS[route.name] ?? '•'}
              label={label}
              focused={focused}
              onPress={() => {
                const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
                if (!focused && !event.defaultPrevented) navigation.navigate(route.name, route.params);
              }}
            />
          );
        })}

      </ScrollView>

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
    height: '100%',
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.surface,
    borderLeftWidth: 1,
    borderLeftColor: colors.border,
    gap: spacing.xs,
    overflow: 'hidden',
  },
  flex: { flex: 1 },
  logo: { fontFamily: fonts.bold, fontSize: 34, lineHeight: 44, color: colors.primary, paddingHorizontal: spacing.sm },
  tagline: { paddingHorizontal: spacing.sm, marginBottom: spacing.md },
  items: { gap: 4, paddingBottom: spacing.md },
  section: { paddingHorizontal: spacing.sm, marginTop: spacing.md, marginBottom: 2 },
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
  itemSmall: { paddingVertical: 6, gap: spacing.sm },
  itemHover: { backgroundColor: colors.background },
  itemOn: { backgroundColor: colors.primarySoft, borderColor: colors.primary },
  pressed: { opacity: 0.8 },
  icon: { fontSize: 22, lineHeight: 30 },
  iconSmall: { fontSize: 18, lineHeight: 26 },
  footer: { flexDirection: 'row', gap: spacing.sm },
  stat: { flex: 1, alignItems: 'center', padding: spacing.sm, borderRadius: radius.md, backgroundColor: colors.background },
});
