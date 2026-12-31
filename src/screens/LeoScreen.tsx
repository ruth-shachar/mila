import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AppText from '../components/AppText';
import Card from '../components/Card';
import LeoAvatar from '../components/LeoAvatar';
import ProgressBar from '../components/ProgressBar';
import Screen from '../components/Screen';
import { isItemUnlocked, leoItems, newLeoItems, SLOT_NAMES, wornItems, type LeoSlot } from '../services/leo';
import { useLearner } from '../state/LearnerContext';
import { colors, radius, spacing } from '../theme/theme';

const SLOTS: LeoSlot[] = ['head', 'face', 'neck', 'hand'];

// הארון של ליאו: פריטים שנפתחים כשמגיעים ליעדים, ולוחצים כדי להלביש או להוריד.
export default function LeoScreen() {
  const navigation = useNavigation();
  const learner = useLearner();
  // הפריטים שהיו חדשים כשנכנסנו (כדי לסמן אותם גם אחרי שסימנו "נראה")
  const [fresh] = useState(() => newLeoItems(learner).map((i) => i.id));
  const unlockedCount = leoItems.filter((i) => isItemUnlocked(i, learner)).length;

  useEffect(() => {
    if (fresh.length > 0) learner.markLeoSeen(fresh);
    // רק פעם אחת, כשנכנסים למסך
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Screen>
      <Pressable onPress={() => navigation.goBack()} accessibilityRole="button" accessibilityLabel="סגירה" hitSlop={12}>
        <AppText variant="subtitle" color={colors.textMuted}>✕</AppText>
      </Pressable>
      <AppText variant="title" color={colors.primary}>🐱 הארון של ליאו</AppText>
      <AppText>בכל פעם שמגיעים ליעד, ליאו מקבל פריט חדש. לחצו על פריט כדי להלביש אותו, ולחיצה נוספת מורידה.</AppText>

      <View style={styles.stage}>
        <LeoAvatar size={90} worn={wornItems(learner)} />
        <AppText variant="caption">{unlockedCount} מתוך {leoItems.length} פריטים נפתחו</AppText>
      </View>

      {SLOTS.map((slot) => (
        <Card key={slot}>
          <AppText variant="subtitle">{SLOT_NAMES[slot]}</AppText>
          <View style={styles.grid}>
            {leoItems
              .filter((i) => i.slot === slot)
              .map((item) => {
                const open = isItemUnlocked(item, learner);
                const worn = learner.leoItems[slot] === item.id;
                const isNew = fresh.includes(item.id);
                return (
                  <Pressable
                    key={item.id}
                    disabled={!open}
                    onPress={() => learner.equipLeo(slot, worn ? null : item.id)}
                    accessibilityRole="button"
                    accessibilityState={{ disabled: !open, selected: worn }}
                    accessibilityLabel={open ? item.title : `${item.title}, נעול: ${item.description}`}
                    style={({ pressed }) => [styles.item, worn && styles.itemWorn, !open && styles.itemLocked, pressed && styles.pressed]}
                  >
                    {isNew && <AppText variant="caption" color={colors.accentText}>✨ חדש!</AppText>}
                    <AppText style={[styles.emoji, !open && styles.dim]}>{open ? item.emoji : '🔒'}</AppText>
                    <AppText variant="caption" style={styles.center}>{item.title}</AppText>
                    {open ? (
                      <AppText variant="caption" color={worn ? colors.primary : colors.textMuted}>{worn ? '✓ לובש' : 'ללבוש'}</AppText>
                    ) : (
                      <>
                        <AppText variant="caption" color={colors.textMuted} style={styles.center}>{item.description}</AppText>
                        <ProgressBar progress={Math.min(item.value(learner) / item.goal, 1)} />
                      </>
                    )}
                  </Pressable>
                );
              })}
          </View>
        </Card>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  stage: {
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.primarySoft,
  },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  item: {
    flexGrow: 1,
    flexBasis: '30%',
    alignItems: 'center',
    gap: 4,
    padding: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 2,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  itemWorn: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
  // נעול: רקע אחר ומסגרת מקווקוות (בלי שקיפות, כדי שהטקסט יישאר קריא)
  itemLocked: { backgroundColor: colors.background, borderStyle: 'dashed', borderColor: colors.border },
  pressed: { opacity: 0.8 },
  emoji: { fontSize: 34, lineHeight: 44 },
  dim: { opacity: 0.6 },
  center: { textAlign: 'center' },
});
