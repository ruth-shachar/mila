import AsyncStorage from '@react-native-async-storage/async-storage';

// שמירה במכשיר (בטלפון או בדפדפן). הנתונים נשארים גם אחרי סגירה או ריענון.
// כל השמירה עוברת דרך הקובץ הזה, כך שבשלב 3ב נוכל להוסיף כאן סנכרון לענן.

// v1 = גרסת מבנה הנתונים. אם נשנה את המבנה בעתיד, נעלה ל-v2 ולא נתבלבל עם נתונים ישנים.
const KEY = 'mila:learner:v1';

// טוען את הנתונים השמורים, או null אם אין (פעם ראשונה) או שהם פגומים
export async function loadSaved<T>(): Promise<T | null> {
  try {
    const text = await AsyncStorage.getItem(KEY);
    return text ? (JSON.parse(text) as T) : null;
  } catch {
    return null;
  }
}

// שומר את הנתונים (כטקסט JSON)
export async function save<T>(data: T): Promise<void> {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    // אם השמירה נכשלה, האפליקציה ממשיכה לעבוד. ננסה שוב בשמירה הבאה.
  }
}

// מוחק הכול (איפוס התקדמות)
export async function clearSaved(): Promise<void> {
  await AsyncStorage.removeItem(KEY);
}
