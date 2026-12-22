import type { Exercise, LessonContent } from './types';

// מעבדת הגייה: הצלילים באנגלית שהכי קשים לדוברי עברית.
// כל קבוצה = זוגות מילים שנבדלות בצליל אחד בלבד (ship / sheep).
// השיעור: הסבר ← שומעים ומבחינים ← אומרים בעצמנו.
type SoundGroup = {
  id: string;
  emoji: string;
  title: string;
  subtitle: string;
  how: [string, string][]; // איך מפיקים כל צליל: [הסבר בעברית, מילה לדוגמה]
  tip: string; // הטעות הנפוצה של דוברי עברית
  pairs: [string, string][]; // [צליל 1, צליל 2]
};

const GROUPS: SoundGroup[] = [
  {
    id: 'th-s',
    emoji: '👅',
    title: 'th או s?',
    subtitle: 'think · sink',
    how: [
      ['בצליל th שמים את קצה הלשון בין השיניים ונושפים אוויר בעדינות. הלשון קצת בחוץ!', 'think'],
      ['בצליל s הלשון נשארת בפנים, מאחורי השיניים, כמו ס׳ בעברית.', 'sink'],
    ],
    tip: 'בעברית אין th, אז הרבה אומרים "סינק" במקום think. אבל sink זה כיור…',
    pairs: [['think', 'sink'], ['thing', 'sing'], ['thank', 'sank'], ['path', 'pass'], ['mouth', 'mouse'], ['thick', 'sick']],
  },
  {
    id: 'th-d',
    emoji: '🗣️',
    title: 'th או d?',
    subtitle: 'they · day',
    how: [
      ['גם כאן הלשון בין השיניים, אבל הפעם הגרון "מזמזם". שימו יד על הגרון ותרגישו רטט.', 'they'],
      ['בצליל d הלשון נוגעת מאחורי השיניים העליונות, כמו ד׳ בעברית.', 'day'],
    ],
    tip: 'דוברי עברית אומרים לפעמים "דיי" במקום they. ו-day זה בכלל "יום".',
    pairs: [['they', 'day'], ['then', 'den'], ['those', 'doze'], ['breathe', 'breed'], ['there', 'dare'], ['though', 'dough']],
  },
  {
    id: 'v-w',
    emoji: '💨',
    title: 'v או w?',
    subtitle: 'vest · west',
    how: [
      ['בצליל v השיניים העליונות נוגעות בשפה התחתונה, כמו ו׳ בעברית.', 'vest'],
      ['בצליל w השפתיים עגולות כמו בנשיקה, והשיניים לא נוגעות בשפה.', 'west'],
    ],
    tip: 'בעברית אין צליל w נפרד, אז west יוצא לפעמים "וסט". עגלו את השפתיים!',
    pairs: [['vest', 'west'], ['vine', 'wine'], ['very', 'wary'], ['vet', 'wet'], ['vow', 'wow'], ['verse', 'worse']],
  },
  {
    id: 'i-ee',
    emoji: '🐑',
    title: 'ship או sheep?',
    subtitle: 'צליל "אי" קצר · צליל "אי" ארוך',
    how: [
      ['הצליל הארוך נשמע כמו "אייייי" ארוך, עם חיוך רחב.', 'sheep'],
      ['הצליל הקצר קצר ורפוי, קרוב ל-אֶ, בלי חיוך.', 'ship'],
      ['שימו לב: הצליל הארוך נכתב לפעמים ee ולפעמים ea. הכתיב שונה, אבל הצליל זהה!', 'sheep · leave · beat'],
      ['והצליל הקצר נכתב בדרך כלל עם i אחת.', 'ship · live · bit'],
    ],
    tip: 'בעברית יש רק צליל "אי" אחד, אז ship ו-sheep נשמעים לנו אותו דבר. ההבדל הוא באורך ובחיוך!',
    pairs: [['ship', 'sheep'], ['live', 'leave'], ['bit', 'beat'], ['sit', 'seat'], ['fill', 'feel'], ['hit', 'heat']],
  },
  {
    id: 'a-e',
    emoji: '😮',
    title: 'bad או bed?',
    subtitle: 'צליל פתוח · צליל "אֶ" רגיל',
    how: [
      ['בצליל הפתוח פותחים את הפה רחב ומורידים את הלסת, כמעט כמו "אֶה". הוא נכתב בדרך כלל עם a.', 'bad'],
      ['בצליל הרגיל זו אֶ רגילה כמו בעברית, והפה כמעט סגור. הוא נכתב בדרך כלל עם e.', 'bed'],
      ['שימו לב: יש מילים שבהן הצליל הרגיל נכתב אחרת, כמו ai או ea. הצליל זהה ל-bed!', 'said · head'],
    ],
    tip: 'דוברי עברית אומרים "בד" לשניהם. בריטים שומעים את ההבדל מיד!',
    pairs: [['bad', 'bed'], ['man', 'men'], ['pan', 'pen'], ['sad', 'said'], ['had', 'head'], ['bag', 'beg']],
  },
  {
    id: 'u-oo',
    emoji: '🏊',
    title: 'full או fool?',
    subtitle: 'צליל "או" קצר · צליל "או" ארוך',
    how: [
      ['הצליל הארוך הוא "אוּוּוּ" ארוך, עם שפתיים עגולות.', 'fool'],
      ['הצליל הקצר קצר ורפוי, והשפתיים כמעט לא זזות.', 'full'],
      ['שימו לב: הכתיב לא תמיד עוזר! הצליל הארוך יכול להיכתב oo או u, וגם המילים עם oo יכולות להיות קצרות.', 'food · Luke · foot · look'],
    ],
    tip: 'המילים pull (למשוך) ו-pool (בריכה) נשמעות לנו אותו דבר, אבל לא לבריטים.',
    pairs: [['full', 'fool'], ['pull', 'pool'], ['look', 'Luke'], ['foot', 'food']],
  },
];

