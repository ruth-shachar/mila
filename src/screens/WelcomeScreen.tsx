import { useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AppText from '../components/AppText';
import Button from '../components/Button';
import OptionCard from '../components/OptionCard';
import Screen from '../components/Screen';
import {
  focusOptions,
  goalOptions,
  OnboardingProfile,
  selfLevelOptions,
  timeOptions,
} from '../content/preferences';
import { useLearner } from '../state/LearnerContext';
import { colors, fonts, radius, spacing, textStart } from '../theme/theme';

// כמה שלבים יש בשאלון (בשביל הנקודות למעלה)
const STEPS = 5;

// שאלון הפתיחה: מופיע רק בפעם הראשונה.
// שם ← למה לומדים ← מה לשפר ← כמה זמן ביום ← מה הרמה (ואז מבחן מיון, אם צריך).
// בכל שאלה, בחירה מעבירה לבד לשאלה הבאה.
export default function WelcomeScreen() {
  const navigation = useNavigation();
  const learner = useLearner();
  const { finishOnboarding } = learner;
  const [step, setStep] = useState(0);
  // אין בחירה מראש: כל שאלה מתחילה בלי תשובה מסומנת (dailyGoal = null עד שבוחרים)
  const [draft, setDraft] = useState<Omit<OnboardingProfile, 'dailyGoal'> & { dailyGoal: number | null }>({
    name: learner.name, // אם נרשמו עם שם, הוא כבר כאן
    goal: null,
    focus: null,
    dailyGoal: null,
  });
  // הפרופיל שנשלח הלאה. עד השאלה האחרונה dailyGoal כבר נבחר; 10 רק כדי שהטיפוס יהיה מספר
  const profile: OnboardingProfile = { ...draft, dailyGoal: draft.dailyGoal ?? 10 };

  // בחירה מסמנת את התשובה. עוברים הלאה רק בלחיצה על "המשך"
  function answer(update: Partial<typeof draft>) {
    setDraft({ ...draft, ...update });
  }

  // השאלה האחרונה: מתחילים מאפס, או ממשיכים למבחן מיון מהרמה שנבחרה
  function chooseLevel(start: (typeof selfLevelOptions)[number]['start']) {
    if (start === null) finishOnboarding(profile, 'A1');
    else navigation.navigate('Placement', { onboarding: profile, startLevel: start });
  }

  // נקודות התקדמות וכפתור "חזרה"
  const header = (
    <View style={styles.header}>
      {step > 0 ? (
        <Pressable onPress={() => setStep(step - 1)} accessibilityRole="button" hitSlop={12}>
          <AppText variant="subtitle" color={colors.textMuted}>→ חזרה</AppText>
        </Pressable>
      ) : (
        <View />
      )}
      <View style={styles.dots} accessibilityLabel={`שלב ${step + 1} מתוך ${STEPS}`}>
        {Array.from({ length: STEPS }, (_, i) => (
          <View key={i} style={[styles.dot, i <= step && styles.dotActive]} />
        ))}
      </View>
    </View>
  );

  // ---------- שלב 1: ברוכים הבאים + שם ----------
  if (step === 0) {
    return (
      <Screen contentStyle={styles.content}>
        {header}
        <AppText style={styles.logo} color={colors.primary}>Mila</AppText>
        <AppText variant="title" style={styles.center}>ברוכים הבאים! 👋</AppText>
        <AppText style={styles.center}>
          כמה שאלות קצרות, ונבנה לכם תוכנית לימוד שמתאימה בדיוק לכם.
        </AppText>
        <View style={styles.field}>
          <AppText variant="subtitle">מה השם שלכם?</AppText>
          <TextInput
            value={profile.name}
            onChangeText={(name) => setDraft({ ...draft, name })}
            placeholder="השם שלכם"
            placeholderTextColor={colors.textMuted}
            style={styles.input}
            maxLength={30}
            accessibilityLabel="השם שלכם"
          />
        </View>
        {/* צריך שם כדי להמשיך, או לבחור במפורש להמשיך בלי שם */}
        <Button title="בואו נתחיל" disabled={!profile.name.trim()} onPress={() => setStep(1)} />
        {!profile.name.trim() && (
          <AppText variant="caption" style={styles.center}>כתבו את השם שלכם כדי להמשיך</AppText>
        )}
        <Pressable
          onPress={() => {
            setDraft({ ...draft, name: '' });
            setStep(1);
          }}
          accessibilityRole="button"
          hitSlop={8}
        >
          <AppText variant="caption" color={colors.primary} style={styles.center}>
            המשיכו בלי שם
          </AppText>
        </Pressable>
      </Screen>
    );
  }

  // ---------- שלבים 2–5: שאלות בחירה ----------
  let title = '';
  let options: ReactNode = null;
  // האם כבר בחרו תשובה בשאלה הנוכחית (רק בשאלות 2–4, שיש בהן "המשך")
  const chosen = step === 1 ? draft.goal !== null : step === 2 ? draft.focus !== null : step === 3 ? draft.dailyGoal !== null : true;

  if (step === 1) {
    title = 'למה אתם לומדים אנגלית?';
    options = goalOptions.map((o) => (
      <OptionCard key={o.id} emoji={o.emoji} label={o.label} selected={profile.goal === o.id} onPress={() => answer({ goal: o.id })} />
    ));
  } else if (step === 2) {
    title = 'מה הכי חשוב לכם לשפר?';
    options = focusOptions.map((o) => (
      <OptionCard key={o.id} emoji={o.emoji} label={o.label} selected={profile.focus === o.id} onPress={() => answer({ focus: o.id })} />
    ));
  } else if (step === 3) {
    title = 'כמה זמן ביום מתאים לכם?';
    options = timeOptions.map((o) => (
      <OptionCard
        key={o.goal}
        emoji={o.emoji}
        label={o.label}
        hint={`${o.goal} תרגילים ביום`}
        selected={draft.dailyGoal === o.goal}
        onPress={() => answer({ dailyGoal: o.goal })}
      />
    ));
  } else {
    title = 'איך האנגלית שלכם היום?';
    options = selfLevelOptions.map((o) => (
      <OptionCard key={o.label} emoji={o.emoji} label={o.label} hint={o.hint} onPress={() => chooseLevel(o.start)} />
    ));
  }

  return (
    <Screen contentStyle={styles.content}>
      {header}
      <AppText variant="title" color={colors.primary}>{title}</AppText>
      {step === 4 && (
        <AppText variant="caption">
          לא צריך להתחיל מההתחלה אם יש לכם בסיס: מבחן קצר יתאים לכם את הרמה, מ-A1 ועד C1.
        </AppText>
      )}
      <View style={styles.options}>{options}</View>
      {step < 4 && (
        <>
          {/* כבוי (אפור) עד שבוחרים תשובה, כמו בשאר האפליקציה */}
          <Button title="המשך" disabled={!chosen} onPress={() => setStep(step + 1)} />
          {!chosen && (
            <AppText variant="caption" style={styles.center}>
              בחרו אפשרות כדי להמשיך
            </AppText>
          )}
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.md },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  dots: { flexDirection: 'row', gap: spacing.xs },
  dot: { width: 8, height: 8, borderRadius: radius.pill, backgroundColor: colors.border },
  dotActive: { backgroundColor: colors.primary, width: 20 },
  logo: { fontFamily: fonts.bold, fontSize: 48, lineHeight: 60, textAlign: 'center' },
  center: { textAlign: 'center' },
  field: { gap: spacing.xs, marginVertical: spacing.md },
  input: {
    fontFamily: fonts.regular,
    fontSize: 18,
    textAlign: textStart,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    borderWidth: 2,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    color: colors.text,
  },
  options: { gap: spacing.sm },
});
