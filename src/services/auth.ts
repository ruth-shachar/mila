// חשבון משתמש: בדיקות של השדות, וגיבוב (hash) של הסיסמה.
//
// שימו לב: כרגע החשבון נשמר רק במכשיר הזה (אין עדיין שרת).
// בשלב הבא נחבר שירות התחברות אמיתי (Supabase), ואז החשבון יישמר בענן
// ואפשר יהיה להתחבר מכל מכשיר. המסך עצמו לא ישתנה, רק הקובץ הזה.

export type Account = { name: string; email: string; passwordHash: string };

// בדיקת מייל פשוטה: משהו@משהו.משהו
export function emailError(email: string): string | null {
  if (!email.trim()) return 'צריך למלא כתובת מייל';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return 'כתובת המייל לא נראית תקינה';
  return null;
}

export function passwordError(password: string): string | null {
  if (!password) return 'צריך למלא סיסמה';
  if (password.length < 6) return 'הסיסמה צריכה להיות לפחות 6 תווים';
  return null;
}

export function nameError(name: string): string | null {
  return name.trim() ? null : 'כתבו את השם שלכם';
}

// גיבוב פשוט של הסיסמה, כדי לא לשמור אותה כמו שהיא.
// (זה זמני. בשרת האמיתי הסיסמה מטופלת בצורה מאובטחת לגמרי.)
export function hashPassword(password: string, email: string): string {
  const text = `${email.trim().toLowerCase()}::${password}`;
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < text.length; i++) {
    const c = text.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 2654435761);
    h2 = Math.imul(h2 ^ c, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
}
