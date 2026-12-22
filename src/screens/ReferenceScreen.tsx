import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AppText from '../components/AppText';
import Card from '../components/Card';
import ResponsiveGrid from '../components/ResponsiveGrid';
import Screen from '../components/Screen';
import SpeakButton from '../components/SpeakButton';
import { irregularVerbs, linkingWords, prepositions, tenses, writingRules } from '../content/reference';
import { affixRules, wordFamilies } from '../content/wordFamilies';
import { speakEnglish } from '../services/speech';
import { colors, englishText, fonts, ltrRow, radius, spacing } from '../theme/theme';

type Section = 'verbs' | 'tenses' | 'linking' | 'prepositions' | 'writing' | 'families';
const SECTIONS: { id: Section; label: string }[] = [
  { id: 'verbs', label: '🔁 פעלים חריגים' },
  { id: 'tenses', label: '⏳ הזמנים' },
  { id: 'linking', label: '🔗 מילות קישור' },
  { id: 'prepositions', label: '📍 מילות יחס' },
  { id: 'writing', label: '✍️ כתיבה נכונה' },
  { id: 'families', label: '👪 משפחות מילים' },
];

// דפי עזר: טבלאות קצרות לפתוח בכל רגע (פעלים חריגים, זמנים, מילות קישור ועוד).
export default function ReferenceScreen() {
  const navigation = useNavigation();
  const [section, setSection] = useState<Section>('verbs');
  const [search, setSearch] = useState('');

  const query = search.trim().toLowerCase();
  const verbs = irregularVerbs.filter(
    ([a, b, c, he]) => !query || [a, b, c].some((w) => w.includes(query)) || he.includes(query),
  );

  return (
    <Screen>
      <Pressable onPress={() => navigation.goBack()} accessibilityRole="button" accessibilityLabel="סגירה" hitSlop={12}>
        <AppText variant="subtitle" color={colors.textMuted}>✕</AppText>
      </Pressable>
      <AppText variant="title" color={colors.primary}>📋 דפי עזר</AppText>
      <AppText variant="caption">טבלאות קצרות שאפשר לחזור אליהן בכל רגע. לחצו על שורה כדי לשמוע אותה.</AppText>

      <View style={styles.chips} accessibilityRole="tablist">
        {SECTIONS.map((s) => {
          const selected = s.id === section;
          return (
            <Pressable
              key={s.id}
              onPress={() => setSection(s.id)}
              accessibilityRole="tab"
              accessibilityState={{ selected }}
              style={({ pressed }) => [styles.chip, selected && styles.chipSelected, pressed && styles.pressed]}
            >
              <AppText color={selected ? colors.onPrimary : colors.text}>{s.label}</AppText>
            </Pressable>
          );
        })}
      </View>

      {section === 'verbs' && (
        <>
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="חיפוש פועל (באנגלית או בעברית)"
            placeholderTextColor={colors.textMuted}
            autoCapitalize="none"
            autoCorrect={false}
            style={styles.search}
          />
          <AppText variant="caption">🔊 לחצו על פועל כדי לשמוע את שלוש הצורות שלו</AppText>
          <View style={[styles.verbRow, styles.verbHead, { flexDirection: ltrRow }]}>
            <AppText variant="caption" style={[styles.verbCell, styles.headCell]}>בסיס</AppText>
            <AppText variant="caption" style={[styles.verbCell, styles.headCell]}>עבר</AppText>
            <AppText variant="caption" style={[styles.verbCell, styles.headCell]}>צורה 3</AppText>
            <View style={styles.soundCell} />
          </View>
          {verbs.map(([a, b, c, he]) => (
            <Pressable
              key={a}
              onPress={() => speakEnglish(`${a}, ${b.replace(' / ', ', ')}, ${c}.`)}
              accessibilityRole="button"
              accessibilityLabel={`${a}, ${b}, ${c}: ${he}`}
              style={({ pressed }) => [styles.verbRow, pressed && styles.pressed]}
            >
              <View style={{ flexDirection: ltrRow }}>
                <AppText variant="subtitle" style={[englishText, styles.verbCell]}>{a}</AppText>
                <AppText variant="subtitle" color={colors.primary} style={[englishText, styles.verbCell]}>{b}</AppText>
                <AppText variant="subtitle" color={colors.primary} style={[englishText, styles.verbCell]}>{c}</AppText>
                <AppText style={styles.soundCell}>🔊</AppText>
              </View>
              <AppText variant="caption">{he}</AppText>
            </Pressable>
          ))}
          {verbs.length === 0 && <AppText variant="caption">לא מצאנו פועל כזה ברשימה.</AppText>}
        </>
      )}

      {section === 'tenses' && (
        <ResponsiveGrid>
          {tenses.map((t) => (
            <Card key={t.name}>
              <View style={styles.titleRow}>
                <AppText variant="subtitle" style={styles.flex}>{t.he}</AppText>
                <AppText variant="caption" color={colors.primary}>{t.level}</AppText>
              </View>
              <AppText variant="caption" style={englishText}>{t.name}</AppText>
              <AppText variant="caption" color={colors.text}>מתי? {t.when}</AppText>
              <AppText color={colors.primary} style={englishText}>{t.form}</AppText>
              <View style={[styles.exampleRow, { flexDirection: ltrRow }]}>
                <AppText style={[englishText, styles.flex]}>{t.example}</AppText>
                <SpeakButton text={t.example} size={34} />
              </View>
              <AppText variant="caption">{t.exampleHe}</AppText>
            </Card>
          ))}
        </ResponsiveGrid>
      )}

      {(section === 'linking' || section === 'prepositions') &&
        (section === 'linking' ? linkingWords : prepositions).map((g) => (
          <Card key={g.group}>
            <AppText variant="subtitle">{g.group}</AppText>
            {g.words.map(([en, he, example]) => (
              <Pressable
                key={en + example}
                onPress={() => speakEnglish(example)}
                accessibilityRole="button"
                style={({ pressed }) => [styles.wordRow, pressed && styles.pressed]}
              >
                <View style={styles.titleRow}>
                  <AppText variant="subtitle" color={colors.primary} style={englishText}>{en}</AppText>
                  <AppText variant="caption" style={styles.flex}>= {he}</AppText>
                </View>
                <AppText style={englishText}>🔊 {example}</AppText>
              </Pressable>
            ))}
          </Card>
        ))}

      {section === 'writing' &&
        writingRules.map((g) => (
          <Card key={g.title}>
            <AppText variant="subtitle">{g.title}</AppText>
            {g.rules.map(([rule, example], i) => (
              <View key={rule} style={styles.wordRow}>
                <AppText>{i + 1}. {rule}</AppText>
                <AppText color={colors.primary} style={englishText}>{example}</AppText>
              </View>
            ))}
          </Card>
        ))}

      {section === 'families' && (
        <>
          <AppText variant="caption">סיומות ותחיליות משנות את סוג המילה. ככה ממילה אחת מקבלים משפחה שלמה.</AppText>
          {affixRules.map((g) => (
            <Card key={g.title}>
              <AppText variant="subtitle">{g.title}</AppText>
              {g.rules.map(([affix, meaning, example]) => (
                <View key={affix} style={styles.wordRow}>
                  <View style={styles.familyHead}>
                    <AppText variant="subtitle" color={colors.primary} style={englishText}>{affix}</AppText>
                    <AppText variant="caption" style={styles.flex}>= {meaning}</AppText>
                  </View>
                  <AppText style={englishText}>{example}</AppText>
                </View>
              ))}
            </Card>
          ))}
          <AppText variant="subtitle">👪 משפחות לדוגמה</AppText>
          <ResponsiveGrid>
            {wordFamilies.map((f) => (
              <Card key={f.words[0].en}>
                <AppText variant="caption" color={colors.textMuted}>רמה {f.level}</AppText>
                {f.words.map((w) => (
                  <Pressable key={w.en} onPress={() => speakEnglish(w.en)} accessibilityRole="button" style={styles.familyHead}>
                    <AppText variant="subtitle" style={englishText}>🔊 {w.en}</AppText>
                    <AppText variant="caption" style={styles.flex}>= {w.he} · {w.pos}</AppText>
                  </Pressable>
                ))}
              </Card>
            ))}
          </ResponsiveGrid>
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  chipSelected: { backgroundColor: colors.primary, borderColor: colors.primary },
  pressed: { opacity: 0.8 },
  search: {
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    color: colors.text,
    fontFamily: fonts.regular,
    fontSize: 16,
    textAlign: 'right',
  },
  verbHead: { backgroundColor: 'transparent', paddingVertical: 0 },
  verbRow: { gap: 2, padding: spacing.sm, borderRadius: radius.md, backgroundColor: colors.surface },
  verbCell: { flex: 1 },
  headCell: { textAlign: 'left' },
  soundCell: { width: 32, fontSize: 20, lineHeight: 28, textAlign: 'center' },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  exampleRow: { alignItems: 'center', gap: spacing.sm },
  wordRow: { gap: 2, paddingVertical: spacing.xs },
  familyHead: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingVertical: 2 },
  flex: { flex: 1 },
});
