import { Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import LessonScreen from '../screens/LessonScreen';
import MapScreen from '../screens/MapScreen';
import GrammarScreen from '../screens/GrammarScreen';
import PreferencesScreen from '../screens/PreferencesScreen';
import ChallengeScreen from '../screens/ChallengeScreen';
import MyWordsScreen from '../screens/MyWordsScreen';
import TalkScreen from '../screens/TalkScreen';
import PronunciationScreen from '../screens/PronunciationScreen';
import StoriesScreen from '../screens/StoriesScreen';
import CertificateScreen from '../screens/CertificateScreen';
import PhrasebookScreen from '../screens/PhrasebookScreen';
import GamesScreen from '../screens/GamesScreen';
import MemoryGameScreen from '../screens/MemoryGameScreen';
import ScrambleGameScreen from '../screens/ScrambleGameScreen';
import ChatScreen from '../screens/ChatScreen';
import PlacementScreen from '../screens/PlacementScreen';
import ProfileScreen from '../screens/ProfileScreen';
import ReviewScreen from '../screens/ReviewScreen';
import WelcomeScreen from '../screens/WelcomeScreen';
import AuthScreen from '../screens/AuthScreen';
import { useLearner } from '../state/LearnerContext';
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
      <Tab.Screen name="Map" component={MapScreen} options={{ title: 'מסלול', tabBarIcon: tabIcon('🗺️') }} />
      <Tab.Screen
        name="Grammar"
        component={GrammarScreen}
        options={{ title: 'דקדוק', tabBarIcon: tabIcon('📘') }}
      />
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

const fullScreen = { animation: 'slide_from_bottom', gestureEnabled: false } as const;

// המחסנית.
// בפעם הראשונה: מסך פתיחה (ומבחן מיון). אחרי זה: הלשוניות, והשיעור נפתח מעליהן במסך מלא.
// כש-onboarded משתנה, React Navigation מחליף לבד בין שתי הקבוצות.
export default function RootNavigator() {
  const { onboarded, signedIn } = useLearner();

  // לפני הכול: מסך ההתחברות
  if (!signedIn) {
    return (
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Auth" component={AuthScreen} />
      </Stack.Navigator>
    );
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {onboarded ? (
        <>
          <Stack.Screen name="Tabs" component={Tabs} />
          <Stack.Screen name="Lesson" component={LessonScreen} options={fullScreen} />
          <Stack.Screen name="Placement" component={PlacementScreen} options={fullScreen} />
          <Stack.Screen name="Preferences" component={PreferencesScreen} options={fullScreen} />
          <Stack.Screen name="Challenge" component={ChallengeScreen} options={fullScreen} />
          <Stack.Screen name="MyWords" component={MyWordsScreen} options={fullScreen} />
          <Stack.Screen name="Talk" component={TalkScreen} options={fullScreen} />
          <Stack.Screen name="Pronunciation" component={PronunciationScreen} options={fullScreen} />
          <Stack.Screen name="Stories" component={StoriesScreen} options={fullScreen} />
          <Stack.Screen name="Certificate" component={CertificateScreen} options={fullScreen} />
          <Stack.Screen name="Phrasebook" component={PhrasebookScreen} options={fullScreen} />
          <Stack.Screen name="Games" component={GamesScreen} options={fullScreen} />
          <Stack.Screen name="MemoryGame" component={MemoryGameScreen} options={fullScreen} />
          <Stack.Screen name="ScrambleGame" component={ScrambleGameScreen} options={fullScreen} />
          <Stack.Screen name="Chat" component={ChatScreen} options={fullScreen} />
        </>
      ) : (
        <>
          <Stack.Screen name="Welcome" component={WelcomeScreen} />
          <Stack.Screen name="Placement" component={PlacementScreen} options={fullScreen} />
        </>
      )}
    </Stack.Navigator>
  );
}
