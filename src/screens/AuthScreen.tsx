import { useEffect, useState } from 'react';
import { Animated, Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AppText from '../components/AppText';
import Button from '../components/Button';
import TextField from '../components/TextField';
import Logo from '../components/Logo';
import { emailError, nameError, passwordError } from '../services/auth';
import { useLearner } from '../state/LearnerContext';
import { colors, fonts, radius, spacing } from '../theme/theme';

const useNativeDriver = Platform.OS !== 'web';
const CAST = ['👧', '👦', '👵', '🐱'];

// דמות שמרחפת למעלה ולמטה, כל אחת בקצב קצת אחר
function FloatingCharacter({ emoji, delay }: { emoji: string; delay: number }) {
  const [y] = useState(() => new Animated.Value(0));
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(y, { toValue: -8, duration: 1400, delay, useNativeDriver }),
        Animated.timing(y, { toValue: 0, duration: 1400, useNativeDriver }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [y, delay]);
  return (
    <Animated.View style={[styles.character, { transform: [{ translateY: y }] }]}>
      <AppText style={styles.characterEmoji}>{emoji}</AppText>
    </Animated.View>
  );
}

// מסך ההתחברות: מופיע לפני הכול. הרשמה, התחברות, או המשיכו בלי חשבון.
// אחרי הרשמה עוברים לשאלון הפתיחה (שמתאים את הרמה), ואחרי התחברות ישר לאפליקציה.
export default function AuthScreen() {
  const learner = useLearner();
  const insets = useSafeAreaInsets();
  const [mode, setMode] = useState<'signup' | 'signin'>(learner.account ? 'signin' : 'signup');
  const [name, setName] = useState('');
  const [email, setEmail] = useState(learner.account?.email ?? '');
  const [password, setPassword] = useState('');
  // השגיאות מוצגות רק אחרי ניסיון ראשון לשלוח
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const errors = {
    name: mode === 'signup' ? nameError(name) : null,
    email: emailError(email),
    password: passwordError(password),
  };
  const valid = !errors.name && !errors.email && !errors.password;
  // מה חסר כדי שהכפתור ייפתח (רמז קצר מתחת לכפתור הכבוי)
  const missing = [
    errors.name && 'שם',
    errors.email && 'מייל תקין',
    errors.password && 'סיסמה של 6 תווים לפחות',
  ].filter(Boolean) as string[];
  const missingText =
    missing.length > 1 ? `${missing.slice(0, -1).join(', ')} ו${missing[missing.length - 1]}` : missing[0];

  function submit() {
    setSubmitted(true);
    setServerError(null);
    if (!valid) return;
    if (mode === 'signup') {
      learner.signUp(name, email, password);
    } else {
      const error = learner.signIn(email, password);
      if (error) setServerError(error);
    }
  }

  function switchMode(next: 'signup' | 'signin') {
    setMode(next);
    setSubmitted(false);
    setServerError(null);
  }

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.pageContent} keyboardShouldPersistTaps="handled">
      {/* החלק העליון: הלוגו והדמויות */}
      <View style={[styles.hero, { paddingTop: insets.top + spacing.xl }]}>
        <Logo size={64} textColor={colors.onPrimary} />
        <AppText variant="subtitle" color={colors.onPrimary} style={styles.center}>
          אנגלית שבאמת מדברים 💬
        </AppText>
        <View style={styles.cast}>
          {CAST.map((emoji, i) => (
            <FloatingCharacter key={emoji} emoji={emoji} delay={i * 250} />
          ))}
        </View>
      </View>

      {/* הכרטיס עם הטופס */}
      <View style={styles.cardWrap}>
        <View style={styles.card}>
          {/* מעבר בין הרשמה להתחברות */}
          <View style={styles.tabs} accessibilityRole="tablist">
            {(['signup', 'signin'] as const).map((m) => (
              <Pressable
                key={m}
                onPress={() => switchMode(m)}
                accessibilityRole="tab"
                accessibilityState={{ selected: mode === m }}
                style={[styles.tab, mode === m && styles.tabOn]}
              >
                <AppText variant="subtitle" color={mode === m ? colors.primary : colors.textMuted}>
                  {m === 'signup' ? 'הרשמה' : 'התחברות'}
                </AppText>
              </Pressable>
            ))}
          </View>

          <AppText variant="title">{mode === 'signup' ? 'בואו נתחיל! 🚀' : 'טוב לראות אתכם שוב 👋'}</AppText>
          <AppText variant="caption">
            {mode === 'signup'
              ? 'חשבון שומר את ההתקדמות שלכם, את הרצף ואת המילים שלמדתם.'
              : 'מתחברים וממשיכים בדיוק מאיפה שעצרתם.'}
          </AppText>

          {mode === 'signup' && (
            <TextField
              label="שם"
              value={name}
              onChangeText={setName}
              placeholder="השם שלכם"
              autoComplete="name"
              error={submitted ? errors.name : null}
              returnKeyType="next"
            />
          )}
          <TextField
            label="מייל"
            value={email}
            onChangeText={setEmail}
            placeholder="name@example.com"
            keyboardType="email-address"
            autoComplete="email"
            autoCapitalize="none"
            ltr
            error={submitted ? errors.email : null}
            returnKeyType="next"
          />
          <TextField
            label="סיסמה"
            value={password}
            onChangeText={setPassword}
            placeholder="לפחות 6 תווים"
            autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
            autoCapitalize="none"
            secure
            ltr
            error={submitted ? errors.password : null}
            returnKeyType="go"
            onSubmitEditing={submit}
          />

          {serverError && (
            <View style={styles.errorBox} accessibilityLiveRegion="polite">
              <AppText color={colors.text}>⚠️ {serverError}</AppText>
            </View>
          )}

          {/* הכפתור כבוי (אפור) עד שהטופס תקין, כמו בשאר האפליקציה */}
          <Button title={mode === 'signup' ? 'יצירת חשבון' : 'התחברות'} disabled={!valid} onPress={submit} />
          {!valid && (
            <AppText variant="caption" style={styles.center}>
              כדי להמשיך מלאו {missingText}
            </AppText>
          )}

          <View style={styles.divider}>
            <View style={styles.line} />
            <AppText variant="caption">או</AppText>
            <View style={styles.line} />
          </View>

          <Button title="המשיכו בלי חשבון" variant="secondary" onPress={learner.continueAsGuest} />
          <AppText variant="caption" style={styles.center}>
            בלי חשבון, ההתקדמות נשמרת רק במכשיר הזה.
          </AppText>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.background },
  pageContent: { flexGrow: 1 },
  center: { textAlign: 'center' },
  hero: {
    backgroundColor: colors.primary,
    alignItems: 'center',
    gap: spacing.sm,
    paddingBottom: 72,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  logo: { fontFamily: fonts.bold, fontSize: 56, lineHeight: 70, color: colors.onPrimary },
  cast: { flexDirection: 'row', gap: spacing.md, marginTop: spacing.md },
  character: {
    width: 60,
    height: 60,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  characterEmoji: { fontSize: 32, lineHeight: 42 },
  cardWrap: { width: '100%', maxWidth: 480, alignSelf: 'center', paddingHorizontal: spacing.md, marginTop: -48, paddingBottom: spacing.xl },
  card: {
    gap: spacing.md,
    padding: spacing.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  tabs: { flexDirection: 'row', backgroundColor: colors.background, borderRadius: radius.pill, padding: 4 },
  tab: { flex: 1, alignItems: 'center', paddingVertical: spacing.sm, borderRadius: radius.pill },
  tabOn: { backgroundColor: colors.surface },
  errorBox: { padding: spacing.md, borderRadius: radius.md, backgroundColor: colors.accentSoft },
  divider: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  line: { flex: 1, height: 1, backgroundColor: colors.border },
});
