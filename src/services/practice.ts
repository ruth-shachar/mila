import { BankTopic, topicsUpTo } from '../content/bank';
import { BLANK, Exercise, LessonContent, Level } from '../content/types';

// מחולל תרגילים: בונה סבב תרגול חדש מבנק המילים והמשפטים, בכל פעם אחר.

type Word = { en: string; he: string; emoji?: string; topic: string };
// blank = המשפט עם ___ במקום מילת המפתח. atStart = מילת המפתח בתחילת המשפט (ולכן באות גדולה)
type Sentence = { en: string; he: string; key: string; blank: string; atStart: boolean; topic: string };

// ---------- עזרים לאקראיות ----------

// מערבב רשימה (מחזיר עותק)
function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// בוחר n פריטים שונים באקראי
function pick<T>(items: T[], n: number): T[] {
  return shuffle(items).slice(0, n);
}

// מכניס את התשובה הנכונה למקום אקראי בין המסיחים
function withAnswer(answer: string, distractors: string[]) {
  const options = shuffle([answer, ...distractors]);
  return { options, correctIndex: options.indexOf(answer) };
}

// ---------- הכנת הבנק ----------

// "[Thank you] for the tea." → המשפט בלי סוגריים, ומילת המפתח בנפרד
function parseSentence(raw: string) {
  const match = raw.match(/\[([^\]]+)\]/);
  return {
    en: raw.replace(/[[\]]/g, ''),
    key: match ? match[1] : '',
    blank: raw.replace(/\[[^\]]+\]/, BLANK),
    // בתחילת המשפט, או אחרי נקודה ("...long. [However], ...")
    atStart: /(^|[.!?]\s+)\[/.test(raw),
  };
}

function flatten(topics: BankTopic[]) {
  const words: Word[] = topics.flatMap((t) =>
    t.words.map(([en, he, emoji]) => ({ en, he, emoji, topic: t.id })),
  );
  const sentences: Sentence[] = topics.flatMap((t) =>
    t.sentences.map(([raw, he]) => ({ ...parseSentence(raw), he, topic: t.id })),
  );
  return { words, sentences };
}

// מסיחים למילה: קודם מאותו נושא (כדי שיהיה מאתגר), ואם אין מספיק, מכל הבנק
function wordDistractors(word: Word, words: Word[], n: number): Word[] {
  const others = words.filter((w) => w.en !== word.en && w.he !== word.he);
  const sameTopic = pick(others.filter((w) => w.topic === word.topic), n);
  const rest = pick(others.filter((w) => w.topic !== word.topic), n - sameTopic.length);
  return [...sameTopic, ...rest];
}

// מסיח בכתיב שמתאים למקום הריק: בתחילת משפט באות גדולה, אחרת כמו שהוא נכתב במקור
// (כך שאות גדולה לא תסגיר את התשובה, ושמות ימים נשארים באות גדולה)
function keyFor(source: Sentence, target: Sentence): string {
  const base = source.atStart ? source.key[0].toLowerCase() + source.key.slice(1) : source.key;
  return target.atStart ? base[0].toUpperCase() + base.slice(1) : base;
}

// ---------- סוגי התרגילים ----------

let counter = 0;
// מזהה חדש לכל תרגיל, כדי שהמסך יתחיל כל תרגיל נקי
const newId = () => `practice-${Date.now()}-${counter++}`;

function choiceToEnglish(word: Word, words: Word[]): Exercise {
  const distractors = wordDistractors(word, words, 3).map((w) => w.en);
  return {
    type: 'choice',
    id: newId(),
    prompt: 'איך אומרים באנגלית?',
    word: word.he,
    ...withAnswer(word.en, distractors),
  };
}

function choiceToHebrew(word: Word, words: Word[]): Exercise {
  const distractors = wordDistractors(word, words, 3).map((w) => w.he);
  return {
    type: 'choice',
    id: newId(),
    prompt: 'מה הפירוש?',
    word: word.en,
    ...withAnswer(word.he, distractors),
  };
}

function listenWord(word: Word, words: Word[]): Exercise {
  const distractors = wordDistractors(word, words, 3).map((w) => w.en);
  return { type: 'listen', id: newId(), prompt: 'מה שמעת?', audio: word.en, ...withAnswer(word.en, distractors) };
}

// תמונה: המסיחים הם מילים שיש להן תמונה, קודם מאותו נושא
function pictureWord(word: Word, words: Word[]): Exercise | null {
  if (!word.emoji) return null;
  const distractors = wordDistractors(word, words.filter((w) => w.emoji), 3).map((w) => w.en);
  if (distractors.length < 3) return null;
  return {
    type: 'picture',
    id: newId(),
    prompt: 'מה רואים בתמונה?',
    emoji: word.emoji,
    ...withAnswer(word.en, distractors),
  };
}

