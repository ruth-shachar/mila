// שיחה עם AI: האפליקציה שולחת את השיחה לפונקציית השרת (Supabase), והיא מדברת עם Claude.
// המפתח הסודי של ה-AI נמצא רק בשרת. כאן יש רק כתובת הפונקציה ומפתח ציבורי של Supabase.
//
// הגדרה: בקובץ .env בתיקיית הפרויקט (אחרי שנפתח את Supabase):
//   EXPO_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
//   EXPO_PUBLIC_SUPABASE_ANON_KEY=...

const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL;
const ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

export type TutorMessage = { role: 'user' | 'assistant'; content: string };
export type TutorReply = { reply: string; translation: string; corrected: string; correction: string };

// האם השיחה עם AI כבר מחוברת
export function isTutorConfigured(): boolean {
  return !!SUPABASE_URL && !!ANON_KEY;
}

// הודעה ברורה בעברית לכל סוג תקלה
function errorMessage(code: string): string {
  switch (code) {
    case 'busy':
      return 'יש הרבה פניות כרגע. נסו שוב בעוד רגע.';
    case 'refusal':
      return 'על זה לא אוכל לענות. בואו נדבר על משהו אחר 🙂';
    case 'network':
      return 'אין חיבור לאינטרנט, או שהשרת לא זמין.';
    default:
      return 'משהו השתבש. נסו שוב.';
  }
}

export async function sendToTutor(
  scenario: string,
  level: string,
  messages: TutorMessage[],
): Promise<{ ok: true; reply: TutorReply } | { ok: false; error: string }> {
  if (!isTutorConfigured()) return { ok: false, error: 'השיחה עם AI עוד לא מחוברת.' };
  try {
    const res = await fetch(`${SUPABASE_URL}/functions/v1/tutor-chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${ANON_KEY}`,
        apikey: ANON_KEY as string,
      },
      body: JSON.stringify({ scenario, level, messages }),
    });
    const data = await res.json();
    if (data.error) return { ok: false, error: errorMessage(data.error) };
    return { ok: true, reply: data as TutorReply };
  } catch {
    return { ok: false, error: errorMessage('network') };
  }
}
