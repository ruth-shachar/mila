import { StatusBar } from 'expo-status-bar';
import { DarkTheme, DefaultTheme, NavigationContainer, type Theme } from '@react-navigation/native';
import { colors, isDark } from './src/theme/theme';
import {
  useFonts,
  Rubik_400Regular,
  Rubik_500Medium,
  Rubik_700Bold,
} from '@expo-google-fonts/rubik';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { setupRTL } from './src/setup/rtl';
import RootNavigator from './src/navigation/RootNavigator';
import { LearnerProvider } from './src/state/LearnerContext';

// מפעילים כיוון ימין-לשמאל לפני שמשהו מוצג
setupRTL();

// צבעי הניווט (רקע המסכים, הסרגל) לפי המצב הבהיר או הכהה
const base = isDark ? DarkTheme : DefaultTheme;
const navTheme: Theme = {
  ...base,
  colors: {
    ...base.colors,
    primary: colors.primary,
    background: colors.background,
    card: colors.surface,
    text: colors.text,
    border: colors.border,
  },
};

export default function App() {
  // טוענים את הפונט Rubik לפני שמציגים משהו
  const [fontsLoaded] = useFonts({ Rubik_400Regular, Rubik_500Medium, Rubik_700Bold });
  if (!fontsLoaded) return null;

  return (
    // SafeAreaProvider יודע איפה החריץ והפס של הטלפון, כדי שהתוכן לא יוסתר
    <SafeAreaProvider>
      {/* LearnerProvider: המידע על ההתקדמות, משותף לכל המסכים */}
      <LearnerProvider>
        <NavigationContainer direction="rtl" theme={navTheme}>
          {/* כל המסכים והמעברים ביניהם מוגדרים ב-RootNavigator */}
          <RootNavigator />
          <StatusBar style={isDark ? 'light' : 'dark'} />
        </NavigationContainer>
      </LearnerProvider>
    </SafeAreaProvider>
  );
}
