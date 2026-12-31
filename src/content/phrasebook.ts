import { hash, seededRandom, shuffleWith } from './shuffleAnswers';
import type { Exercise, LessonContent, Level } from './types';

// שיחון: משפטים מוכנים לפי מצבים מהחיים. כל מצב אפשר גם לתרגל (נבנה ממנו שיעור קצר).
export type Phrase = { en: string; he: string };
// level = מאיזו רמה המצב מתאים
export type Situation = { id: string; emoji: string; title: string; level: Level; phrases: Phrase[] };

export const situations: Situation[] = [
  {
    id: 'airport', emoji: '✈️', title: 'בשדה התעופה', level: 'A2',
    phrases: [
      { en: 'Where is the check-in desk?', he: 'איפה דלפק הצ׳ק-אין?' },
      { en: 'Here is my passport.', he: 'הנה הדרכון שלי.' },
      { en: 'I have one suitcase.', he: 'יש לי מזוודה אחת.' },
      { en: 'Can I have a window seat, please?', he: 'אפשר מושב ליד החלון, בבקשה?' },
      { en: 'What time does boarding start?', he: 'באיזו שעה מתחילה העלייה למטוס?' },
      { en: 'Which gate is it?', he: 'איזה שער?' },
      { en: 'My flight is delayed.', he: 'הטיסה שלי מתעכבת.' },
      { en: 'I lost my luggage.', he: 'המזוודות שלי אבדו.' },
    ],
  },
  {
    id: 'hotel', emoji: '🏨', title: 'במלון', level: 'A2',
    phrases: [
      { en: 'I have a reservation.', he: 'יש לי הזמנה.' },
      { en: 'What time is check-out?', he: 'באיזו שעה צריך לפנות את החדר?' },
      { en: 'Is breakfast included?', he: 'ארוחת בוקר כלולה?' },
      { en: 'What is the Wi-Fi password?', he: 'מה הסיסמה לוויי-פיי?' },
      { en: 'The air conditioning is not working.', he: 'המזגן לא עובד.' },
      { en: 'Could I have another towel, please?', he: 'אפשר עוד מגבת, בבקשה?' },
      { en: 'Can I leave my bags here?', he: 'אפשר להשאיר פה את התיקים?' },
      { en: 'Could you call a taxi for me?', he: 'תוכלו להזמין לי מונית?' },
    ],
  },
  {
    id: 'restaurant', emoji: '🍽️', title: 'במסעדה', level: 'A2',
    phrases: [
      { en: 'A table for two, please.', he: 'שולחן לשניים, בבקשה.' },
      { en: 'Can I see the menu, please?', he: 'אפשר לראות את התפריט, בבקשה?' },
      { en: 'What do you recommend?', he: 'מה אתם ממליצים?' },
      { en: "I'm allergic to nuts.", he: 'אני אלרגי/ת לאגוזים.' },
      { en: "I'd like the chicken, please.", he: 'אשמח לעוף, בבקשה.' },
      { en: 'Could we have some water?', he: 'אפשר לקבל מים?' },
      { en: 'It was delicious, thank you.', he: 'היה טעים מאוד, תודה.' },
      { en: 'Can we have the bill, please?', he: 'אפשר את החשבון, בבקשה?' },
    ],
  },
  {
    id: 'doctor', emoji: '🩺', title: 'אצל הרופא', level: 'A2',
    phrases: [
      { en: "I don't feel well.", he: 'אני לא מרגיש/ה טוב.' },
      { en: 'I have a headache.', he: 'יש לי כאב ראש.' },
      { en: 'I have a sore throat.', he: 'כואב לי הגרון.' },
      { en: 'I have a fever.', he: 'יש לי חום.' },
      { en: 'It hurts here.', he: 'כואב לי פה.' },
      { en: "I've had it for three days.", he: 'זה כבר שלושה ימים.' },
      { en: 'Do I need a prescription?', he: 'אני צריך/ה מרשם?' },
      { en: 'How often should I take this?', he: 'כמה פעמים צריך לקחת את זה?' },
    ],
  },
  {
    id: 'shopping', emoji: '🛍️', title: 'בקניות', level: 'A2',
    phrases: [
      { en: "I'm just looking, thanks.", he: 'אני רק מסתכל/ת, תודה.' },
      { en: 'How much is this?', he: 'כמה זה עולה?' },
      { en: 'Do you have this in a smaller size?', he: 'יש לכם את זה במידה קטנה יותר?' },
      { en: 'Can I try it on?', he: 'אפשר למדוד?' },
      { en: 'Where are the changing rooms?', he: 'איפה תאי ההלבשה?' },
      { en: "I'll take it.", he: 'אני לוקח/ת את זה.' },
      { en: 'Can I pay by card?', he: 'אפשר לשלם בכרטיס?' },
      { en: 'Can I return it if it doesn’t fit?', he: 'אפשר להחזיר אם זה לא מתאים?' },
    ],
  },
  {
    id: 'directions', emoji: '🗺️', title: 'ברחוב', level: 'A2',
    phrases: [
      { en: 'Excuse me, can you help me?', he: 'סליחה, תוכל/י לעזור לי?' },
      { en: 'How do I get to the station?', he: 'איך מגיעים לתחנה?' },
      { en: 'Is it far from here?', he: 'זה רחוק מכאן?' },
      { en: 'Go straight and turn left.', he: 'סעו ישר ופנו שמאלה.' },
      { en: "It's on the right.", he: 'זה בצד ימין.' },
      { en: 'Which bus goes to the city centre?', he: 'איזה אוטובוס נוסע למרכז העיר?' },
      { en: "I'm lost.", he: 'הלכתי לאיבוד.' },
      { en: 'Can you show me on the map?', he: 'תוכל/י להראות לי במפה?' },
    ],
  },
  {
    id: 'emergency', emoji: '🆘', title: 'במצב חירום', level: 'A2',
    phrases: [
      { en: 'Help!', he: 'הצילו!' },
      { en: 'Please call an ambulance.', he: 'בבקשה תזמינו אמבולנס.' },
      { en: 'Call the police!', he: 'תתקשרו למשטרה!' },
      { en: 'I need a doctor.', he: 'אני צריך/ה רופא.' },
      { en: 'Someone stole my bag.', he: 'מישהו גנב לי את התיק.' },
      { en: 'Where is the nearest hospital?', he: 'איפה בית החולים הקרוב?' },
      { en: 'There has been an accident.', he: 'הייתה תאונה.' },
      { en: 'In the UK, the emergency number is 999.', he: 'בבריטניה, מספר החירום הוא 999.' },
    ],
  },
  {
    id: 'smalltalk', emoji: '💬', title: 'שיחת חולין', level: 'A1',
    phrases: [
      { en: 'How are you doing?', he: 'מה שלומך?' },
      { en: 'Lovely weather today, isn’t it?', he: 'מזג אוויר נהדר היום, נכון?' },
      { en: 'Where are you from?', he: 'מאיפה את/ה?' },
      { en: 'What do you do?', he: 'במה את/ה עוסק/ת?' },
      { en: 'Have you been here before?', he: 'היית פה פעם?' },
      { en: 'It was nice talking to you.', he: 'היה נחמד לדבר איתך.' },
      { en: 'See you later!', he: 'נתראה אחר כך!' },
      { en: 'Have a nice day!', he: 'יום נעים!' },
    ],
  },
  {
    id: 'meeting', emoji: '👔', title: 'בישיבה בעבודה', level: 'B1',
    phrases: [
      { en: "Let's get started.", he: 'בואו נתחיל.' },
      { en: 'Could you share your screen?', he: 'אפשר לשתף את המסך?' },
      { en: "Sorry, you're on mute.", he: 'סליחה, את/ה על השתקה.' },
      { en: 'Can I add something?', he: 'אפשר להוסיף משהו?' },
      { en: "I'm not sure I agree with that.", he: 'אני לא בטוח/ה שאני מסכים/ה עם זה.' },
      { en: "Let's move on to the next point.", he: 'בואו נעבור לנקודה הבאה.' },
      { en: "I'll send you an email about it.", he: 'אשלח לך מייל על זה.' },
      { en: 'Thanks, everyone. Have a good day.', he: 'תודה לכולם. יום טוב.' },
    ],
  },
  {
    id: 'complaint', emoji: '😤', title: 'להתלונן בנימוס', level: 'B1',
    phrases: [
      { en: "I'm afraid there's a problem with my order.", he: 'אני חושש/ת שיש בעיה עם ההזמנה שלי.' },
      { en: "This isn't what I ordered.", he: 'זה לא מה שהזמנתי.' },
      { en: "It doesn't work properly.", he: 'זה לא עובד כמו שצריך.' },
      { en: "I'd like a refund, please.", he: 'אשמח להחזר כספי, בבקשה.' },
      { en: 'Could I speak to the manager?', he: 'אפשר לדבר עם המנהל/ת?' },
      { en: "I've been waiting for over an hour.", he: 'אני מחכה כבר יותר משעה.' },
      { en: 'What can you do about it?', he: 'מה אפשר לעשות בנידון?' },
      { en: 'Thank you for sorting it out.', he: 'תודה שסידרת את זה.' },
    ],
  },
  {
    id: 'interview', emoji: '💼', title: 'בראיון עבודה', level: 'B2',
    phrases: [
      { en: 'Thank you for having me.', he: 'תודה שהזמנתם אותי.' },
      { en: "I've got three years of experience in customer service.", he: 'יש לי שלוש שנות ניסיון בשירות לקוחות.' },
      { en: 'My greatest strength is that I learn quickly.', he: 'החוזקה הגדולה שלי היא שאני לומד/ת מהר.' },
      { en: 'I work well under pressure.', he: 'אני עובד/ת טוב תחת לחץ.' },
      { en: "I'm looking for a new challenge.", he: 'אני מחפש/ת אתגר חדש.' },
      { en: 'Could you tell me more about the team?', he: 'תוכלו לספר לי עוד על הצוות?' },
      { en: 'What would a typical day look like?', he: 'איך נראה יום רגיל בעבודה?' },
      { en: 'When can I expect to hear from you?', he: 'מתי אפשר לצפות לתשובה מכם?' },
    ],
  },
  {
    id: 'presentation', emoji: '🎤', title: 'להציג מול קהל', level: 'B2',
    phrases: [
      { en: "Today I'd like to talk about…", he: 'היום אני רוצה לדבר על…' },
      { en: "Let's start with a quick question.", he: 'בואו נתחיל בשאלה קצרה.' },
      { en: 'As you can see on this slide…', he: 'כמו שאפשר לראות בשקופית הזאת…' },
      { en: 'This brings me to my next point.', he: 'וזה מביא אותי לנקודה הבאה.' },
      { en: 'To sum up,…', he: 'לסיכום,…' },
      { en: 'Thank you for listening.', he: 'תודה שהקשבתם.' },
      { en: 'Are there any questions?', he: 'יש שאלות?' },
      { en: "That's a great question.", he: 'זו שאלה מצוינת.' },
    ],
  },
];

