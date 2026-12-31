import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import SideBar from '../components/SideBar';
import { BottomTabBar, createBottomTabNavigator } from '@react-navigation/bottom-tabs';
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
import PodcastsScreen from '../screens/PodcastsScreen';
import FamiliesGameScreen from '../screens/FamiliesGameScreen';
import LeoScreen from '../screens/LeoScreen';
import CertificateScreen from '../screens/CertificateScreen';
import PhrasebookScreen from '../screens/PhrasebookScreen';
import GamesScreen from '../screens/GamesScreen';
import MemoryGameScreen from '../screens/MemoryGameScreen';
import ScrambleGameScreen from '../screens/ScrambleGameScreen';
import TrueFalseGameScreen from '../screens/TrueFalseGameScreen';
import SpellingGameScreen from '../screens/SpellingGameScreen';
import IceCreamGameScreen from '../screens/IceCreamGameScreen';
import WhoSaidGameScreen from '../screens/WhoSaidGameScreen';
import DictationGameScreen from '../screens/DictationGameScreen';
import HalvesGameScreen from '../screens/HalvesGameScreen';
import NumbersGameScreen from '../screens/NumbersGameScreen';
import SortGameScreen from '../screens/SortGameScreen';
import ReferenceScreen from '../screens/ReferenceScreen';
import WriteRaceGameScreen from '../screens/WriteRaceGameScreen';
import ChatScreen from '../screens/ChatScreen';
import PlacementScreen from '../screens/PlacementScreen';
import ProfileScreen from '../screens/ProfileScreen';
import ReviewScreen from '../screens/ReviewScreen';
import WelcomeScreen from '../screens/WelcomeScreen';
import AuthScreen from '../screens/AuthScreen';
import { useLearner } from '../state/LearnerContext';
import { colors, fonts, WIDE_BREAKPOINT } from '../theme/theme';
import type { RootStackParamList, TabParamList } from './types';

const Tab = createBottomTabNavigator<TabParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();

// אייקון של לשונית: אימוג'י, ובלשונית הפעילה הוא בתוך "גלולה" צבעונית
function tabIcon(emoji: string) {
  return function TabIcon({ focused }: { focused: boolean }) {
    return (
      <View style={[tabStyles.pill, focused && tabStyles.pillOn]}>
        <Text style={[tabStyles.emoji, !focused && tabStyles.dim]}>{emoji}</Text>
      </View>
    );
  };
}

const tabStyles = StyleSheet.create({
  pill: { width: 52, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  pillOn: { backgroundColor: colors.primarySoft },
  emoji: { fontSize: 20, lineHeight: 26 },
  dim: { opacity: 0.6 },
});

// הלשוניות: בטלפון סרגל תחתון, במחשב (מסך רחב) תפריט צד
function Tabs() {
  const { width } = useWindowDimensions();
  const wide = width >= WIDE_BREAKPOINT;
  return (
    <Tab.Navigator
      // "חזרה" (גם בדפדפן) חוזרת ללשונית הקודמת שהייתה פתוחה, ולא ישר לבית
      backBehavior="history"
      tabBar={(props) => (wide ? <SideBar {...props} /> : <BottomTabBar {...props} />)}
      screenOptions={{
        tabBarPosition: wide ? 'right' : 'bottom',
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: { fontFamily: fonts.bold, fontSize: 12, marginTop: 2 },
        tabBarStyle: {
          backgroundColor: colors.surface,
          height: 72,
          paddingTop: 8,
          paddingBottom: 10,
          borderTopWidth: 0,
          boxShadow: '0 -4px 16px rgba(15, 23, 42, 0.06)',
        },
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
          <Stack.Screen navigationKey="app" name="Placement" component={PlacementScreen} options={fullScreen} />
          <Stack.Screen name="Preferences" component={PreferencesScreen} options={fullScreen} />
          <Stack.Screen name="Challenge" component={ChallengeScreen} options={fullScreen} />
          <Stack.Screen name="MyWords" component={MyWordsScreen} options={fullScreen} />
          <Stack.Screen name="Talk" component={TalkScreen} options={fullScreen} />
          <Stack.Screen name="Pronunciation" component={PronunciationScreen} options={fullScreen} />
          <Stack.Screen name="Stories" component={StoriesScreen} options={fullScreen} />
          <Stack.Screen name="Podcasts" component={PodcastsScreen} options={fullScreen} />
          <Stack.Screen name="FamiliesGame" component={FamiliesGameScreen} options={fullScreen} />
          <Stack.Screen name="Leo" component={LeoScreen} options={fullScreen} />
          <Stack.Screen name="Certificate" component={CertificateScreen} options={fullScreen} />
          <Stack.Screen name="Phrasebook" component={PhrasebookScreen} options={fullScreen} />
          <Stack.Screen name="Games" component={GamesScreen} options={fullScreen} />
          <Stack.Screen name="MemoryGame" component={MemoryGameScreen} options={fullScreen} />
          <Stack.Screen name="ScrambleGame" component={ScrambleGameScreen} options={fullScreen} />
          <Stack.Screen name="TrueFalseGame" component={TrueFalseGameScreen} options={fullScreen} />
          <Stack.Screen name="SpellingGame" component={SpellingGameScreen} options={fullScreen} />
          <Stack.Screen name="IceCreamGame" component={IceCreamGameScreen} options={fullScreen} />
          <Stack.Screen name="WhoSaidGame" component={WhoSaidGameScreen} options={fullScreen} />
          <Stack.Screen name="DictationGame" component={DictationGameScreen} options={fullScreen} />
          <Stack.Screen name="HalvesGame" component={HalvesGameScreen} options={fullScreen} />
          <Stack.Screen name="NumbersGame" component={NumbersGameScreen} options={fullScreen} />
          <Stack.Screen name="SortGame" component={SortGameScreen} options={fullScreen} />
          <Stack.Screen name="Reference" component={ReferenceScreen} options={fullScreen} />
          <Stack.Screen name="WriteRaceGame" component={WriteRaceGameScreen} options={fullScreen} />
          <Stack.Screen name="Chat" component={ChatScreen} options={fullScreen} />
        </>
      ) : (
        <>
          <Stack.Screen name="Welcome" component={WelcomeScreen} />
          {/* navigationKey שונה: כשמסיימים את הפתיחה, מסך המבחן של הפתיחה נסגר ועוברים למסך הבית
              (בלי זה React Navigation משאיר אותנו על "Placement", כי יש מסך בשם הזה גם באפליקציה) */}
          <Stack.Screen navigationKey="onboarding" name="Placement" component={PlacementScreen} options={fullScreen} />
        </>
      )}
    </Stack.Navigator>
  );
}
