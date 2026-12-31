import type { LinkingOptions, NavigationState, PartialState } from '@react-navigation/native';
import { getLesson } from '../content';
import { AI_CHAT_ENABLED } from '../config/features';
import type { RootStackParamList } from './types';

// ניתוב עם # בכתובת (מתאים ל-GitHub Pages, שלא יודע להגיש כתובות פנימיות כמו /mila/lesson/x).
// כל מסך מקבל כתובת משלו, למשל #/home או #/lesson/a1-u1-l1. כך כפתור "חזרה" של הדפדפן
// חוזר למסך הקודם, ורענון או קישור ישיר פותחים את אותו מסך.
//
// React Navigation יודע לעבוד רק עם הנתיב (pathname). לכן:
// - getPathFromState מחזיר את הנתיב הנוכחי של הדף + #/המסך, כך שרק החלק שאחרי # משתנה
// - getStateFromPath מתעלם מהנתיב וקורא את החלק שאחרי #

const TAB_PATHS = { Home: 'home', Map: 'path', Grammar: 'grammar', Review: 'review', Profile: 'profile' } as const;
type TabName = keyof typeof TAB_PATHS;

// מסכים במסך מלא בלי פרטים נוספים: שם המסך ↔ הכתובת
const SCREEN_PATHS = {
  MyWords: 'my-words',
  Talk: 'talk',
  Pronunciation: 'pronunciation',
  Stories: 'stories',
  Podcasts: 'podcasts',
  Phrasebook: 'phrasebook',
  Games: 'games',
  MemoryGame: 'games/memory',
  ScrambleGame: 'games/scramble',
  TrueFalseGame: 'games/true-false',
  SpellingGame: 'games/spelling',
  IceCreamGame: 'games/ice-cream',
  WhoSaidGame: 'games/who-said',
  DictationGame: 'games/dictation',
  HalvesGame: 'games/halves',
  NumbersGame: 'games/numbers',
  SortGame: 'games/sort',
  WriteRaceGame: 'games/write-race',
  FamiliesGame: 'games/families',
  Reference: 'reference',
  Leo: 'leo',
  Preferences: 'preferences',
  Challenge: 'challenge',
  Placement: 'placement',
} as const;
type ScreenName = keyof typeof SCREEN_PATHS;

// סבבים מיוחדים שנפתחים במסך השיעור
const SESSION_PATHS = { review: 'review', practice: 'practice', myWords: 'my-words', weak: 'weak' } as const;
type SessionKey = keyof typeof SESSION_PATHS;

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

type AnyRoute = { name: string; params?: object; state?: NavigationState | PartialState<NavigationState> };

// המסך שמוצג עכשיו (נכנסים פנימה בתוך הלשוניות)
function focusedChain(state: NavigationState | PartialState<NavigationState>): AnyRoute[] {
  const chain: AnyRoute[] = [];
  let current: typeof state | undefined = state;
  while (current) {
    const route = current.routes[current.index ?? current.routes.length - 1] as AnyRoute | undefined;
    if (!route) break;
    chain.push(route);
    current = route.state;
  }
  return chain;
}

// הכתובת (בלי #) של המסך הנוכחי, או undefined למסכים בלי כתובת (התחברות, פתיחה)
export function pathForState(state: NavigationState | PartialState<NavigationState>): string | undefined {
  const [route, inner] = focusedChain(state);
  if (!route) return undefined;
  const params = (route.params ?? {}) as Record<string, unknown>;
  if (route.name === 'Tabs') {
    const tab = (inner?.name ?? (params.screen as string | undefined) ?? 'Home') as TabName;
    return TAB_PATHS[tab] ?? 'home';
  }
  if (route.name === 'Lesson') {
    if (typeof params.lessonId === 'string') return `lesson/${encodeURIComponent(params.lessonId)}`;
    const session = (Object.keys(SESSION_PATHS) as SessionKey[]).find((k) => k in params);
    return session ? `session/${SESSION_PATHS[session]}` : 'home';
  }
  if (route.name === 'Chat') return typeof params.scenarioId === 'string' ? `chat/${params.scenarioId}` : 'talk';
  if (route.name === 'Certificate') return typeof params.level === 'string' ? `certificate/${params.level}` : 'profile';
  if (route.name in SCREEN_PATHS) return SCREEN_PATHS[route.name as ScreenName];
  return undefined;
}

type RootState = PartialState<NavigationState<RootStackParamList>>;

