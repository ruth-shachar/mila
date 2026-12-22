// בדיקת תרגיל כתיבה: משווים את מה שהוקלד לתשובה הנכונה, מילה מול מילה,
// ומסמנים בדיוק מה לא נכון (אות גדולה, איות, סימן פיסוק, מילה חסרה או מיותרת).

export type MarkStatus = 'ok' | 'case' | 'punct' | 'spelling' | 'wrong' | 'extra' | 'order';
export type WordMark = { text: string; status: MarkStatus; expected?: string };
export type WriteResult = {
  correct: boolean;
  answer: string; // התשובה הנכונה הכי קרובה למה שנכתב
  marks: WordMark[]; // המילים שנכתבו, כל אחת עם הסימון שלה
  missing: string[]; // מילים שחסרות
  notes: WriteNote[]; // הסברים קצרים בעברית
};

// הסבר אחד: אייקון, משפט בעברית, ומילים באנגלית (מוצגות כתגיות נפרדות, כדי שלא יתבלבלו בתוך העברית)
export type WriteNote = { icon: string; text: string; words: string[] };

// מילים שפותחות שאלה באנגלית (בעברית אין להן מקבילה, אז קל לשכוח אותן)
const QUESTION_STARTERS = ['is', 'are', 'am', 'was', 'were', 'do', 'does', 'did', 'can', 'could', 'will', 'would', 'have', 'has', 'should'];

