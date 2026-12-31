import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import {
  addXp,
  addMyWords,
  seedMyWords,
  snoozeLevelSuggestion,
  claimQuest,
  markDifficult,
  markLearned,
  removeMyWord,
  type MyWord,
  wordOfExercise,
  recordChallenge,
  recordGame,
  fixCurrentUnit,
  LearnerData,
  newLearner,
  recordExercise,
  recordLessonComplete,
  recordReviewAnswer,
  recordSessionComplete,
  type SessionKind,
  seedReview,
} from '../services/progress';
import { clearSaved, loadSaved, save } from '../services/storage';
import { setSoundsEnabled } from '../services/sounds';
import { recordTopicAnswer } from '../services/weakness';
import { todayKey } from '../services/dates';
import { hashPassword } from '../services/auth';
import { getUnit, storyUnitFor } from '../content';
import { levelBelow, type Exercise, type Level } from '../content/types';
import type { DictEntry } from '../services/dictionary';
import type { Focus, Goal, OnboardingProfile } from '../content/preferences';
import { clearActiveLesson } from '../services/activeLesson';

// "זיכרון" משותף לכל המסכים: מי הלומד/ת ואיפה הוא/היא בתוכנית.
// הנתונים נטענים מהמכשיר כשהאפליקציה עולה, ונשמרים בכל שינוי.
type Learner = LearnerData & {
  // סיום שאלון הפתיחה: הפרופיל + הרמה שנקבעה (מהמבחן או "מתחילים מאפס")
  finishOnboarding: (profile: OnboardingProfile, level: Level) => void;
  // שינוי רמה (למשל אחרי מבחן מיון חוזר): גם יחידת הסיפור מתעדכנת
  setLevel: (level: Level) => void;
  snoozeLevelSuggestion: () => void;
  // שמירת תוצאה של מבחן מיון (להיסטוריה ולגרף)
  recordPlacement: (level: Level, correct: number, total: number) => void;
  // ליאו: להלביש פריט (או null כדי להוריד), ולסמן פריטים חדשים כ"נראו"
  equipLeo: (slot: 'head' | 'face' | 'neck' | 'hand', itemId: string | null) => void;
  markLeoSeen: (ids: string[]) => void;
  setPreferences: (prefs: {
    goal?: Goal | null;
    focus?: Focus | null;
    dailyGoal?: number;
    soundOn?: boolean;
    name?: string;
    tourDone?: boolean;
  }) => void;
  // fromReview = התרגיל נבדק בסבב חזרה (ולא בשיעור)
  // spoke = נספר כתרגיל דיבור מוצלח (ברירת מחדל: תרגיל מסוג speak). הקלדה במקום דיבור: false
  exerciseChecked: (exercise: Exercise, correct: boolean, fromReview: boolean, spoke?: boolean) => void;
  // המילים שלי: הוספה, מחיקה, ותוצאה על מילה (טעות = מילה קשה)
  addWord: (entry: DictEntry) => void;
  removeWord: (en: string) => void;
  // ביטול מחיקה: מחזירים את המילה כמו שהייתה (כולל כמה פעמים טעו בה)
  restoreWord: (word: MyWord) => void;
  wordResult: (entry: DictEntry, correct: boolean) => void;
  claimQuest: (questId: string) => void;
  // התחברות
  signUp: (name: string, email: string, password: string) => void;
  signIn: (email: string, password: string) => string | null; // מחזיר הודעת שגיאה, או null אם הצליח
  continueAsGuest: () => void;
  signOut: () => void;
  lessonCompleted: (lessonId: string, seconds: number) => void;
  sessionCompleted: (kind: SessionKind, seconds: number) => void;
  // נקודות. perfectLesson = השיעור הושלם בלי טעויות (נספר להישגים)
  earnXp: (amount: number, perfectLesson?: boolean) => void;
  // שלב בשיעור הושלם: שומרים כמה נקודות הוא כבר נתן (הכי הרבה שהיה)
  stageAwarded: (key: string, value: number) => void;
  challengeFinished: (score: number) => void;
  gameFinished: (game: string, score: number, lowerIsBetter: boolean, xp: number, seconds: number) => void;
  resetProgress: () => void;
};

const LearnerContext = createContext<Learner | null>(null);

