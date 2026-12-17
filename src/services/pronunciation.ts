// בדיקת הגייה: משווים בין המשפט שהיה צריך להגיד לבין מה שזיהוי הדיבור שמע.

// כדי שהתשובה תיחשב נכונה צריך להגיד את כל המילים.
// יוצא דופן אחד: במשפט ארוך (5 מילים ומעלה) מותר לפספס מילה קטנה אחת מהרשימה,
// כי זיהוי הדיבור לפעמים "בולע" מילים כאלה גם כשאמרו אותן.
const SMALL_WORDS = ['a', 'an', 'the', 'at', 'to', 'of', 'in', 'on'];
const LONG_SENTENCE = 5;

// שמות של הדמויות: זיהוי הדיבור מתבלבל בהם הרבה (Leo → Lio, Ruth → roof),
// אז שם שלא זוהה לא נחשב טעות. גם עם s' בסוף (Ruth's → ruths).
const NAMES = ['noa', 'sam', 'leo', 'ruth', 'itai', 'kate', 'tom', 'maya'];
const isName = (text: string) =>
  toWords(text).every((w) => NAMES.includes(w) || (w.endsWith('s') && NAMES.includes(w.slice(0, -1))));

function isPassed(words: { text: string; ok: boolean }[]): boolean {
  const missed = words.filter((w) => !w.ok && !isName(w.text));
  if (missed.length === 0) return true;
  return (
    missed.length === 1 &&
    words.length >= LONG_SENTENCE &&
    toWords(missed[0].text).every((w) => SMALL_WORDS.includes(w))
  );
}

// קיצורים נפוצים: הופכים אותם למילים מלאות, כדי ש-I'm ו-I am ייחשבו אותו דבר
const CONTRACTIONS: Record<string, string> = {
  "i'm": 'i am', "you're": 'you are', "we're": 'we are', "they're": 'they are',
  "he's": 'he is', "she's": 'she is', "it's": 'it is', "that's": 'that is',
  "what's": 'what is', "where's": 'where is', "let's": 'let us',
  "i've": 'i have', "you've": 'you have', "we've": 'we have', "they've": 'they have',
  "i'll": 'i will', "you'll": 'you will', "we'll": 'we will', "they'll": 'they will',
  "don't": 'do not', "doesn't": 'does not', "didn't": 'did not', "isn't": 'is not',
  "aren't": 'are not', "wasn't": 'was not', "can't": 'can not', "won't": 'will not',
  "haven't": 'have not', "i'd": 'i would',
};

// זיהוי הדיבור לפעמים כותב מספרים בספרות ("7" במקום "seven")
const NUMBERS = [
  'zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
  'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen',
  'eighteen', 'nineteen', 'twenty',
];

// כתיב בריטי ↔ אמריקאי: זיהוי הדיבור כותב באמריקאית
// (וגם שמות שהוא כותב אחרת, כמו Noah במקום Noa)
const SPELLING: Record<string, string> = {
  practise: 'practice',
  colour: 'color',
  favourite: 'favorite',
  neighbour: 'neighbor',
  grey: 'gray',
  noah: 'noa',
  apologise: 'apologize',
};

// "I'm sixteen!" → ['i', 'am', 'sixteen']
export function toWords(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[^a-z0-9' ]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .flatMap((word) => (CONTRACTIONS[word] ?? word).split(' '))
    .map((word) => NUMBERS[Number(word)] ?? word)
    .map((word) => word.replace(/'/g, ''))
    .map((word) => SPELLING[word] ?? word);
}

// מסמן אילו מילים במשפט נשמעו, לפי הסדר (Longest Common Subsequence)
function matchWords(target: string[], heard: string[]): boolean[] {
  const rows = target.length;
  const cols = heard.length;
  // table[i][j] = כמה מילים משותפות יש בין target מ-i והלאה ל-heard מ-j והלאה
  const table = Array.from({ length: rows + 1 }, () => new Array<number>(cols + 1).fill(0));
  for (let i = rows - 1; i >= 0; i--) {
    for (let j = cols - 1; j >= 0; j--) {
      table[i][j] =
        target[i] === heard[j] ? table[i + 1][j + 1] + 1 : Math.max(table[i + 1][j], table[i][j + 1]);
    }
  }
  const matched = new Array<boolean>(rows).fill(false);
  let i = 0;
  let j = 0;
  while (i < rows && j < cols) {
    if (target[i] === heard[j]) {
      matched[i] = true;
      i++;
      j++;
    } else if (table[i + 1][j] >= table[i][j + 1]) {
      i++;
    } else {
      j++;
    }
  }
  return matched;
}

export type SpeechResult = {
  words: { text: string; ok: boolean }[]; // המילים של המשפט, ולכל אחת האם נשמעה
  heard: string; // מה זיהוי הדיבור שמע
  passed: boolean;
};

// בודק את כל הניחושים של זיהוי הדיבור ולוקח את הטוב ביותר
export function checkSpeech(sentence: string, alternatives: string[]): SpeechResult {
  // המילים כפי שמציגים אותן (עם אות גדולה וסימני פיסוק)
  const display = sentence.split(/\s+/).filter(Boolean);
  let best: SpeechResult = { words: display.map((text) => ({ text, ok: false })), heard: '', passed: false };
  let bestScore = -1;

  for (const heard of alternatives) {
    const heardWords = toWords(heard);
    // בודקים כל מילה מוצגת בנפרד, כדי לדעת איזו לצבוע
    // (מילה כמו I'm היא שתי מילים בהשוואה: נחשבת נכונה רק אם שתיהן נשמעו)
    const parts = display.map((word) => toWords(word));
    const matched = matchWords(parts.flat(), heardWords);
    let k = 0;
    const words = display.map((text, idx) => {
      const count = parts[idx].length;
      const ok = matched.slice(k, k + count).every(Boolean);
      k += count;
      return { text, ok };
    });
    const score = words.filter((w) => w.ok).length / Math.max(words.length, 1);
    if (score > bestScore) {
      bestScore = score;
      best = { words, heard, passed: isPassed(words) };
    }
  }
  return best;
}