// סדר קבוע אבל "מעורבב" (כדי שהתשובה לא תהיה תמיד הראשונה)
const flip = (i: number) => i % 2 === 1;

function buildLesson(g: SoundGroup): LessonContent {
  const id = `pron-${g.id}`;
  const steps: Exercise[] = [];

  // 1. הסבר: איך אומרים, והטעות הנפוצה
  steps.push({
    type: 'learn',
    id: `${id}-l1`,
    title: g.title,
    emoji: g.emoji,
    text: 'בכל זוג מילים יש הבדל של צליל אחד בלבד. ככה מפיקים כל צליל:',
    points: g.how.map(([text, example]) => ({ text, example })),
  });

  // 2. שומעים ומבחינים: מושמעת מילה אחת מהזוג, ובוחרים איזו
  g.pairs.forEach(([a, b], i) => {
    const target = flip(i) ? b : a;
    steps.push({
      type: 'listen',
      id: `${id}-e${i + 1}`,
      prompt: 'איזו מילה שמעתם?',
      audio: target,
      options: [a, b],
      correctIndex: target === a ? 0 : 1,
    });
    // אחרי שלושה תרגילים: הטעות הנפוצה
    if (i === 2) {
      steps.push({ type: 'learn', id: `${id}-l2`, title: 'הטעות הנפוצה', emoji: '⚠️', text: g.tip, example: `${a} · ${b}` });
    }
  });

  // 3. אומרים בעצמנו: זוג אחד, שתי המילים
  const [a, b] = g.pairs[0];
  steps.push({ type: 'speak', id: `${id}-s1`, prompt: 'הקריאו בקול, לאט וברור', sentence: a, translation: 'הצליל הראשון' });
  steps.push({ type: 'speak', id: `${id}-s2`, prompt: 'ועכשיו את המילה השנייה', sentence: b, translation: 'הצליל השני' });

  return { id, title: g.title, subtitle: g.subtitle, exercises: steps };
}

export const pronunciationLessons: LessonContent[] = GROUPS.map(buildLesson);
export const pronunciationGroups = GROUPS.map((g) => ({ id: `pron-${g.id}`, emoji: g.emoji, title: g.title, subtitle: g.subtitle }));
