import type { NavigatorScreenParams } from '@react-navigation/native';

// הלשוניות בסרגל התחתון. undefined = המסך לא מקבל פרטים נוספים.
export type TabParamList = {
  Home: undefined;
  Map: undefined;
  Review: undefined;
  Profile: undefined;
};

// כל המסכים באפליקציה. Tabs = הסרגל עם הלשוניות, Lesson = שיעור במסך מלא.
export type RootStackParamList = {
  Welcome: undefined; // מסך הפתיחה (רק בפעם הראשונה)
  Tabs: NavigatorScreenParams<TabParamList>;
  // איזה שיעור לפתוח, או review = סבב חזרה, או practice = תרגול חופשי מבנק המילים
  Lesson: { lessonId: string } | { review: true } | { practice: true };
  // מבחן המיון. onboardingName = מגיעים ממסך הפתיחה (ואז מדלגים על ההקדמה)
  Placement: { onboardingName?: string } | undefined;
};

// כך TypeScript יודע אילו מסכים קיימים, ויתריע אם ננווט למסך שלא קיים.
declare global {
  namespace ReactNavigation {
    // זו הדרך הרשמית של React Navigation, אז משתיקים כאן את האזהרה של הבודק
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type
    interface RootParamList extends RootStackParamList {}
  }
}
