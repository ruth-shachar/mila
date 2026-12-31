import { Pressable, StyleSheet, View } from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import AppText from '../components/AppText';
import Confetti from '../components/Confetti';
import Screen from '../components/Screen';
import { levelInfo } from '../content/levels';
import type { RootStackParamList } from '../navigation/types';
import { certificateStatus } from '../services/certificates';
import { useLearner } from '../state/LearnerContext';
import { colors, fonts, radius, spacing } from '../theme/theme';

// תעודת סיום רמה: מוצגת כשעוברים את מבחני כל היחידות ברמה.
export default function CertificateScreen() {
  const navigation = useNavigation();
  const learner = useLearner();
  const { level } = useRoute<RouteProp<RootStackParamList, 'Certificate'>>().params;
  const status = certificateStatus(learner, level);
  const today = new Date().toLocaleDateString('he-IL', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <Screen>
      <Pressable onPress={() => navigation.goBack()} accessibilityRole="button" accessibilityLabel="סגירה" hitSlop={12}>
        <AppText variant="subtitle" color={colors.textMuted}>✕</AppText>
      </Pressable>

      {status.earned ? (
        <>
          {/* התעודה */}
          <View style={styles.certificate} accessible accessibilityLabel={`תעודת סיום רמה ${level}`}>
            <View style={styles.inner}>
              <AppText style={styles.brand}>Mila</AppText>
              <AppText variant="caption" style={styles.center}>תעודת סיום</AppText>
              <AppText style={styles.seal}>🏅</AppText>
              <AppText variant="subtitle" style={styles.center}>זו התעודה של</AppText>
              <AppText style={styles.name}>{learner.name || 'לומד/ת מצטיין/ת'}</AppText>
              <AppText style={styles.center}>שסיים/ה בהצלחה את</AppText>
              <AppText variant="title" color={colors.primary} style={styles.center}>
                רמה {level} · {levelInfo[level].name}
              </AppText>
              <AppText variant="caption" style={styles.center}>{levelInfo[level].description}</AppText>
              <View style={styles.footer}>
                <AppText variant="caption">{today}</AppText>
                <AppText variant="caption">👧👦👵🐱 נועה, סאם, סבתא רות וליאו</AppText>
              </View>
            </View>
          </View>
          <AppText variant="caption" style={styles.center}>
            אפשר לצלם את המסך ולשתף 📸
          </AppText>
          <Confetti />
        </>
      ) : (
        <View style={styles.locked}>
          <AppText style={styles.seal}>🔒</AppText>
          <AppText variant="title" style={styles.center}>תעודת רמה {level}</AppText>
          <AppText style={styles.center}>
            עוברים את מבחן הסיום של כל יחידה ברמה ומקבלים תעודה. עברתם {status.passed} מתוך {status.total} מבחנים.
          </AppText>
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { textAlign: 'center' },
  certificate: {
    padding: spacing.sm,
    borderRadius: radius.lg,
    backgroundColor: colors.primary,
  },
  inner: {
    gap: spacing.sm,
    padding: spacing.lg,
    borderRadius: radius.md,
    backgroundColor: colors.paper,
    borderWidth: 2,
    borderColor: colors.gold,
    alignItems: 'center',
  },
  brand: { fontFamily: fonts.bold, fontSize: 36, lineHeight: 46, color: colors.primary },
  seal: { fontSize: 64, lineHeight: 80, textAlign: 'center' },
  name: { fontFamily: fonts.bold, fontSize: 30, lineHeight: 40, color: colors.text, textAlign: 'center' },
  footer: {
    width: '100%',
    marginTop: spacing.md,
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    alignItems: 'center',
    gap: 2,
  },
  locked: { gap: spacing.md, padding: spacing.lg, borderRadius: radius.lg, backgroundColor: colors.surface },
});
