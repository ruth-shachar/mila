import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AppText from '../components/AppText';
import Button from '../components/Button';
import Screen from '../components/Screen';
import SpeakButton from '../components/SpeakButton';
import { situations } from '../content/phrasebook';
import { levelBelow } from '../content/types';
import { useLearner } from '../state/LearnerContext';
import { colors, englishText, radius, spacing } from '../theme/theme';

// השיחון: בוחרים מצב (שדה תעופה, מסעדה...) ורואים את המשפטים הכי שימושיים, עם השמעה.
export default function PhrasebookScreen() {
  const navigation = useNavigation();
  const learner = useLearner();
  const [openId, setOpenId] = useState<string | null>(null);
  const open = situations.find((s) => s.id === openId);

  const close = (
    <Pressable
      onPress={() => (open ? setOpenId(null) : navigation.goBack())}
      accessibilityRole="button"
      accessibilityLabel={open ? 'חזרה לרשימת המצבים' : 'סגירה'}
      hitSlop={12}
    >
      <AppText variant="subtitle" color={colors.textMuted}>{open ? '→ כל המצבים' : '✕'}</AppText>
    </Pressable>
  );

  // ---------- מצב אחד: המשפטים ----------
  if (open) {
    return (
      <Screen>
        {close}
        <AppText variant="title" color={colors.primary}>
          {open.emoji} {open.title}
        </AppText>
        <View style={styles.list}>
          {open.phrases.map((p) => (
            <View key={p.en} style={styles.phrase}>
              <View style={styles.flex}>
                <AppText variant="subtitle" style={englishText}>{p.en}</AppText>
                <AppText variant="caption">{p.he}</AppText>
              </View>
              <SpeakButton text={p.en} size={38} />
              <SpeakButton text={p.en} slow size={38} />
            </View>
          ))}
        </View>
        <Button
          title="לתרגל את המשפטים 💪"
          onPress={() => navigation.navigate('Lesson', { lessonId: `phrases-${open.id}` })}
        />
      </Screen>
    );
  }

  // ---------- רשימת המצבים ----------
  return (
    <Screen>
      {close}
      <AppText variant="title" color={colors.primary}>📇 שיחון</AppText>
      <AppText>המשפטים הכי שימושיים לכל מצב בחיים, מוכנים לשימוש. לוחצים על מצב, מקשיבים ומתרגלים.</AppText>
      <View style={styles.grid}>
        {situations.map((s) => (
          <Pressable
            key={s.id}
            onPress={() => setOpenId(s.id)}
            accessibilityRole="button"
            style={({ pressed }) => [styles.tile, pressed && styles.pressed]}
          >
            <AppText style={styles.tileEmoji}>{s.emoji}</AppText>
            <AppText variant="subtitle" style={styles.center}>{s.title}</AppText>
            <View style={[styles.levelBadge, levelBelow(learner.level, s.level) && styles.levelHigh]}>
              <AppText variant="caption" color={colors.text}>
                {s.level} · {s.phrases.length} משפטים
              </AppText>
            </View>
          </Pressable>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, gap: 2 },
  center: { textAlign: 'center' },
  list: { gap: spacing.sm },
  phrase: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  tile: {
    width: '47%',
    flexGrow: 1,
    alignItems: 'center',
    gap: 2,
    padding: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
  },
  pressed: { opacity: 0.85 },
  tileEmoji: { fontSize: 36, lineHeight: 46 },
  // הרמה של המצב. מעל הרמה שלך: מסגרת כתומה עדינה
  levelBadge: { paddingHorizontal: spacing.sm, borderRadius: radius.pill, backgroundColor: colors.background },
  levelHigh: { backgroundColor: colors.yellowSoft },
});
