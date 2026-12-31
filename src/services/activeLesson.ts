// השיעור הפעיל: איפה עצרו באמצע שיעור, כדי שרענון הדף או יציאה וחזרה ימשיכו מאותו שלב.
// נשמר בנפרד מנתוני הלומד/ת (ב-localStorage של הדפדפן), ונמחק כשמסיימים את השיעור.

const KEY = 'mila:active-lesson:v1';
// שיעור שנעצר לפני יותר מ-14 יום מתחיל מההתחלה
const MAX_AGE_MS = 14 * 24 * 60 * 60 * 1000;

// תשובה בשלב: נכון, לא נכון, או דילוג (תרגיל דיבור)
export type StageAnswer = 'right' | 'wrong' | 'skip';

export type ActiveLesson = {
  lessonId: string;
  stageIndex: number; // השלב הבא שצריך לעשות
  answers: Record<number, StageAnswer>; // מה ענו בכל שלב (לפי מספר השלב)
  startedAt: number; // מתי התחיל השיעור
  savedAt: number; // מתי נשמר לאחרונה
  correctCount: number;
  combo: number;
  earned: number; // נקודות שנצברו בשיעור הזה עד עכשיו
  comboEarned?: number; // מתוכן: בונוס רצף (בשביל הפירוק במסך הסיום)
  repeatIds: string[]; // תרגילים שטעו בהם ויחזרו בסוף השיעור
  seed?: number; // מבחן: איזה ערבוב של שאלות (כדי שרענון יראה בדיוק את אותן שאלות)
};

function storage(): Storage | undefined {
  try {
    return typeof localStorage === 'undefined' ? undefined : localStorage;
  } catch {
    return undefined;
  }
}

export function loadActiveLesson(lessonId: string): ActiveLesson | undefined {
  try {
    const raw = storage()?.getItem(KEY);
    if (!raw) return undefined;
    const saved = JSON.parse(raw) as ActiveLesson;
    if (saved.lessonId !== lessonId || typeof saved.stageIndex !== 'number') return undefined;
    if (Date.now() - saved.savedAt > MAX_AGE_MS) return undefined;
    return saved;
  } catch {
    return undefined;
  }
}

export function saveActiveLesson(state: Omit<ActiveLesson, 'savedAt'>) {
  try {
    storage()?.setItem(KEY, JSON.stringify({ ...state, savedAt: Date.now() }));
  } catch {
    // אין מקום / מצב פרטי: פשוט לא שומרים
  }
}

export function clearActiveLesson(lessonId?: string) {
  try {
    const s = storage();
    if (!s) return;
    if (lessonId) {
      const raw = s.getItem(KEY);
      if (raw && (JSON.parse(raw) as ActiveLesson).lessonId !== lessonId) return;
    }
    s.removeItem(KEY);
  } catch {
    // לא נורא
  }
}
