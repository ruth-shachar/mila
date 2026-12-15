// זיהוי דיבור באנגלית: מקשיבים למיקרופון ומקבלים את הטקסט שנאמר.
// משתמשים בכלי החינמי שמובנה בדפדפן (Web Speech API). הוא עובד בכרום ובאדג',
// וצריך חיבור לאינטרנט. בטלפון (בלי דפדפן) הוא לא קיים, ואז isRecognitionSupported מחזיר false.

// הצורה המינימלית של הכלי, רק מה שאנחנו צריכים
type ResultEvent = { results: ArrayLike<ArrayLike<{ transcript: string }>> };
type Recognizer = {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  onresult: ((event: ResultEvent) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  abort: () => void;
};
type RecognizerClass = new () => Recognizer;

// כרום קורא לכלי webkitSpeechRecognition, דפדפנים אחרים SpeechRecognition
function getRecognizerClass(): RecognizerClass | undefined {
  const g = globalThis as unknown as {
    SpeechRecognition?: RecognizerClass;
    webkitSpeechRecognition?: RecognizerClass;
  };
  return g.SpeechRecognition ?? g.webkitSpeechRecognition;
}

export function isRecognitionSupported(): boolean {
  return !!getRecognizerClass();
}

type Handlers = {
  onResult: (alternatives: string[]) => void; // כמה ניחושים של מה שנאמר, הטוב ביותר ראשון
  onError: (code: string) => void; // למשל not-allowed (אין הרשאה), no-speech (לא שמענו כלום)
  onEnd: () => void; // ההקשבה הסתיימה (תמיד נקרא בסוף)
};

// מתחיל להקשיב למשפט אחד. מחזיר פונקציה שעוצרת את ההקשבה.
export function listenEnglish({ onResult, onError, onEnd }: Handlers): () => void {
  const Recognizer = getRecognizerClass();
  if (!Recognizer) {
    onError('not-supported');
    onEnd();
    return () => {};
  }
  const recognizer = new Recognizer();
  recognizer.lang = 'en-US';
  recognizer.interimResults = false; // רק תוצאה סופית
  recognizer.maxAlternatives = 5; // כמה ניחושים, כדי לתת סיכוי הוגן למבטא
  recognizer.continuous = false; // משפט אחד ואז עוצר לבד
  recognizer.onresult = (event) => {
    const first = event.results[0];
    const alternatives: string[] = [];
    for (let i = 0; i < first.length; i++) alternatives.push(first[i].transcript);
    onResult(alternatives);
  };
  recognizer.onerror = (event) => onError(event.error);
  recognizer.onend = onEnd;
  recognizer.start();
  return () => recognizer.abort();
}
