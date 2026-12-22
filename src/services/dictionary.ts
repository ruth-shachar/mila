import { units } from '../content';
import { bankTopics } from '../content/bank';
import { allGrammar } from '../content/grammar';
import { glossary } from '../content/glossary';

// מילון קטן לתרגום בלחיצה: מילה באנגלית ← תרגום לעברית (ותמונה, אם יש).
// נבנה מבנק המילים, מהמילים של השיעורים, ומרשימה של מילים נפוצות (מילות יחס, כינויים, פעלים בסיסיים).
export type DictEntry = { en: string; he: string; emoji?: string };

// מילים נפוצות שלא נמצאות בבנק
const CORE: [string, string][] = [
  ['i', 'אני'], ['you', 'את/ה, אתם'], ['he', 'הוא'], ['she', 'היא'], ['it', 'זה, זאת'], ['we', 'אנחנו'],
  ['they', 'הם, הן'], ['me', 'אותי, לי'], ['him', 'אותו, לו'], ['us', 'אותנו, לנו'], ['them', 'אותם, להם'],
  ['my', 'שלי'], ['your', 'שלך'], ['his', 'שלו'], ['her', 'שלה, אותה'], ['our', 'שלנו'], ['their', 'שלהם'],
  ['is', 'הוא/היא (להיות)'], ['am', 'אני (להיות)'], ['are', 'הם, אתם (להיות)'], ['was', 'היה, הייתה'],
  ['were', 'היו'], ['be', 'להיות'], ['been', 'היה (Present Perfect)'], ['have', 'יש ל-, להחזיק'],
  ['has', 'יש לו/לה'], ['had', 'היה ל-'], ['do', 'לעשות'], ['does', 'עושה (he/she)'], ['did', 'עשה, עשתה'],
  ["don't", 'לא (שלילה)'], ["doesn't", 'לא (שלילה, he/she)'], ["didn't", 'לא (שלילה בעבר)'],
  ['can', 'יכול/ה, יודע/ת'], ["can't", 'לא יכול/ה'], ['will', 'עתיד: ...ה/ת'], ["won't", 'לא (בעתיד)'],
  ['would', 'היה (תנאי)'], ['should', 'כדאי'], ['must', 'חייב'], ['could', 'יכול היה, אפשר'],
  ['a', 'אחד, איזשהו'], ['an', 'אחד, איזשהו'], ['the', 'ה׳ הידיעה'], ['this', 'זה, זאת'], ['that', 'ההוא, ש-'],
  ['these', 'אלה'], ['those', 'ההם'], ['and', 'ו-'], ['but', 'אבל'], ['or', 'או'], ['so', 'אז, כל כך'],
  ['if', 'אם'], ['when', 'כש-, מתי'], ['what', 'מה'], ['where', 'איפה'], ['who', 'מי'], ['why', 'למה'],
  ['how', 'איך'], ['in', 'ב-, בתוך'], ['on', 'על'], ['at', 'ב-'], ['to', 'ל-, אל'], ['from', 'מ-'],
  ['with', 'עם'], ['of', 'של'], ['about', 'על (נושא)'], ['very', 'מאוד'], ['too', 'גם, מדי'], ['not', 'לא'],
  ['here', 'כאן'], ['there', 'שם'], ['now', 'עכשיו'], ['all', 'כל, כולם'], ['some', 'קצת, כמה'],
  ['many', 'הרבה (שאפשר לספור)'], ['much', 'הרבה'], ['more', 'יותר'], ['like', 'לאהוב, כמו'],
  ['love', 'לאהוב מאוד'], ['know', 'לדעת, להכיר'], ['think', 'לחשוב'], ['get', 'לקבל'], ['say', 'להגיד'],
  ['said', 'אמר'], ['tell', 'לספר'], ['look', 'להסתכל'], ['give', 'לתת'], ['take', 'לקחת'], ['need', 'לצטרך'],
  ['work', 'לעבוד, עבודה'], ['live', 'לגור'], ['make', 'להכין, לעשות'], ['come', 'לבוא'], ['try', 'לנסות'],
  ['day', 'יום'], ['time', 'זמן, פעם'], ['people', 'אנשים'], ['thing', 'דבר'], ['home', 'בית'],
  ['everyone', 'כולם'], ['everything', 'הכול'], ['again', 'שוב'], ['always', 'תמיד'], ['really', 'באמת'],
  ['also', 'גם'], ['only', 'רק'], ['just', 'רק, הרגע'], ['every', 'כל'], ['little', 'קטן, קצת'],
  ['great', 'מעולה'], ['nice', 'נחמד'], ['meet', 'לפגוש, להכיר'], ['dear', 'יקר/ה'], ['please', 'בבקשה'],
  ['ok', 'אוקיי'], ['oh', 'אה, אוי'], ['hi', 'היי'], ['really', 'באמת'], ['first', 'ראשון'], ['new', 'חדש'],
  ['noa', 'נועה (שם)'], ['sam', 'סאם (שם)'], ['leo', 'ליאו (שם של החתול)'], ['ruth', 'רות (שם)'], ['itai', 'איתי (שם)'], ['kate', 'קייט (שם)'],
  ['meow', 'מיאו'], ['grandma', 'סבתא'], ['football', 'כדורגל'], ['chocolate', 'שוקולד'], ['thank', 'להודות (thank you = תודה)'],
  ['london', 'לונדון'], ['israel', 'ישראל'], ['t-shirt', 'חולצת טי'], ['café', 'בית קפה'], ['start', 'להתחיל'], ['worry', 'לדאוג'],
  ['after', 'אחרי'], ['before', 'לפני'], ['pizza', 'פיצה'], ['chips', 'צ׳יפס'], ['name', 'שם'], ['cool', 'מגניב'], ['photo', 'תמונה'],
  ['food', 'אוכל'], ['evening', 'ערב'], ['book', 'ספר'], ['anything', 'משהו, כלום'], ['wake', 'להתעורר'], ['up', 'למעלה'],
  ['lot', 'הרבה (a lot)'], ['next', 'הבא'], ['summer', 'קיץ'], ['excuse', 'סליחה (excuse me)'], ['hard', 'קשה'], ['cup', 'כוס'],
  ['large', 'גדול'], ['lovely', 'נהדר, מקסים'], ['tail', 'זנב'], ['neighbor', 'שכן'], ['talk', 'לדבר'], ['glasses', 'משקפיים'],
  ['key', 'מפתח'], ['keys', 'מפתחות'], ['sixteen', 'שש-עשרה'], ['feet', 'רגליים (כפות)'], ['laugh', 'לצחוק'], ['drop', 'להפיל'],
  ["i'm", 'אני (I am)'], ["i've", 'אני... (I have)'], ["i'll", 'אני... (I will)'], ["it's", 'זה (it is)'], ["that's", 'זה (that is)'],
  ["you're", 'את/ה (you are)'], ["we're", 'אנחנו (we are)'], ["let's", 'בואו נ...'], ["here's", 'הנה'], ["what's", 'מה (what is)'],
  ['hmm', 'הממ'], ['ha', 'חה'], ['yes', 'כן'], ['no', 'לא'], ['well', 'טוב, ובכן'], ['done', 'עשוי, גמור'], ['sorry', 'סליחה, מצטער/ת'],
  ['outside', 'בחוץ'], ['together', 'ביחד'], ['school', 'בית ספר'], ['week', 'שבוע'], ['understand', 'להבין'], ['fast', 'מהר'],
  ['easier', 'קל יותר'], ['made', 'הכין, עשה'], ['friends', 'חברים'], ['students', 'תלמידים'], ['ate', 'אכל'], ['played', 'שיחק'],
  ['went', 'הלך'], ['met', 'פגש'], ['peas', 'אפונה'], ['british', 'בריטי'], ['course', 'כמובן (of course)'], ['right', 'ימינה, נכון'],
  ['away', 'מיד (right away), הרחק'], ['piece', 'חתיכה, פרוסה'], ['customer', 'לקוח'], ['sir', 'אדוני'], ['else', 'עוד, אחר'],
  ['practise', 'לתרגל'], ['patient', 'סבלני'], ['day', 'יום'], ['afternoon', 'אחר הצהריים'], ['difficult', 'קשה'],
  ['one', 'אחד'], ['two', 'שניים'], ['three', 'שלוש'], ['year', 'שנה'], ['years', 'שנים'], ['old', 'זקן, ישן; בן (גיל)'],
];

