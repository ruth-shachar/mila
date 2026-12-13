import { StatusBar } from 'expo-status-bar';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  useFonts,
  Rubik_400Regular,
  Rubik_500Medium,
  Rubik_700Bold,
} from '@expo-google-fonts/rubik';
import { colors, fonts, radius, spacing } from './src/theme/theme';

export default function App() {
  // טוענים את הפונט Rubik לפני שמציגים משהו
  const [fontsLoaded] = useFonts({ Rubik_400Regular, Rubik_500Medium, Rubik_700Bold });
  if (!fontsLoaded) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>Mila</Text>
      <Text style={styles.subtitle}>לומדים אנגלית, מילה אחרי מילה</Text>

      <View style={styles.streak}>
        <Text style={styles.streakText}>🔥 יום 1</Text>
      </View>

      <Pressable style={styles.button}>
        <Text style={styles.buttonText}>בואו נתחיל</Text>
      </Pressable>

      <StatusBar style="dark" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
    gap: spacing.md,
  },
  logo: { fontFamily: fonts.bold, fontSize: 48, color: colors.primary },
  subtitle: { fontFamily: fonts.regular, fontSize: 18, color: colors.textMuted },
  streak: {
    backgroundColor: colors.accent,
    borderRadius: radius.pill,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
  },
  streakText: { fontFamily: fonts.medium, color: colors.onAccent },
  button: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    marginTop: spacing.md,
  },
  buttonText: { fontFamily: fonts.bold, fontSize: 18, color: colors.onPrimary },
});
