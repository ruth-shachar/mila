// בדיקת תרגיל כתיבה: משווים את מה שהוקלד לתשובה הנכונה, מילה מול מילה,
// ומסמנים בדיוק מה לא נכון (אות גדולה, איות, סימן פיסוק, מילה חסרה או מיותרת).

export type MarkStatus = 'ok' | 'case' | 'punct' | 'spelling' | 'wrong' | 'extra';
export type WordMark = { text: string; status: MarkStatus; expected?: string };
export type WriteResult = {
  correct: boolean;
  answer: string; // התשובה הנכונה הכי קרובה למה שנכתב
  marks: WordMark[]; // המילים שנכתבו, כל אחת עם הסימון שלה
  missing: string[]; // מילים שחסרות
  notes: string[]; // הסברים קצרים בעברית
};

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

  const correct = marks.every((m) => m.status === 'ok') && missing.length === 0 && fixedApostrophes.length === 0;
  const notes = notesFor(marks, missing);
  if (fixedApostrophes.length) notes.unshift(`✍️ חסר גרש: ${fixedApostrophes.join(', ')}`);
  return { correct, answer, marks, missing, notes };
}

// הסברים בעברית לפי סוגי הטעויות
function notesFor(marks: WordMark[], missing: string[]): string[] {
  const notes: string[] = [];
  const of = (s: MarkStatus) => marks.filter((m) => m.status === s);
  const caseMarks = of('case');
  if (caseMarks.length) notes.push(`🔠 אות גדולה או קטנה: ${caseMarks.map((m) => m.expected).join(', ')}`);
  if (of('punct').length) notes.push('❗ שימו לב לסימני הפיסוק (נקודה, סימן שאלה, פסיק)');
  const spelling = of('spelling');
  if (spelling.length) notes.push(`✏️ איות: ${spelling.map((m) => `${m.text} ← ${m.expected}`).join(', ')}`);
  const wrong = of('wrong');
  if (wrong.length) notes.push(`🔄 מילה אחרת: ${wrong.map((m) => `${m.text} ← ${m.expected}`).join(', ')}`);
  if (missing.length) notes.push(`➕ חסר: ${missing.join(', ')}`);
  if (of('extra').length) notes.push(`➖ מיותר: ${of('extra').map((m) => m.text).join(', ')}`);
  return notes;
}

// בודקים מול כל התשובות האפשריות, ובוחרים את הקרובה ביותר
export function checkWriting(input: string, answers: string[]): WriteResult {
  const results = answers.map((a) => compareOne(input, a));
  const score = (r: WriteResult) => r.marks.filter((m) => m.status !== 'ok').length + r.missing.length + r.notes.length;
  return results.reduce((best, r) => (r.correct || score(r) < score(best) ? (best.correct ? best : r) : best));
}