// בחירה מבין 3: התשובה הנכונה ועוד שתיים מאותו מצב.
// הערבוב קבוע לכל משפט (לפי המשפט עצמו), כדי שרענון באמצע תרגול לא יחליף את האפשרויות
function withOptions(answer: string, others: string[]) {
  const random = seededRandom(hash(answer));
  const shuffle = <T,>(items: T[]) => shuffleWith(items, random);
  const options = shuffle([answer, ...shuffle(others.filter((o) => o !== answer)).slice(0, 2)]);
  return { options, correctIndex: options.indexOf(answer) };
}

// תרגול של מצב: מכל משפט תרגיל אחר (תרגום, האזנה, בניית משפט), ובסוף אמירה בקול
export function phrasebookLesson(situationId: string): LessonContent | undefined {
  const s = situations.find((x) => x.id === situationId);
  if (!s) return undefined;
  const id = `phrases-${s.id}`;
  const ens = s.phrases.map((p) => p.en);
  const hes = s.phrases.map((p) => p.he);
  const exercises: Exercise[] = s.phrases.map((p, i) => {
    const kind = i % 3;
    if (kind === 0) {
      return { type: 'choice', id: `${id}-e${i + 1}`, prompt: 'איך אומרים באנגלית?', word: p.he, ...withOptions(p.en, ens) };
    }
    if (kind === 1) {
      return { type: 'listen', id: `${id}-e${i + 1}`, prompt: 'מה שמעתם?', audio: p.en, ...withOptions(p.en, ens) };
    }
    const words = p.en.split(' ');
    if (words.length <= 7) {
      return { type: 'order', id: `${id}-e${i + 1}`, prompt: 'בנו את המשפט באנגלית', sentence: p.he, answer: words };
    }
    return { type: 'choice', id: `${id}-e${i + 1}`, prompt: 'מה הפירוש?', word: p.en, ...withOptions(p.he, hes) };
  });
  exercises.push({ type: 'speak', id: `${id}-s1`, prompt: 'הקריאו את המשפט בקול', sentence: s.phrases[1].en, translation: s.phrases[1].he });
  return { id, title: s.title, subtitle: 'תרגול שיחון', exercises };
}
