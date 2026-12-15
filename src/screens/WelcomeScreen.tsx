import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AppText from '../components/AppText';
import Button from '../components/Button';
import Screen from '../components/Screen';
import { units } from '../content';
import { useLearner } from '../state/LearnerContext';
import { colors, fonts, radius, spacing, textStart } from '../theme/theme';

// מסך הפתיחה: מופיע רק בפעם הראשונה. שואלים שם, ובוחרים מאיפה להתחיל.
export default function WelcomeScreen() {
  const navigation = useNavigation();
  const { finishOnboarding } = useLearner();
  const [name, setName] = useState('');

  return (
    <Screen contentStyle={styles.content}>
      <AppText style={styles.logo} color={colors.primary}>Mila</AppText>
      <AppText variant="title" style={styles.center}>ברוכים הבאים! 👋</AppText>
      <AppText style={styles.center}>
        כמה דקות ביום, ואנגלית שבאמת אפשר להשתמש בה. נתחיל?
      </AppText>

      <View style={styles.field}>
        <AppText variant="subtitle">איך קוראים לך?</AppText>
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="השם שלך"
          placeholderTextColor={colors.textMuted}
          style={styles.input}
          maxLength={30}
          accessibilityLabel="השם שלך"
        />
      </View>

      <Button title="מתחילים מאפס" onPress={() => finishOnboarding(name, units[0].id)} />
      <Button
        title="יש לי בסיס, בואו נבדוק את הרמה"
        variant="secondary"
        onPress={() => navigation.navigate('Placement', { onboardingName: name })}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { justifyContent: 'center', gap: spacing.md },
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
});
