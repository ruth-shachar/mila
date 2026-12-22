// עזרים לתאריכים. כל תאריך נשמר כטקסט בצורה "2026-12-15" (לפי השעון המקומי),
// כך שקל להשוות ולשמור.

function toKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

// התאריך של היום
export function todayKey(): string {
  return toKey(new Date());
}

// התאריך של אתמול
export function yesterdayKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return toKey(d);
}

// 7 התאריכים של השבוע הנוכחי, מיום ראשון עד שבת
export function thisWeekKeys(): string[] {
  const sunday = new Date();
  sunday.setDate(sunday.getDate() - sunday.getDay()); // getDay: 0 = ראשון
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(sunday);
    d.setDate(sunday.getDate() + i);
    return toKey(d);
  });
}

// 7 התאריכים של השבוע שעבר, מיום ראשון עד שבת
export function lastWeekKeys(): string[] {
  const sunday = new Date();
  sunday.setDate(sunday.getDate() - sunday.getDay() - 7);
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(sunday);
    d.setDate(sunday.getDate() + i);
    return toKey(d);
  });
}

// התאריך בעוד n ימים (n=0 הוא היום)
export function addDaysKey(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return toKey(d);
}