// גרשים "חכמים" ורווחים כפולים
const tidy = (s: string) => s.replace(/[’‘`]/g, "'").replace(/\s+/g, ' ').trim();

// קיצורים נפוצים: I'm = I am. כך שתי הצורות נחשבות נכונות.
const CONTRACTIONS: [RegExp, string][] = [
  [/\bcan't\b/gi, 'can not'],
  [/\bcannot\b/gi, 'can not'],
  [/\bwon't\b/gi, 'will not'],
  [/\b(\w+)n't\b/gi, '$1 not'],
  [/\b(I)'m\b/gi, '$1 am'],
  [/\b(\w+)'re\b/gi, '$1 are'],
  [/\b(\w+)'ve\b/gi, '$1 have'],
  [/\b(\w+)'ll\b/gi, '$1 will'],
  [/\b(it|that|he|she|what|there|where|who|here)'s\b/gi, '$1 is'],
];
export const expand = (s: string) => CONTRACTIONS.reduce((t, [re, to]) => t.replace(re, to), tidy(s));

// מילה = הליבה (בלי סימני פיסוק) + סימן הפיסוק שאחריה
const split = (token: string) => {
  const m = token.match(/^(.*?)([.,!?;:]*)$/) as RegExpMatchArray;
  return { core: m[1], punct: m[2] };
};
const tokens = (s: string) => (s ? s.split(' ') : []);

// מרחק עריכה (כמה אותיות צריך לשנות כדי להגיע ממילה למילה)
function distance(a: string, b: string): number {
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
  }
  return dp[a.length][b.length];
}

// הזוגות של מילים זהות (בלי להתחשב באותיות גדולות ובפיסוק), לפי הסדר
function align(user: string[], target: string[]): [number, number][] {
  const u = user.map((t) => split(t).core.toLowerCase());
  const t = target.map((x) => split(x).core.toLowerCase());
  const L = Array.from({ length: u.length + 1 }, () => Array(t.length + 1).fill(0));
  for (let i = u.length - 1; i >= 0; i--) {
    for (let j = t.length - 1; j >= 0; j--) {
      L[i][j] = u[i] === t[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    }
  }
  const pairs: [number, number][] = [];
  let i = 0;
  let j = 0;
  while (i < u.length && j < t.length) {
    if (u[i] === t[j]) {
      pairs.push([i, j]);
      i++;
      j++;
    } else if (L[i + 1][j] >= L[i][j + 1]) i++;
    else j++;
  }
  return pairs;
}

function compareOne(rawInput: string, answer: string): WriteResult {
  // גרש חסר (dont במקום don't): מתקנים כדי להשוות, אבל זו עדיין טעות
  const withApostrophe = tokens(tidy(answer)).filter((t) => t.includes("'"));
  const fixedApostrophes: string[] = [];
  const input = tokens(tidy(rawInput))
    .map((word) => {
      const fix = withApostrophe.find((t) => split(t).core.replace(/'/g, '').toLowerCase() === split(word).core.toLowerCase());
      if (!fix || word.includes("'")) return word;
      fixedApostrophes.push(split(fix).core);
      return split(fix).core + split(word).punct;
    })
    .join(' ');
  const user = tokens(expand(input));
  const target = tokens(expand(answer));
  const pairs = align(user, target);
  const marks: WordMark[] = [];
  const missing: string[] = [];

  // מילים שלא הותאמו, בין שני זוגות מתאימים: מנסים לזהות שגיאת איות
  const gap = (uFrom: number, uTo: number, tFrom: number, tTo: number) => {
    const us = user.slice(uFrom, uTo);
    const ts = target.slice(tFrom, tTo);
    us.forEach((word, k) => {
      const expected = ts[k];
      if (expected === undefined) return marks.push({ text: word, status: 'extra' });
      const a = split(word).core.toLowerCase();
      const b = split(expected).core.toLowerCase();
      const close = distance(a, b) <= Math.max(1, Math.floor(b.length / 3));
      marks.push({ text: word, status: close ? 'spelling' : 'wrong', expected: split(expected).core });
    });
    ts.slice(us.length).forEach((w) => missing.push(split(w).core));
  };

  let ui = 0;
  let ti = 0;
  for (const [a, b] of pairs) {
    gap(ui, a, ti, b);
    const u = split(user[a]);
    const t = split(target[b]);
    if (u.core !== t.core) marks.push({ text: user[a], status: 'case', expected: t.core });
    else if (u.punct !== t.punct) marks.push({ text: user[a], status: 'punct', expected: target[b] });
    else marks.push({ text: user[a], status: 'ok' });
    ui = a + 1;
    ti = b + 1;
  }
  gap(ui, user.length, ti, target.length);

  // מילה שגם חסרה וגם מיותרת = היא פשוט במקום הלא נכון
  marks.forEach((m) => {
    const core = split(m.text).core.toLowerCase();
    const at = missing.findIndex((w) => w.toLowerCase() === core);
    if (m.status === 'extra' && at >= 0) {
      m.status = 'order';
      missing.splice(at, 1);
    }
  });

  const correct = marks.every((m) => m.status === 'ok') && missing.length === 0 && fixedApostrophes.length === 0;
  const notes = notesFor(marks, missing);
  if (fixedApostrophes.length) notes.unshift({ icon: '✍️', text: 'חסר גרש:', words: fixedApostrophes });
  // סימן בסוף המשפט (אם עוד לא סומן כטעות פיסוק)
  const endWanted = split(target[target.length - 1] ?? '').punct;
  const endGiven = split(user[user.length - 1] ?? '').punct;
  if (endWanted !== endGiven && !marks.some((m) => m.status === 'punct')) {
    notes.push({ icon: '❗', text: 'המשפט צריך להיגמר בסימן:', words: [endWanted || '(בלי סימן)'] });
  }
  // שאלה: המילה הראשונה (Is, Do, Can...) חייבת לבוא בהתחלה
  const first = split(target[0] ?? '').core;
  const userFirst = split(user[0] ?? '').core;
  if (QUESTION_STARTERS.includes(first.toLowerCase()) && userFirst.toLowerCase() !== first.toLowerCase() && answer.trim().endsWith('?')) {
    notes.push({ icon: '❓', text: 'בשאלה באנגלית, המילה הזאת באה בתחילת המשפט:', words: [first] });
  }
  return { correct, answer, marks, missing, notes };
}

// הסברים בעברית לפי סוגי הטעויות
function notesFor(marks: WordMark[], missing: string[]): WriteNote[] {
  const notes: WriteNote[] = [];
  const of = (s: MarkStatus) => marks.filter((m) => m.status === s);
  const add = (icon: string, text: string, words: string[]) => {
    if (words.length) notes.push({ icon, text, words });
  };
  const caseMarks = of('case');
  const startsUpper = (w?: string) => !!w && w[0] !== w[0].toLowerCase();
  add('🔠', 'צריך אות גדולה:', caseMarks.filter((m) => startsUpper(m.expected)).map((m) => m.expected as string));
  add('🔡', 'צריך אות קטנה:', caseMarks.filter((m) => !startsUpper(m.expected)).map((m) => m.expected as string));
  add('❗', 'סימן הפיסוק לא נכון. צריך להיות:', of('punct').map((m) => m.expected as string));
  add('✏️', 'טעות כתיב:', of('spelling').map((m) => `${split(m.text).core} → ${m.expected}`));
  add('🔄', 'מילה אחרת:', of('wrong').map((m) => `${split(m.text).core} → ${m.expected}`));
  add('🔀', 'המילה נמצאת במקום הלא נכון:', of('order').map((m) => split(m.text).core));
  add('➕', missing.length > 1 ? 'חסרות המילים:' : 'חסרה המילה:', missing);
  add('➖', 'מילה מיותרת:', of('extra').map((m) => split(m.text).core));
  return notes;
}

// בודקים מול כל התשובות האפשריות, ובוחרים את הקרובה ביותר
export function checkWriting(input: string, answers: string[]): WriteResult {
  const results = answers.map((a) => compareOne(input, a));
  const score = (r: WriteResult) => r.marks.filter((m) => m.status !== 'ok').length + r.missing.length + r.notes.length;
  return results.reduce((best, r) => (r.correct || score(r) < score(best) ? (best.correct ? best : r) : best));
}
