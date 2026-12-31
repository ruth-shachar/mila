import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef } from 'react';
import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
  useNavigationContainerRef,
  type Theme,
} from '@react-navigation/native';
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
import { LearnerProvider, useLearner } from './src/state/LearnerContext';
import { currentHashPath, linking, pathForState, stateForPath } from './src/navigation/linking';
import type { RootStackParamList } from './src/navigation/types';
import { documentTitle } from './src/navigation/titles';

// מפעילים כיוון ימין-לשמאל לפני שמשהו מוצג
setupRTL();

// הכתובת שביקשו כשהאתר נפתח (למשל קישור לשיעור). אם צריך קודם להתחבר או לעבור את שאלון הפתיחה,
// פותחים אותה מיד אחרי זה.
const requestedPath = currentHashPath();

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
        <AppNavigation />
      </LearnerProvider>
    </SafeAreaProvider>
  );
}

// הניווט: כל מסך מקבל כתובת עם # (linking), כך שכפתור "חזרה" של הדפדפן ורענון הדף עובדים
function AppNavigation() {
  const { signedIn, onboarded } = useLearner();
  const navigationRef = useNavigationContainerRef<RootStackParamList>();
  const ready = signedIn && onboarded;
  const wasReady = useRef(ready);

  // סיימו להתחבר / את שאלון הפתיחה: אם האתר נפתח מקישור למסך מסוים, עוברים אליו עכשיו
  useEffect(() => {
    if (ready && !wasReady.current) {
      const state = stateForPath(requestedPath);
      // מחכים רגע, עד שהמסכים של האפליקציה מוכנים
      if (state) setTimeout(() => navigationRef.reset(state as Parameters<typeof navigationRef.reset>[0]), 0);
    }
    wasReady.current = ready;
  }, [ready, navigationRef]);

  // שינו את הכתובת ידנית (הקלידו #/games, או לחצו על קישור): עוברים למסך שבכתובת.
  // ("חזרה" ו"קדימה" של הדפדפן מטופלים כבר ב-linking, ואז המסך כבר מתאים לכתובת ולא עושים כלום)
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onHashChange = (event: HashChangeEvent) => {
      // הכתובת שביקשו (לוקחים אותה מהאירוע, כי React Navigation עלול לשנות את הכתובת מיד אחר כך)
      const hashIndex = event.newURL.indexOf('#');
      const path = hashIndex >= 0 ? event.newURL.slice(hashIndex + 1).split('#')[0] : '';
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (!ready || !navigationRef.isReady()) return;
        const current = navigationRef.getRootState();
        if (current && `/${pathForState(current) ?? ''}` === path) return;
        // כתובת לא מוכרת: לבית
        const state = stateForPath(path) ?? stateForPath('/home');
        if (state) navigationRef.reset(state as Parameters<typeof navigationRef.reset>[0]);
      }, 50);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, [ready, navigationRef]);

  return (
    <NavigationContainer
      ref={navigationRef}
      direction="rtl"
      theme={navTheme}
      linking={linking}
      // כותרת הלשונית בדפדפן, בעברית (למשל "Mila — שיעור")
      documentTitle={{ formatter: (_options, route) => documentTitle(route) }}
    >
      {/* כל המסכים והמעברים ביניהם מוגדרים ב-RootNavigator */}
      <RootNavigator />
      <StatusBar style={isDark ? 'light' : 'dark'} />
    </NavigationContainer>
  );
}
