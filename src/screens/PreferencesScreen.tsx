import { Appearance, Pressable, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AppText from '../components/AppText';
import Button from '../components/Button';
import OptionCard from '../components/OptionCard';
import Screen from '../components/Screen';
import { focusOptions, goalOptions, timeOptions } from '../content/preferences';
import { useLearner } from '../state/LearnerContext';
import TextField from '../components/TextField';
import { levelInfo } from '../content/levels';
import { LEVELS } from '../content/types';
import { useState } from 'react';
import {
  canChangeTheme,
  colors,
  darkColors,
  lightColors,
  setThemeMode,
  spacing,
  themeMode,
  type ThemeMode,
} from '../theme/theme';
import ThemePreview from '../components/ThemePreview';

// הצבעים של כל מצב, בשביל התצוגה המקדימה
const paletteFor = (mode: ThemeMode) =>
  mode === 'dark' || (mode === 'system' && Appearance.getColorScheme() === 'dark') ? darkColors : lightColors;

// עריכת ההעדפות מהשאלון: מטרה, מה לשפר, וכמה זמן ביום. כל שינוי נשמר מיד.
export default function PreferencesScreen() {
  const navigation = useNavigation();
  const learner = useLearner();
  const [name, setName] = useState(learner.name);
  // המראה שנבחר (עוד לא הוחל: מוחל רק אחרי "אישור")
  const [pendingTheme, setPendingTheme] = useState<ThemeMode>(themeMode);

  return (
    <Screen>
      <Pressable onPress={() => navigation.goBack()} accessibilityRole="button" accessibilityLabel="סגירה" hitSlop={12}>
        <AppText variant="subtitle" color={colors.textMuted}>✕</AppText>
      </Pressable>
      <AppText variant="title" color={colors.primary}>ההעדפות שלי</AppText>
      <AppText variant="caption">התרגול החופשי מותאם לפי מה שבוחרים כאן.</AppText>

      {/* שם */}
      <View style={styles.nameRow}>
        <View style={styles.flex}>
          <TextField label="השם שלי" value={name} onChangeText={setName} placeholder="איך קוראים לך?" />
        </View>
        <Button
          title={name.trim() === learner.name ? 'נשמר ✓' : 'שמירה'}
          variant="secondary"
          disabled={!name.trim() || name.trim() === learner.name}
          onPress={() => learner.setPreferences({ name: name.trim() })}
        />
      </View>

      {/* רמה: אפשר לשנות ישירות, בלי מבחן */}
      <AppText variant="subtitle">הרמה שלי</AppText>
      <AppText variant="caption">
        אפשר לשנות בכל רגע. ההתקדמות שלך נשמרת, ורק השיעורים והתרגול מתאימים את עצמם לרמה החדשה.
      </AppText>
      <View style={styles.group}>
        {LEVELS.map((l) => (
          <OptionCard
            key={l}
            emoji={l === learner.level ? '📍' : '📶'}
            label={`${l} · ${levelInfo[l].name}`}
            hint={levelInfo[l].description}
            selected={learner.level === l}
            onPress={() => learner.setLevel(l)}
          />
        ))}
      </View>

      <AppText variant="subtitle">למה את/ה לומד/ת אנגלית?</AppText>
      <View style={styles.group}>
        {goalOptions.map((o) => (
          <OptionCard key={o.id} emoji={o.emoji} label={o.label} selected={learner.goal === o.id} onPress={() => learner.setPreferences({ goal: o.id })} />
        ))}
      </View>

      <AppText variant="subtitle">מה הכי חשוב לך לשפר?</AppText>
      <View style={styles.group}>
        {focusOptions.map((o) => (
          <OptionCard key={o.id} emoji={o.emoji} label={o.label} selected={learner.focus === o.id} onPress={() => learner.setPreferences({ focus: o.id })} />
        ))}
      </View>

      <AppText variant="subtitle">כמה זמן ביום?</AppText>
      <View style={styles.group}>
        {timeOptions.map((o) => (
          <OptionCard
            key={o.goal}
            emoji={o.emoji}
            label={o.label}
            hint={`${o.goal} תרגילים ביום`}
            selected={learner.dailyGoal === o.goal}
            onPress={() => learner.setPreferences({ dailyGoal: o.goal })}
          />
        ))}
      </View>

      {canChangeTheme && (
        <>
          <AppText variant="subtitle">מראה</AppText>
          <View style={styles.group}>
            {[
              { mode: 'light' as const, emoji: '☀️', label: 'בהיר' },
              { mode: 'dark' as const, emoji: '🌙', label: 'כהה' },
              { mode: 'system' as const, emoji: '💻', label: 'לפי המכשיר' },
            ].map((o) => (
              <OptionCard
                key={o.mode}
                emoji={o.emoji}
                label={o.label}
                hint={o.mode === themeMode ? 'המצב הנוכחי' : undefined}
                selected={pendingTheme === o.mode}
                onPress={() => setPendingTheme(o.mode)}
              />
            ))}
          </View>
          {/* תצוגה מקדימה: רואים איך זה ייראה לפני שמחליפים */}
          <AppText variant="caption">תצוגה מקדימה:</AppText>
          <ThemePreview palette={paletteFor(pendingTheme)} />
          {pendingTheme !== themeMode && (
            <Button title="✓ אישור והחלפה" onPress={() => setThemeMode(pendingTheme)} />
          )}
        </>
      )}

      <AppText variant="subtitle">צלילים</AppText>
      <View style={styles.group}>
        <OptionCard
          emoji={learner.soundOn ? '🔊' : '🔇'}
          label={learner.soundOn ? 'צלילי משוב פועלים' : 'צלילי משוב כבויים'}
          hint="לחיצה מחליפה"
          selected={learner.soundOn}
          onPress={() => learner.setPreferences({ soundOn: !learner.soundOn })}
        />
      </View>

      <Button title="סיום" onPress={() => navigation.goBack()} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  group: { gap: spacing.sm, marginBottom: spacing.sm },
  flex: { flex: 1 },
  nameRow: { flexDirection: 'row', alignItems: 'flex-end', gap: spacing.sm },
});
