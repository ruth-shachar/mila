import type { NavigatorScreenParams } from '@react-navigation/native';

// הלשוניות בסרגל התחתון. undefined = המסך לא מקבל פרטים נוספים.
export type TabParamList = {
  Home: undefined;
  Review: undefined;
  Profile: undefined;
};

// כל המסכים באפליקציה. Tabs = הסרגל עם הלשוניות, Lesson = שיעור במסך מלא.
export type RootStackParamList = {
  Tabs: NavigatorScreenParams<TabParamList>;
  Lesson: { lessonId: string }; // איזה שיעור לפתוח
  Placement: undefined; // מבחן המיון
};

// כך TypeScript יודע אילו מסכים קיימים, ויתריע אם ננווט למסך שלא קיים.
declare global {
  namespace ReactNavigation {
    // זו הדרך הרשמית של React Navigation, אז משתיקים כאן את האזהרה של הבודק
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type
    interface RootParamList extends RootStackParamList {}
  }
}