// עוטף את כל האפליקציה (ב-App.tsx), כדי שכל המסכים יגיעו לאותו מידע
export function LearnerProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<LearnerData>(newLearner);
  const [loaded, setLoaded] = useState(false);

  // טעינה פעם אחת כשהאפליקציה עולה.
  // ...newLearner קודם: אם נוסיף בעתיד שדה חדש, נתונים ישנים יקבלו ערך ברירת מחדל.
  useEffect(() => {
    loadSaved<LearnerData>().then((saved) => {
      // seedReview: שיעורים שהושלמו לפני שהייתה חזרה נכנסים לחזרה
      // fixCurrentUnit: אם נוספה יחידה חדשה לפני היחידה הנוכחית, חוזרים אליה
      if (saved) {
        const merged = { ...newLearner, ...saved };
        // נתונים מלפני שהייתה "רמה": לוקחים אותה מהיחידה הנוכחית
        if (!saved.level) merged.level = getUnit(merged.currentUnitId)?.level ?? 'A1';
        // נוספה יחידת סיפור לרמה של הלומד/ת (למשל B2)? עוברים אליה מיחידה של רמה נמוכה יותר
        const unitNow = getUnit(merged.currentUnitId);
        const fits = storyUnitFor(merged.level);
        if (unitNow && levelBelow(unitNow.level, merged.level) && fits.level === merged.level) {
          merged.currentUnitId = fits.id;
        }
        setData(seedMyWords(fixCurrentUnit(seedReview(merged))));
      }
      setLoaded(true);
    });
  }, []);

  // שמירה בכל פעם שהנתונים משתנים (רק אחרי שהטעינה הסתיימה, כדי לא לדרוס)
  useEffect(() => {
    if (loaded) save(data);
  }, [data, loaded]);

  // הגדרת הצלילים (אפשר לכבות בהעדפות)
  useEffect(() => {
    setSoundsEnabled(data.soundOn);
  }, [data.soundOn]);

  // עד שהנתונים נטענים לא מציגים כלום (זה לוקח רגע קצר)
  if (!loaded) return null;

  const value: Learner = {
    ...data,
    finishOnboarding: (profile, level) =>
      setData((d) => ({
        ...d,
        name: profile.name.trim(),
        goal: profile.goal,
        focus: profile.focus,
        dailyGoal: profile.dailyGoal,
        level,
        currentUnitId: storyUnitFor(level).id,
        onboarded: true,
      })),
    // רמה חדשה: מתחילים לספור תשובות מחדש (בשביל ההתאמה החכמה)
    setLevel: (level) =>
      setData((d) => ({
        ...d,
        level,
        currentUnitId: storyUnitFor(level).id,
        recentResults: [],
        levelAnswerCount: 0,
        levelSnoozeUntil: 0,
      })),
    snoozeLevelSuggestion: () => setData((d) => snoozeLevelSuggestion(d)),
    equipLeo: (slot, itemId) =>
      setData((d) => {
        const leoItems = { ...d.leoItems };
        if (itemId) leoItems[slot] = itemId;
        else delete leoItems[slot];
        return { ...d, leoItems };
      }),
    markLeoSeen: (ids) => setData((d) => ({ ...d, leoSeen: [...new Set([...d.leoSeen, ...ids])] })),
    recordPlacement: (level, correct, total) =>
      setData((d) => ({
        ...d,
        placementHistory: [...d.placementHistory, { date: todayKey(), level, correct, total }].slice(-24),
      })),
    setPreferences: (prefs) => setData((d) => ({ ...d, ...prefs })),
    exerciseChecked: (exercise, correct, fromReview, spoke = exercise.type === 'speak') =>
      setData((d) => {
        let next = recordExercise(d, correct, spoke);
        next = recordReviewAnswer(next, exercise.id, correct, fromReview);
        next = recordTopicAnswer(next, exercise, correct);
        const word = wordOfExercise(exercise);
        if (word) next = correct ? markLearned(next, word) : markDifficult(next, word);
        return next;
      }),
    addWord: (entry) => setData((d) => addMyWords(d, [entry])),
    removeWord: (en) => setData((d) => removeMyWord(d, en)),
    restoreWord: (word) => setData((d) => ({ ...d, myWords: { ...d.myWords, [word.en.toLowerCase()]: word } })),
    wordResult: (entry, correct) => setData((d) => (correct ? markLearned(d, entry) : markDifficult(d, entry))),
    claimQuest: (questId) => setData((d) => claimQuest(d, questId)),
    signUp: (name, email, password) =>
      setData((d) => ({
        ...d,
        name: name.trim(),
        signedIn: true,
        account: { name: name.trim(), email: email.trim().toLowerCase(), passwordHash: hashPassword(password, email) },
      })),
    // כרגע החשבון שמור במכשיר, אז בודקים מולו. (בשלב הבא: מול השרת)
    signIn: (email, password) => {
      const account = data.account;
      if (!account || account.email !== email.trim().toLowerCase()) {
        return 'לא מצאנו חשבון עם המייל הזה. אפשר להירשם בלשונית "הרשמה".';
      }
      if (account.passwordHash !== hashPassword(password, email)) return 'הסיסמה לא נכונה. נסו שוב.';
      setData((d) => ({ ...d, signedIn: true }));
      return null;
    },
    continueAsGuest: () => setData((d) => ({ ...d, signedIn: true })),
    signOut: () => setData((d) => ({ ...d, signedIn: false })),
    lessonCompleted: (lessonId, seconds) => setData((d) => recordLessonComplete(d, lessonId, seconds)),
    sessionCompleted: (kind, seconds) => setData((d) => recordSessionComplete(d, kind, seconds)),
    earnXp: (amount, perfectLesson) => setData((d) => addXp(d, amount, perfectLesson)),
    stageAwarded: (key, value) =>
      setData((d) => ((d.stageXp[key] ?? 0) >= value ? d : { ...d, stageXp: { ...d.stageXp, [key]: value } })),
    challengeFinished: (score) => setData((d) => recordChallenge(d, score)),
    gameFinished: (game, score, lowerIsBetter, xp, seconds) =>
      setData((d) => recordGame(d, game, score, lowerIsBetter, xp, seconds)),
    resetProgress: () => {
      clearSaved();
      clearActiveLesson();
      setData(newLearner);
    },
  };

  return <LearnerContext.Provider value={value}>{children}</LearnerContext.Provider>;
}

// כך מסך מקבל את המידע: const { name, currentUnitId } = useLearner();
export function useLearner(): Learner {
  const learner = useContext(LearnerContext);
  if (!learner) throw new Error('useLearner חייב להיות בתוך LearnerProvider');
  return learner;
}
