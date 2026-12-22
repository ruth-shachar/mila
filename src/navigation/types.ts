import type { NavigatorScreenParams } from '@react-navigation/native';
import type { OnboardingProfile } from '../content/preferences';
import type { Level } from '../content/types';

// הלשוניות בסרגל התחתון. undefined = המסך לא מקבל פרטים נוספים.
export type TabParamList = {
  Home: undefined;
  Map: undefined;
  Grammar: undefined;
  Review: undefined;
  Profile: undefined;
};

// כל המסכים באפליקציה. Tabs = הסרגל עם הלשוניות, Lesson = שיעור במסך מלא.
export type RootStackParamList = {
  Auth: undefined; // מסך ההתחברות
  Welcome: undefined; // שאלון הפתיחה (רק בפעם הראשונה)
  Tabs: NavigatorScreenParams<TabParamList>;
  // איזה שיעור לפתוח, או review = סבב חזרה, או practice = תרגול חופשי מבנק המילים
  Lesson: { lessonId: string } | { review: true } | { practice: true } | { myWords: true } | { weak: true };
  MyWords: undefined; // המילים שלי
  Talk: undefined; // בחירת שיחה עם AI
  Pronunciation: undefined; // מעבדת הגייה
  Stories: undefined; // ספריית סיפורים
  Podcasts: undefined; // רדיו מילה
  Certificate: { level: Level }; // תעודת סיום רמה
  Phrasebook: undefined; // שיחון
  Games: undefined; // מרכז המשחקים
  MemoryGame: undefined;
  ScrambleGame: undefined;
  TrueFalseGame: undefined;
  SpellingGame: undefined;
  IceCreamGame: undefined;
  WhoSaidGame: undefined;
  DictationGame: undefined;
  HalvesGame: undefined;
  NumbersGame: undefined;
  SortGame: undefined;
  Reference: undefined;
  WriteRaceGame: undefined;
  FamiliesGame: undefined;
  Leo: undefined; // הארון של ליאו
  Chat: { scenarioId: string }; // שיחה עם AI
  // מבחן המיון. onboarding = מגיעים משאלון הפתיחה (ואז מדלגים על ההקדמה),
  // startLevel = מאיזו רמה להתחיל לבדוק
  Placement: { onboarding?: OnboardingProfile; startLevel?: Level } | undefined;
  Preferences: undefined; // עריכת ההעדפות (מטרה, מה לשפר, זמן ביום)
  Challenge: undefined; // אתגר 60 שניות
};

// כך TypeScript יודע אילו מסכים קיימים, ויתריע אם ננווט למסך שלא קיים.
declare global {
  namespace ReactNavigation {
    // זו הדרך הרשמית של React Navigation, אז משתיקים כאן את האזהרה של הבודק
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type
    interface RootParamList extends RootStackParamList {}
  }
}
