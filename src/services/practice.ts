import { freshPool, remember } from './freshness';
import { BankTopic, topicsUpTo } from '../content/bank';
import { BLANK, Exercise, LessonContent, LEVELS, Level } from '../content/types';
import { grammarByLevel } from '../content/grammar';
import { allFacts } from '../content/facts';
import type { Focus, Goal } from '../content/preferences';

// מחולל תרגילים: בונה סבב תרגול חדש מבנק המילים והמשפטים, בכל פעם אחר.

type Word = { en: string; he: string; emoji?: string; topic: string };
// blank = המשפט עם ___ במקום מילת המפתח. atStart = מילת המפתח בתחילת המשפט (ולכן באות גדולה)
type Sentence = { en: string; he: string; key: string; blank: string; atStart: boolean; topic: string };

// ביטויים (כמו a piece of cake): המשמעות שלהם לא מילולית, אז מסמנים אותם בבירור
const IDIOM_TOPICS = ['c1-idioms'];
const isIdiom = (w: { topic: string }) => IDIOM_TOPICS.includes(w.topic);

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
    prompt: isIdiom(word) ? 'איך אומרים את הביטוי באנגלית?' : 'איך אומרים באנגלית?',
    word: word.he,
    ...withAnswer(word.en, distractors),
  };
}

function choiceToHebrew(word: Word, words: Word[]): Exercise {
  const distractors = wordDistractors(word, words, 3).map((w) => w.he);
  return {
    type: 'choice',
    id: newId(),
    prompt: isIdiom(word) ? 'מה הפירוש של הביטוי? (לא תרגום מילולי)' : 'מה הפירוש?',
    word: word.en,
    ...withAnswer(word.he, distractors),
  };
}

