import * as Speech from 'expo-speech';
import { cast, getCastMember } from '../content/cast';

// הקראה באנגלית בקול המובנה של הדפדפן או הטלפון (חינם, בלי אינטרנט נוסף).
// כל הקוד שמשמיע קול עובר דרך הקובץ הזה, כך שאם נחליף בעתיד לקול אחר, נשנה רק כאן.

// מהירות רגילה ומהירות איטית (1 = רגיל)
const NORMAL_RATE = 0.9;
const SLOW_RATE = 0.3;

let queueToken = 0; // משתנה בכל הקראה חדשה, כדי שרצף ישן של שורות ייעצר

// ---------- קול משלה לכל דמות ----------
// לכל מחשב וטלפון יש רשימת קולות אחרת. מזהים לפי השם אם הקול של אישה או של גבר,
// ונותנים לכל דמות קול אחר (אם יש מספיק קולות), עם המבטא שמתאים לה.
type Voice = { id: string; name: string; lang: string; gender: 'f' | 'm' | null; good: boolean };

const FEMALE =
  /female|aria|jenny|zira|hazel|susan|sonia|libby|maisie|michelle|\bana\b|emma|\bava\b|samantha|karen|moira|tessa|fiona|victoria|allison|neerja|clara|natasha|serena|martha|heera|catherine|\bsara\b|nancy|jane|amber|ashley|cora|elizabeth|monica|\bmia\b|bella|hollie|olivia|abbi|ellie|ruby|kate/i;
const MALE =
  /\bmale|\bguy\b|david|mark|george|ryan|thomas|christopher|eric|roger|steffan|brian|andrew|daniel|\balex\b|fred|oliver|arthur|prabhat|ravi|william|liam|rishi|ethan|jason|tony|noah|alfie|elliot|ollie|ralph|aaron|evan|jacob|james|richard/i;

let voices: Voice[] = [];
const assigned = new Map<string, string>(); // דמות → מזהה הקול שלה
const shared = new Set<string>(); // קולות שיותר מדמות אחת קיבלה (צריך הבדל גדול בגובה)

function genderOf(name: string): 'f' | 'm' | null {
  if (FEMALE.test(name)) return 'f'; // קודם בודקים אישה, כי female מכיל את המילה male
  if (MALE.test(name)) return 'm';
  return null;
}

// מחלקים קולות לכל הדמויות, לפי הסדר ברשימת הדמויות (כך זה תמיד יוצא אותו דבר)
function assignVoices() {
  const used = new Set<string>();
  for (const [speaker, member] of Object.entries(cast)) {
    if (!member.voice) continue;
    const accent = member.accent ?? 'US';
    const score = (v: Voice) =>
      (v.lang.toUpperCase().includes(accent) ? 4 : 0) + (v.good ? 2 : 0) + (used.has(v.id) ? -10 : 0);
    const candidates = voices.filter((v) => v.gender === member.voice).sort((a, b) => score(b) - score(a));
    if (candidates[0]) {
      if (used.has(candidates[0].id)) shared.add(candidates[0].id);
      assigned.set(speaker, candidates[0].id);
      used.add(candidates[0].id);
    }
  }
}

// טוענים את רשימת הקולות פעם אחת, כשהאפליקציה עולה
Speech.getAvailableVoicesAsync()
  .then((list) => {
    voices = list
      .filter((v) => v.language.toLowerCase().startsWith('en'))
      .map((v) => ({
        id: v.identifier,
        name: v.name,
        lang: v.language.replace('_', '-'),
        gender: genderOf(v.name),
        // קולות "טבעיים" ואונליין נשמעים הרבה יותר אנושיים
        good: /natural|online|enhanced|premium|google/i.test(v.name) || v.quality === Speech.VoiceQuality.Enhanced,
      }));
    assignVoices();
  })
  .catch(() => {
    // אין רשימת קולות? ממשיכים עם הקול הרגיל וגובה קול שונה לכל דמות
  });

// משמיע טקסט באנגלית. slow = השמעה איטית, ללמידה.
export function speakEnglish(text: string, slow = false) {
  queueToken++; // עוצר גם רצף של שורות שמושמע עכשיו
  // עוצרים קודם הקראה קודמת, כדי שלחיצות מהירות לא "יעמדו בתור"
  Speech.stop();
  Speech.speak(text, {
    language: 'en-US',
    rate: slow ? SLOW_RATE : NORMAL_RATE,
  });
}

// משמיע שורה של דמות: עם קול משלה (אם יש), ו-onDone נקרא כשההקראה נגמרת
export function speakLine(text: string, options: { speaker: string; slow: boolean; onDone: () => void }) {
  queueToken++; // שורה חדשה עוצרת רצף שורות שמושמע עכשיו
  say(text, options);
}

function say(text: string, options: { speaker: string; slow: boolean; onDone: () => void }) {
  const member = getCastMember(options.speaker);
  const voice = assigned.get(options.speaker);
  // עם קול משלה מספיק שינוי קטן בגובה. אם הקול משותף לכמה דמויות, או לליאו החתול ואיתי הקטן,
  // שומרים על ההבדל המלא בגובה, כדי שעדיין יישמעו שונה.
  const pitch = voice && !shared.has(voice) && member.pitch < 1.4 ? 1 + (member.pitch - 1) * 0.3 : member.pitch;
  Speech.stop();
  Speech.speak(text, {
    language: 'en-US',
    voice,
    rate: options.slow ? SLOW_RATE : NORMAL_RATE,
    pitch,
    onDone: options.onDone,
  });
}

// משמיע כמה שורות של דמויות שונות ברצף, כל אחת בקול שלה
export function speakLines(lines: { speaker: string; text: string }[]) {
  const token = ++queueToken;
  const next = (i: number) => {
    if (token !== queueToken || i >= lines.length) return;
    say(lines[i].text, { speaker: lines[i].speaker, slow: false, onDone: () => next(i + 1) });
  };
  next(0);
}

// עוצר הקראה, למשל כשיוצאים מתרגיל באמצע
export function stopSpeaking() {
  queueToken++;
  Speech.stop();
}
