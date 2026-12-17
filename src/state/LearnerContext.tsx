import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import {
  addXp,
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

// "זיכרון" משותף לכל המסכים: מי הלומד/ת ואיפה הוא/היא בתוכנית.
// הנתונים נטענים מהמכשיר כשהאפליקציה עולה, ונשמרים בכל שינוי.
type Learner = LearnerData & {
  setCurrentUnitId: (id: string) => void;
  finishOnboarding: (name: string, unitId: string) => void;
  // fromReview = התרגיל נבדק בסבב חזרה (ולא בשיעור)
  exerciseChecked: (exerciseId: string, correct: boolean, fromReview: boolean) => void;
  lessonCompleted: (lessonId: string, seconds: number) => void;
  sessionCompleted: (kind: SessionKind, seconds: number) => void;
  // נקודות. perfectLesson = השיעור הושלם בלי טעויות (נספר להישגים)
  earnXp: (amount: number, perfectLesson?: boolean) => void;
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
      if (saved) setData(fixCurrentUnit(seedReview({ ...newLearner, ...saved })));
      setLoaded(true);
    });
  }, []);

  // שמירה בכל פעם שהנתונים משתנים (רק אחרי שהטעינה הסתיימה, כדי לא לדרוס)
  useEffect(() => {
    if (loaded) save(data);
  }, [data, loaded]);

  // עד שהנתונים נטענים לא מציגים כלום (זה לוקח רגע קצר)
  if (!loaded) return null;

  const value: Learner = {
    ...data,
    setCurrentUnitId: (id) => setData((d) => ({ ...d, currentUnitId: id })),
    finishOnboarding: (name, unitId) =>
      setData((d) => ({ ...d, name: name.trim(), currentUnitId: unitId, onboarded: true })),
    exerciseChecked: (exerciseId, correct, fromReview) =>
      setData((d) => recordReviewAnswer(recordExercise(d), exerciseId, correct, fromReview)),
    lessonCompleted: (lessonId, seconds) => setData((d) => recordLessonComplete(d, lessonId, seconds)),
    sessionCompleted: (kind, seconds) => setData((d) => recordSessionComplete(d, kind, seconds)),
    earnXp: (amount, perfectLesson) => setData((d) => addXp(d, amount, perfectLesson)),
    resetProgress: () => {
      clearSaved();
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
