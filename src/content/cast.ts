// הדמויות של Mila: איך כל דמות נראית ונשמעת בסרטונים.
// pitch = גובה הקול (1 = רגיל). כך לכל דמות יש קול קצת אחר.
export type CastMember = { emoji: string; pitch: number; name: string };

export const cast: Record<string, CastMember> = {
  Noa: { emoji: '👧', pitch: 1.25, name: 'נועה' },
  Sam: { emoji: '👦', pitch: 1.05, name: 'סאם' },
  'Grandma Ruth': { emoji: '👵', pitch: 0.8, name: 'סבתא רות' },
  Leo: { emoji: '🐱', pitch: 1.7, name: 'ליאו' },
  Mum: { emoji: '👩', pitch: 1.1, name: 'אמא' },
  Dad: { emoji: '👨', pitch: 0.7, name: 'אבא' },
  Itai: { emoji: '🧒', pitch: 1.45, name: 'איתי' },
  Kate: { emoji: '👩‍💼', pitch: 1.0, name: 'קייט' },
  Customer: { emoji: '🧔', pitch: 0.85, name: 'לקוח' },
  Martin: { emoji: '👨‍💼', pitch: 0.8, name: 'מרטין (העורך)' },
  Priya: { emoji: '👩🏽', pitch: 1.15, name: 'פרייה' },
  Seller: { emoji: '🧑‍🍳', pitch: 0.95, name: 'מוכר/ת' },
  Teacher: { emoji: '🧑‍🏫', pitch: 0.95, name: 'המורה' },
};

// דמות שלא ברשימה (למשל "Teacher") מקבלת מראה וקול רגילים
export function getCastMember(speaker: string): CastMember {
  return cast[speaker] ?? { emoji: '🙂', pitch: 1, name: speaker };
}