const dictionary = new Map<string, DictEntry>();

function add(en: string, he: string, emoji?: string) {
  const key = en.toLowerCase();
  if (!dictionary.has(key)) dictionary.set(key, { en, he, emoji });
}

// בנק המילים קודם (יש בו גם תמונות), אחר כך המילים של השיעורים, ובסוף המילים הנפוצות
for (const topic of bankTopics) for (const [en, he, emoji] of topic.words) add(en, he, emoji);
for (const lesson of [...units.flatMap((u) => u.lessons), ...allGrammar]) {
  for (const e of lesson.exercises) {
    if (e.type === 'match' || e.type === 'words') {
      for (const p of e.type === 'match' ? e.pairs : e.words) add(p.en, p.he);
    }
  }
}
for (const [en, he] of CORE) add(en, he);
for (const [en, he] of glossary) add(en, he);

// מנקה מילה מסימני פיסוק: "Sam's," → "sam's"
export function cleanWord(word: string): string {
  return word.toLowerCase().replace(/[’]/g, "'").replace(/^[^a-zà-ÿ']+|[^a-zà-ÿ']+$/g, '');
}

// מחפש מילה במילון, גם בצורות שונות: cats → cat, played → play, Sam's → sam
export function lookup(word: string): DictEntry | undefined {
  const w = cleanWord(word);
  if (!w) return undefined;
  const candidates = [
    w,
    w.replace(/'s$/, ''),
    w.replace(/ies$/, 'y'),
    w.replace(/es$/, ''),
    w.replace(/s$/, ''),
    w.replace(/ed$/, ''),
    w.replace(/d$/, ''),
    w.replace(/ing$/, ''),
    w.replace(/ing$/, 'e'),
  ];
  for (const c of candidates) {
    const entry = dictionary.get(c);
    if (entry) return entry;
  }
  return undefined;
}
