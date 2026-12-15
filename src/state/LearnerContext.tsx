import { createContext, ReactNode, useContext, useState } from 'react';
import { sampleUser } from '../data/sampleUser';

// "זיכרון" משותף לכל המסכים: איפה הלומד/ת נמצא/ת בתוכנית.
// כל מסך יכול לקרוא אותו ולשנות אותו (למשל מבחן המיון קובע את היחידה).
// כרגע הוא נשמר רק כל עוד האפליקציה פתוחה. בשלב 3 נשמור אותו לכל משתמש.
type Learner = {
  currentUnitId: string;
  completedLessonIds: string[];
  setCurrentUnitId: (id: string) => void;
};

const LearnerContext = createContext<Learner | null>(null);

// עוטף את כל האפליקציה (ב-App.tsx), כדי שכל המסכים יגיעו לאותו מידע
export function LearnerProvider({ children }: { children: ReactNode }) {
  const [currentUnitId, setCurrentUnitId] = useState(sampleUser.currentUnitId);
  const [completedLessonIds] = useState(sampleUser.completedLessonIds);

  return (
    <LearnerContext.Provider value={{ currentUnitId, completedLessonIds, setCurrentUnitId }}>
      {children}
    </LearnerContext.Provider>
  );
}

// כך מסך מקבל את המידע: const { currentUnitId } = useLearner();
export function useLearner(): Learner {
  const learner = useContext(LearnerContext);
  if (!learner) throw new Error('useLearner חייב להיות בתוך LearnerProvider');
  return learner;
}
