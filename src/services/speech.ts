import * as Speech from 'expo-speech';

// הקראה באנגלית בקול המובנה של הדפדפן או הטלפון (חינם, בלי אינטרנט נוסף).
// כל הקוד שמשמיע קול עובר דרך הקובץ הזה, כך שאם נחליף בעתיד לקול אחר, נשנה רק כאן.

// מהירות רגילה ומהירות איטית (1 = רגיל)
const NORMAL_RATE = 0.9;
const SLOW_RATE = 0.3;

// משמיע טקסט באנגלית. slow = השמעה איטית, ללמידה.
export function speakEnglish(text: string, slow = false) {
  // עוצרים קודם הקראה קודמת, כדי שלחיצות מהירות לא "יעמדו בתור"
  Speech.stop();
  Speech.speak(text, {
    language: 'en-US',
    rate: slow ? SLOW_RATE : NORMAL_RATE,
  });
}

// עוצר הקראה, למשל כשיוצאים מתרגיל באמצע
export function stopSpeaking() {
  Speech.stop();
}
