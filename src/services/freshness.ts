// "ראינו לאחרונה": כל משחק זוכר אילו מילים ומשפטים כבר הופיעו בו,
// ובפעם הבאה בוחר קודם כל דברים חדשים. רק כשנגמרים החדשים, חוזרים לישנים (הכי ישנים קודם).
// נשמר בדפדפן, כך שגם מחר המשחק יזכור מה היה היום.

const STORAGE_KEY = 'mila:recent-games:v1';
const KEEP = 400; // כמה פריטים לזכור לכל משחק

let recent: Record<string, string[]> | null = null;

function load(): Record<string, string[]> {
  if (recent) return recent;
  recent = {};
  try {
    const text = globalThis.localStorage?.getItem(STORAGE_KEY);
    if (text) recent = JSON.parse(text) as Record<string, string[]>;
  } catch {
    // אין שמירה (למשל בטלפון בלי דפדפן): זוכרים רק עד שסוגרים את האפליקציה
  }
  return recent;
}

function persist() {
  try {
    globalThis.localStorage?.setItem(STORAGE_KEY, JSON.stringify(recent));
  } catch {
    // לא נורא: ממשיכים בלי לשמור
  }
}

// מחזיר את הפריטים שלא הופיעו לאחרונה במשחק הזה.
// אם נשארו פחות מ-need, "שוכחים" את הפריטים הכי ישנים עד שיש מספיק.
export function freshPool<T>(game: string, items: T[], idOf: (item: T) => string, need: number): T[] {
  const all = load();
  const seen = all[game] ?? [];
  const seenSet = new Set(seen);
  let pool = items.filter((item) => !seenSet.has(idOf(item)));
  let drop = 0;
  while (pool.length < need && drop < seen.length) {
    drop = Math.min(seen.length, drop + Math.max(need, 10));
    const stillSeen = new Set(seen.slice(drop));
    pool = items.filter((item) => !stillSeen.has(idOf(item)));
  }
  if (drop > 0) all[game] = seen.slice(drop);
  return pool;
}

// רושם מה הופיע עכשיו במשחק, כדי לא לחזור עליו בפעם הבאה
export function remember(game: string, ids: string[]) {
  const all = load();
  all[game] = [...(all[game] ?? []).filter((id) => !ids.includes(id)), ...ids].slice(-KEEP);
  persist();
}