function listenWord(word: Word, words: Word[]): Exercise {
  const distractors = wordDistractors(word, words, 3).map((w) => w.en);
  return { type: 'listen', id: newId(), prompt: 'מה שמעתם?', audio: word.en, ...withAnswer(word.en, distractors) };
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

// כתיבה: מקלידים את המשפט כולו באנגלית
function writeSentence(sentence: Sentence | undefined): Exercise | null {
  if (!sentence) return null;
  return { type: 'write', id: newId(), prompt: 'כתבו את המשפט באנגלית', sentence: sentence.he, answers: [sentence.en] };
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
    prompt: 'איזה משפט שמעתם?',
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

// ---------- התאמה אישית ----------

// נושאים בבנק שמתאימים לכל מטרה
const GOAL_TOPICS: Record<Goal, string[]> = {
  travel: ['a1-food', 'a1-weather', 'a1-places', 'a2-travel', 'a2-town', 'a2-shopping', 'b2-travel'],
  work: ['a1-people', 'b1-work', 'b1-tech', 'b1-problems', 'b1-money', 'b2-workplace', 'c1-formal'],
  school: ['a1-places', 'a1-people', 'a2-school', 'b1-media', 'b2-opinions', 'c1-formal'],
  exams: ['b1-connectors', 'b1-perfect', 'b2-opinions', 'c1-formal'],
  fun: ['a1-animals', 'a2-hobbies', 'a2-feelings', 'a2-nature', 'b1-media', 'c1-idioms'],
};

// תרגילי דקדוק לתרגול: מנושאי הדקדוק של הרמה ומתחתיה (השלמה ובחירה בלבד, קצרים)
function grammarExercises(level: Level, n: number): Exercise[] {
  const levels = LEVELS.slice(0, LEVELS.indexOf(level) + 1);
  const pool = levels
    .flatMap((l) => grammarByLevel[l])
    .flatMap((topic) => topic.exercises)
    .filter((e) => e.type === 'fill' || e.type === 'choice' || e.type === 'write');
  // שומרים את המזהה המקורי בתחילת המזהה החדש, כדי לדעת מאיזה נושא דקדוק התרגיל (בשביל "הנקודות החלשות")
  return pick(pool, n).map((e) => ({ ...e, id: `${e.id}-p${newId()}` }));
}

export type PracticePrefs = { goal?: Goal | null; focus?: Focus | null };

// סבב של 10 תרגילים מעורבים, ממילים ומשפטים שמתאימים לרמה,
// עם דגש לפי המטרה (נושאים) ולפי מה שרוצים לשפר (סוגי תרגילים)
export function buildPracticeLesson(level: Level, prefs: PracticePrefs = {}): LessonContent | undefined {
  const topics = topicsUpTo(level);
  const { words, sentences } = flatten(topics);
  if (words.length < 8 || sentences.length < 8) return undefined;
  const currentTopics = new Set(topics.filter((t) => t.level === level).map((t) => t.id));

  // לפי המטרה: חלק מהמילים והמשפטים מנושאים שקשורים אליה
  const goalTopics = new Set(prefs.goal ? GOAL_TOPICS[prefs.goal] : []);
  const goalWords = pick(words.filter((w) => goalTopics.has(w.topic)), 1);
  const goalSentences = pick(sentences.filter((s) => goalTopics.has(s.topic)), 2);

  const ws = [...goalWords, ...pickMixed(words, currentTopics, 4)].slice(0, 4); // מילים לתרגילי מילים
  const ps = pickMixed(words.filter((w) => w.emoji), currentTopics, 2); // מילים עם תמונה
  const ss = [...goalSentences, ...pickMixed(sentences, currentTopics, 7)].slice(0, 7); // משפטים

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

  // לפי מה שרוצים לשפר: 2–3 תרגילים מהסוג הזה תמיד בסבב
  const extra = pickMixed(sentences, currentTopics, 2);
  const extraWords = pickMixed(words, currentTopics, 2);
  let focus: (Exercise | null)[] = [];
  if (prefs.focus === 'speaking') focus = extra.map((s) => speakSentence(s));
  else if (prefs.focus === 'listening') focus = [listenSentence(extra[0], sentences), listenWord(extraWords[0], words)];
  else if (prefs.focus === 'vocabulary') focus = [choiceToEnglish(extraWords[0], words), matchWords(words)];
  else if (prefs.focus === 'grammar' || prefs.goal === 'exams') focus = grammarExercises(level, 3);
  // תרגיל כתיבה אחד תמיד בסבב
  const focused = [...focus, writeSentence(ss[6])].filter((e): e is Exercise => !!e);

  const rest = shuffle(exercises).slice(0, 10 - focused.length);
  const session = shuffle([...focused, ...rest]);
  // כרטיס "הידעת?" באמצע הסבב, כדי שזה לא יהיה רק שאלות
  const [fact] = pick(allFacts, 1);
  if (fact) session.splice(5, 0, { type: 'fact', id: newId(), ...fact });
  return { id: 'practice', title: 'תרגול חופשי', subtitle: '', exercises: session };
}

// ---------- תרגול של "המילים שלי" ----------
// עד 8 מילים, קודם הקשות (עם הכי הרבה טעויות), בכל מיני סוגי תרגילים
export function buildWordsPractice(
  myWords: { en: string; he: string; emoji?: string; wrong: number }[],
  level: Level,
): LessonContent | undefined {
  if (myWords.length < 4) return undefined;
  const { words: bank } = flatten(topicsUpTo(level));
  const mine: Word[] = myWords.map((w) => ({ en: w.en, he: w.he, emoji: w.emoji, topic: 'mine' }));
  // מאגר המסיחים: המילים שלי ועוד מילים מהבנק
  const pool = [...mine, ...bank];
  const chosen = [...myWords]
    .sort((a, b) => b.wrong - a.wrong || Math.random() - 0.5)
    .slice(0, 8)
    .map((w) => mine.find((m) => m.en === w.en) as Word);
  const kinds = [choiceToEnglish, choiceToHebrew, listenWord];
  const exercises = chosen
    .map((w, i) => (w.emoji && i % 2 === 0 ? pictureWord(w, pool) : kinds[i % kinds.length](w, pool)))
    .filter((e): e is Exercise => e !== null);
  const match = matchWords(chosen.length >= 4 ? chosen : pool);
  if (match) exercises.push(match);
  return { id: 'practice', title: 'המילים שלי', subtitle: '', exercises: shuffle(exercises) };
}

// ---------- אתגר 60 שניות ----------
// שאלה מהירה: מילה באנגלית ו-4 תרגומים. recent = מילים שהופיעו לאחרונה (כדי לא לחזור עליהן)
export type ChallengeQuestion = { word: string; emoji?: string; options: string[]; correctIndex: number };
export function challengeQuestion(level: Level, recent: string[] = []): ChallengeQuestion {
  const topics = topicsUpTo(level);
  const { words } = flatten(topics);
  const currentTopics = new Set(topics.filter((t) => t.level === level).map((t) => t.id));
  // באתגר המהיר רק מילים רגילות: ביטויים צריכים זמן לחשוב
  const plain = words.filter((w) => !isIdiom(w));
  const fresh = freshPool('challenge', plain, (w) => w.en, 20);
  const pool = fresh.filter((w) => !recent.includes(w.en));
  const [word] = pickMixed(pool.length ? pool : plain, currentTopics, 1);
  remember('challenge', [word.en]);
  const distractors = wordDistractors(word, plain, 3).map((w) => w.he);
  return { word: word.en, emoji: word.emoji, ...withAnswer(word.he, distractors) };
}

// כמה יש בבנק לרמה הזו (להצגה במסך הבית)
export function bankSize(level: Level) {
  const { words, sentences } = flatten(topicsUpTo(level));
  return { words: words.length, sentences: sentences.length };
}

// ---------- מילת היום ----------
// מילה אחת ביום (קבועה לאורך היום), מהרמה של הלומד/ת, עדיף עם תמונה.
// המילה והמשפט לדוגמה נבחרים יחד, כרשומה אחת: רק משפט שהמילה עצמה מופיעה בו (כמילה שלמה),
// כדי שלא יוצג למשל breakfast עם משפט על מרק.
export function wordOfTheDay(level: Level, dateKey: string) {
  const topics = topicsUpTo(level);
  const atLevel = flatten(topics.filter((t) => t.level === level));
  // ברמה בלי מילים משלה: לוקחים מכל הרמות עד אליה
  const { words, sentences } = atLevel.words.length ? atLevel : flatten(topics);
  const exampleFor = (w: Word) => {
    const re = new RegExp(`\\b${w.en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
    // קודם משפט מאותו נושא, ואם אין, מכל הבנק של הרמה
    return sentences.find((s) => s.topic === w.topic && re.test(s.en)) ?? sentences.find((s) => re.test(s.en));
  };
  const entries = words.map((w) => ({ word: w, example: exampleFor(w) }));
  const withExample = entries.filter((e) => e.example);
  const withPicture = withExample.filter((e) => e.word.emoji);
  const pool = withPicture.length >= 10 ? withPicture : withExample.length ? withExample : entries;
  const seed = dateKey.split('-').reduce((sum, part) => sum * 37 + Number(part), 11);
  const { word, example } = pool[seed % pool.length];
  return { en: word.en, he: word.he, emoji: word.emoji, example: example ? { en: example.en, he: example.he } : undefined };
}

// ---------- מילים למשחקים ----------
// n מילים מהרמה (רוב מהרמה עצמה), בלי ביטויים. kind = 'memory' (מילים קצרות) או 'scramble' (מילה אחת, רק אותיות)
// game = שם המשחק, כדי שכל משחק יזכור אילו מילים כבר היו בו ויביא מילים חדשות
export function gameWords(level: Level, n: number, kind: 'memory' | 'scramble', game: string = kind) {
  const topics = topicsUpTo(level);
  const { words } = flatten(topics);
  const currentTopics = new Set(topics.filter((t) => t.level === level).map((t) => t.id));
  const fit = words.filter(
    (w) =>
      !isIdiom(w) &&
      (kind === 'memory' ? w.en.length <= 14 : /^[a-z]{3,9}$/i.test(w.en)),
  );
  // בלי תרגום כפול (כדי שבמשחק הזיכרון יהיה רק זוג אחד נכון)
  const chosen: Word[] = [];
  const fresh = freshPool(game, fit, (w) => w.en, n * 2);
  for (const w of pickMixed(fresh, currentTopics, n * 3)) {
    if (!chosen.some((c) => c.he === w.he || c.en === w.en)) chosen.push(w);
    if (chosen.length === n) break;
  }
  remember(game, chosen.map((w) => w.en));
  return chosen.map(({ en, he, emoji }) => ({ en, he, emoji }));
}

// ---------- משפטים וקטגוריות למשחקים ----------
// n משפטים מהרמה (רוב מהרמה עצמה), עד maxWords מילים, בלי ביטויים
export function gameSentences(level: Level, n: number, minWords: number, maxWords: number, game = 'sentences') {
  const topics = topicsUpTo(level);
  const { sentences } = flatten(topics);
  const currentTopics = new Set(topics.filter((t) => t.level === level).map((t) => t.id));
  const fit = sentences.filter((s) => {
    const count = s.en.split(' ').length;
    return count >= minWords && count <= maxWords && !IDIOM_TOPICS.includes(s.topic);
  });
  const chosen = pickMixed(freshPool(game, fit, (x) => x.en, n * 2), currentTopics, n);
  remember(game, chosen.map((x) => x.en));
  return chosen.map(({ en, he }) => ({ en, he }));
}

// שתי קטגוריות (נושאים מהבנק) עם המילים שלהן, למשחק המיון
export function categoryPair(level: Level) {
  const topics = topicsUpTo(level).filter((t) => !IDIOM_TOPICS.includes(t.id) && t.words.length >= 6);
  const current = topics.filter((t) => t.level === level);
  const pool = freshPool('sort', current.length >= 2 ? current : topics, (t) => t.id, 2);
  const [a, b] = pick(pool, 2);
  remember('sort', [a.id, b.id]);
  const words = (t: BankTopic) => t.words.map(([en, , emoji]) => ({ en, emoji }));
  return {
    categories: [a.title, b.title],
    items: shuffle([
      ...words(a).map((w) => ({ ...w, category: 0 })),
      ...words(b).map((w) => ({ ...w, category: 1 })),
    ]),
  };
}
