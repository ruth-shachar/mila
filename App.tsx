import { StatusBar } from 'expo-status-bar';
import { Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  useFonts,
  Rubik_400Regular,
  Rubik_500Medium,
  Rubik_700Bold,
} from '@expo-google-fonts/rubik';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { colors, fonts } from './src/theme/theme';
import { setupRTL } from './src/setup/rtl';
import HomeScreen from './src/screens/HomeScreen';
import LessonScreen from './src/screens/LessonScreen';
import ProfileScreen from './src/screens/ProfileScreen';

// סרגל הניווט התחתון: כל Tab.Screen הוא לשונית אחת
const Tab = createBottomTabNavigator();

// מפעילים כיוון ימין-לשמאל לפני שמשהו מוצג
setupRTL();

// אייקון פשוט מאימוג'י. בהמשך אפשר להחליף לאייקונים מעוצבים.
const tabIcon = (emoji: string) => () => <Text style={{ fontSize: 20 }}>{emoji}</Text>;

export default function App() {
  // טוענים את הפונט Rubik לפני שמציגים משהו
  const [fontsLoaded] = useFonts({ Rubik_400Regular, Rubik_500Medium, Rubik_700Bold });
  if (!fontsLoaded) return null;

  return (
    // SafeAreaProvider יודע איפה החריץ והפס של הטלפון, כדי שהתוכן לא יוסתר
    <SafeAreaProvider>
    <NavigationContainer direction="rtl">
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.textMuted,
          tabBarLabelStyle: { fontFamily: fonts.medium, fontSize: 12 },
          tabBarStyle: { backgroundColor: colors.surface },
        }}
      >
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'בית', tabBarIcon: tabIcon('🏠') }}
        />
        <Tab.Screen
          name="Lesson"
          component={LessonScreen}
          options={{ title: 'שיעור', tabBarIcon: tabIcon('📖') }}
        />
        <Tab.Screen
          name="Profile"
          component={ProfileScreen}
          options={{ title: 'פרופיל', tabBarIcon: tabIcon('👤') }}
        />
      </Tab.Navigator>
      <StatusBar style="dark" />
    </NavigationContainer>
    </SafeAreaProvider>
  );
}
