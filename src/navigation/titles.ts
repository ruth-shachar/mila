// כותרת הלשונית בדפדפן לכל מסך, בעברית (במקום שמות טכניים כמו "Lesson" או "WriteRaceGame").
// React Navigation מעדכן אותה בכל מעבר מסך, כולל "חזרה" ו"קדימה" של הדפדפן.

const BRAND = 'Mila';

const TITLES: Record<string, string> = {
  Auth: 'התחברות',
  Welcome: 'ברוכים הבאים',
  Placement: 'מבחן רמה',
  Home: 'בית',
  Map: 'מסלול',
  Grammar: 'דקדוק',
  Review: 'חזרה',
  Profile: 'פרופיל',
  Lesson: 'שיעור',
  Preferences: 'העדפות',
  Challenge: 'אתגר 60 שניות',
  MyWords: 'המילים שלי',
  Talk: 'שיחה עם AI',
  Chat: 'שיחה עם AI',
  Pronunciation: 'מעבדת הגייה',
  Stories: 'סיפורים',
  Podcasts: 'פודקאסטים',
  Leo: 'הארון של ליאו',
  Certificate: 'תעודת סיום רמה',
  Phrasebook: 'שיחון',
  Reference: 'טבלאות עזר',
  Games: 'משחקים',
  MemoryGame: 'משחק זיכרון',
  ScrambleGame: 'מילה מבולגנת',
  TrueFalseGame: 'נכון או לא?',
  SpellingGame: 'תחרות איות',
  IceCreamGame: 'גלידה נמסה',
  WhoSaidGame: 'מי אמר את זה?',
  DictationGame: 'הכתבה',
  HalvesGame: 'חצאי משפטים',
  NumbersGame: 'מספרים באוזן',
  SortGame: 'מיון מהיר',
  WriteRaceGame: 'מירוץ כתיבה',
  FamiliesGame: 'משפחות מילים',
};

// בסבב חזרה או תרגול (שנפתחים במסך השיעור) הכותרת מתאימה לסבב
function lessonTitle(params: object | undefined): string {
  if (params && 'review' in params) return 'חזרה';
  if (params && ('practice' in params || 'myWords' in params || 'weak' in params)) return 'תרגול';
  return TITLES.Lesson;
}

export function documentTitle(route: { name: string; params?: object } | undefined): string {
  if (!route) return BRAND;
  // הלשוניות עצמן (בלי לשונית פנימית ידועה, למשל אחרי שחזור מצב ב"חזרה" של הדפדפן): הלשונית מהפרמטרים, או הבית
  const tab = route.params && 'screen' in route.params ? String((route.params as { screen: unknown }).screen) : 'Home';
  const title =
    route.name === 'Lesson' ? lessonTitle(route.params) : route.name === 'Tabs' ? TITLES[tab] : TITLES[route.name];
  return title ? `${BRAND} — ${title}` : BRAND;
}
