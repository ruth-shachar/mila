import { Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import LessonScreen from '../screens/LessonScreen';
import PlacementScreen from '../screens/PlacementScreen';
import ProfileScreen from '../screens/ProfileScreen';
import ReviewScreen from '../screens/ReviewScreen';
import { colors, fonts } from '../theme/theme';
import type { RootStackParamList, TabParamList } from './types';

const Tab = createBottomTabNavigator<TabParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();

// אייקון פשוט מאימוג'י. בהמשך אפשר להחליף לאייקונים מעוצבים.
function tabIcon(emoji: string) {
  return function TabIcon() {
    return <Text style={{ fontSize: 20 }}>{emoji}</Text>;
  };
}

// הסרגל התחתון עם הלשוניות
function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: { fontFamily: fonts.medium, fontSize: 12 },
        tabBarStyle: { backgroundColor: colors.surface },
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'בית', tabBarIcon: tabIcon('🏠') }} />
      <Tab.Screen
        name="Review"
        component={ReviewScreen}
        options={{ title: 'חזרה', tabBarIcon: tabIcon('🔁') }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: 'פרופיל', tabBarIcon: tabIcon('👤') }}
      />
    </Tab.Navigator>
  );
}

// המחסנית: הלשוניות הן המסך הבסיסי, והשיעור נפתח מעליהן במסך מלא (בלי הסרגל).
export default function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Tabs" component={Tabs} />
      <Stack.Screen
        name="Lesson"
        component={LessonScreen}
        options={{ animation: 'slide_from_bottom', gestureEnabled: false }}
      />
      <Stack.Screen
        name="Placement"
        component={PlacementScreen}
        options={{ animation: 'slide_from_bottom', gestureEnabled: false }}
      />
    </Stack.Navigator>
  );
}
