import { Pressable, StyleSheet, View } from 'react-native';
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
import { colors, spacing } from '../theme/theme';

// עריכת ההעדפות מהשאלון: מטרה, מה לשפר, וכמה זמן ביום. כל שינוי נשמר מיד.
export default function PreferencesScreen() {
  const navigation = useNavigation();
  const learner = useLearner();
  const [name, setName] = useState(learner.name);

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