// מצב ניווט: הלשוניות למטה, ומעליהן (אם צריך) מסך מלא. כך "חזרה" מהמסך המלא מגיעה לבית.
function withTabs(tab: TabName, screen?: { name: string; params?: object }): RootState {
  const tabs = { name: 'Tabs' as const, state: { routes: [{ name: tab }] } };
  const routes = screen ? [tabs, screen] : [tabs];
  return { index: routes.length - 1, routes } as RootState;
}

// מהכתובת (בלי #) למצב ניווט. כתובת לא מוכרת = undefined (ואז נפתח מסך הבית)
export function stateForPath(path: string): RootState | undefined {
  const clean = path.replace(/^\/+|\/+$/g, '').split('?')[0];
  if (!clean) return undefined;
  const tab = (Object.keys(TAB_PATHS) as TabName[]).find((t) => TAB_PATHS[t] === clean);
  if (tab) return withTabs(tab);

  const [first, ...rest] = clean.split('/');
  const arg = decodeURIComponent(rest.join('/'));
  if (first === 'lesson' && arg) {
    // שיעור שלא קיים: לבית (ולא למסך ריק)
    return getLesson(arg) ? withTabs('Home', { name: 'Lesson', params: { lessonId: arg } }) : withTabs('Home');
  }
  if (first === 'session' && arg) {
    const key = (Object.keys(SESSION_PATHS) as SessionKey[]).find((k) => SESSION_PATHS[k] === arg);
    return key ? withTabs('Home', { name: 'Lesson', params: { [key]: true } }) : withTabs('Home');
  }
  if (first === 'chat') {
    // כל עוד השיחה עם AI סגורה, קישור לשיחה פותח את מסך הבחירה (שם כתוב "בקרוב")
    return AI_CHAT_ENABLED && arg
      ? withTabs('Home', { name: 'Chat', params: { scenarioId: arg } })
      : withTabs('Home', { name: 'Talk' });
  }
  if (first === 'certificate') {
    return LEVELS.includes(arg) ? withTabs('Profile', { name: 'Certificate', params: { level: arg } }) : withTabs('Profile');
  }
  const screen = (Object.keys(SCREEN_PATHS) as ScreenName[]).find((s) => SCREEN_PATHS[s] === clean);
  return screen ? withTabs('Home', { name: screen }) : undefined;
}

// החלק שאחרי # (אם בטעות נוסף # פעמיים, לוקחים את הראשון)
export function currentHashPath(): string {
  if (typeof window === 'undefined') return '';
  return window.location.hash.replace(/^#/, '').split('#')[0];
}

function pageBase(): string {
  return typeof window === 'undefined' ? '/' : window.location.pathname + window.location.search;
}

// React Navigation מוסיף לפעמים את ה-# הנוכחי לסוף הכתובת (כשהמסך לא השתנה), ואז יוצא #/home#/home.
// מתקנים את זה בכל כתיבה להיסטוריה: משאירים רק את ה-# הראשון.
if (typeof window !== 'undefined' && window.history) {
  const clean = (url?: string | URL | null) => {
    if (typeof url !== 'string') return url;
    const first = url.indexOf('#');
    const second = first >= 0 ? url.indexOf('#', first + 1) : -1;
    return second >= 0 ? url.slice(0, second) : url;
  };
  const { pushState, replaceState } = window.history;
  window.history.pushState = function (data, unused, url) {
    pushState.call(this, data, unused, clean(url));
  };
  window.history.replaceState = function (data, unused, url) {
    replaceState.call(this, data, unused, clean(url));
  };
}

export const linking: LinkingOptions<RootStackParamList> = {
  prefixes: [],
  // הארגומנט הוא הנתיב של הדף (למשל /mila/), אז קוראים את הכתובת מה-# עצמו
  getStateFromPath: (path) => {
    const hashIndex = path.indexOf('#');
    return stateForPath(hashIndex >= 0 ? path.slice(hashIndex + 1).split('#')[0] : currentHashPath());
  },
  getPathFromState: (state) => {
    const path = pathForState(state);
    // מסך בלי כתובת (התחברות, שאלון הפתיחה): משאירים את ה-# שהיה, כדי לא לאבד קישור שביקשו
    if (path === undefined) return pageBase() + (typeof window === 'undefined' ? '' : window.location.hash);
    return `${pageBase()}#/${path}`;
  },
};