function matchWords(words: Word[]): Exercise | null {
  // ארבע מילים עם תרגומים שונים
  const chosen: Word[] = [];
  for (const w of shuffle(words)) {
    if (!chosen.some((c) => c.he === w.he || c.en === w.en)) chosen.push(w);
    if (chosen.length === 4) break;
  }
  if (chosen.length < 4) return null;
  return {
    type: 'match',
    id: newId(),
    prompt: 'התאימו כל מילה לתרגום שלה',
    pairs: chosen.map(({ en, he }) => ({ en, he })),
  };
}

function fillSentence(sentence: Sentence, sentences: Sentence[]): Exercise | null {
  const lower = sentence.en.toLowerCase();
  // מסיחים: מילות מפתח ממשפטים אחרים באותו נושא, שלא מופיעות כבר במשפט
  // ושלא דומות מדי לתשובה (למשל friend / friends)
  const stem = sentence.key.toLowerCase().slice(0, 4);
  const candidates = [
    ...new Set(
      sentences
        .filter((s) => s.topic === sentence.topic)
        .filter((s) => !lower.includes(s.key.toLowerCase()) && !s.key.toLowerCase().startsWith(stem))
        .map((s) => keyFor(s, sentence)),
    ),
  ];
  if (candidates.length < 3) return null;
  const distractors = pick(candidates, 3);
  return {
    type: 'fill',
    id: newId(),
    prompt: 'השלימו את המשפט',
    sentence: sentence.blank,
    translation: sentence.he,
    ...withAnswer(sentence.key, distractors),
  };
}

function orderSentence(sentence: Sentence, sentences: Sentence[]): Exercise {
  const answer = sentence.en.split(' ');
  // מילה "מבלבלת" אחת: מילת מפתח ממשפט אחר באותו נושא, שאינה במשפט
  const extra = shuffle(sentences.filter((s) => s.topic === sentence.topic && s !== sentence))
    .map((s) => keyFor(s, { ...sentence, atStart: false }))
    .find((k) => !k.includes(' ') && !sentence.en.toLowerCase().includes(k.toLowerCase()));
  return {
    type: 'order',
    id: newId(),
    prompt: 'בנו את המשפט באנגלית',
    sentence: sentence.he,
    answer,
    extras: extra ? [extra] : undefined,
  };
}

function listenSentence(sentence: Sentence, sentences: Sentence[]): Exercise {
  const distractors = pick(
    sentences.filter((s) => s.en !== sentence.en),
    2,
  ).map((s) => s.en);
  return {
    type: 'listen',
    id: newId(),
    prompt: 'איזה משפט שמעת?',
    audio: sentence.en,
    ...withAnswer(sentence.en, distractors),
  };
}

function speakSentence(sentence: Sentence): Exercise {
  return {
    type: 'speak',
    id: newId(),
    prompt: 'הקריאו את המשפט בקול',
    sentence: sentence.en,
    translation: sentence.he,
  };
}

// ---------- סבב תרגול ----------

// בוחר n פריטים: רובם (בערך 3 מתוך 4) מהרמה הנוכחית, והשאר מכל הרמות עד אליה (חזרה)
function pickMixed<T extends { topic: string }>(all: T[], currentTopics: Set<string>, n: number): T[] {
  const current = shuffle(all.filter((x) => currentTopics.has(x.topic)));
  const rest = shuffle(all.filter((x) => !currentTopics.has(x.topic)));
  const chosen: T[] = [];
  while (chosen.length < n && (current.length || rest.length)) {
    const fromCurrent = current.length > 0 && (rest.length === 0 || Math.random() < 0.75);
    chosen.push((fromCurrent ? current : rest).pop() as T);
  }
  return chosen;
}

// סבב של 10 תרגילים מעורבים, ממילים ומשפטים שמתאימים לרמה
export function buildPracticeLesson(level: Level): LessonContent | undefined {
  const topics = topicsUpTo(level);
  const { words, sentences } = flatten(topics);
  if (words.length < 8 || sentences.length < 8) return undefined;
  const currentTopics = new Set(topics.filter((t) => t.level === level).map((t) => t.id));

  const ws = pickMixed(words, currentTopics, 4); // מילים לתרגילי מילים
  const ps = pickMixed(words.filter((w) => w.emoji), currentTopics, 2); // מילים עם תמונה
  const ss = pickMixed(sentences, currentTopics, 6); // משפטים לתרגילי משפטים

  const exercises = [
    choiceToEnglish(ws[0], words),
    choiceToHebrew(ws[1], words),
    listenWord(ws[2], words),
    choiceToEnglish(ws[3], words),
    matchWords(words),
    ...ps.map((w) => pictureWord(w, words)),
    fillSentence(ss[0], sentences),
    fillSentence(ss[1], sentences),
    orderSentence(ss[2], sentences),
    orderSentence(ss[3], sentences),
    listenSentence(ss[4], sentences),
    speakSentence(ss[5]),
  ].filter((e): e is Exercise => e !== null);

  return { id: 'practice', title: 'תרגול חופשי', subtitle: '', exercises: shuffle(exercises).slice(0, 10) };
}

// כמה יש בבנק לרמה הזו (להצגה במסך הבית)
export function bankSize(level: Level) {
  const { words, sentences } = flatten(topicsUpTo(level));
  return { words: words.length, sentences: sentences.length };
}
