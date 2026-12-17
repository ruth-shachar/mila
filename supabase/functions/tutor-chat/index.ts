// פונקציית שרת (Supabase Edge Function) לשיחה עם AI.
// היא מחזיקה את מפתח ה-API בסוד (בשרת, לא באפליקציה), מקבלת את השיחה מהאפליקציה,
// שולחת ל-Claude ומחזירה תשובה + תרגום + תיקון לטעויות.
//
// הפעלה (פעם אחת): npx supabase secrets set ANTHROPIC_API_KEY=...
//                  npx supabase functions deploy tutor-chat
import Anthropic from 'npm:@anthropic-ai/sdk';

const client = new Anthropic({ apiKey: Deno.env.get('ANTHROPIC_API_KEY') });

// ---------- הדמויות והתרחישים (מוגדרים כאן בשרת, לא נשלחים מהאפליקציה) ----------
const PERSONAS: Record<string, string> = {
  Sam: 'Sam, a funny and friendly 16-year-old British boy who lives next door to Noa in London. He loves football, food and jokes.',
  'Grandma Ruth': "Grandma Ruth, Sam's warm and wise British grandmother. She loves baking, tea and telling stories. Her black-and-white cat is called Leo.",
  Kate: 'Kate, the friendly but professional manager of The Corner Café in London.',
  Leo: 'Leo, a lazy, slightly sarcastic black-and-white cat who can talk. He loves fish, naps and complaining about the vacuum cleaner.',
  Noa: 'Noa, a 16-year-old Israeli girl who just moved to London with her family.',
};

// opening = המשפט שהדמות כבר אמרה באפליקציה (זהה ל-src/content/scenarios.ts)
const SCENARIOS: Record<string, { partner: string; situation: string; opening: string }> = {
  'meet-sam': { partner: 'Sam', situation: 'You meet the learner on the street for the first time and want to get to know them.', opening: "Hi! I'm Sam, I live next door. What's your name?" },
  cafe: { partner: 'Kate', situation: 'The learner is a customer ordering food and drinks at your café. Take their order, suggest things, handle payment.', opening: 'Hello and welcome to The Corner Café! What can I get you today?' },
  grandma: { partner: 'Grandma Ruth', situation: 'The learner visits you for tea. Ask about their day, family and hobbies, and share a short story.', opening: 'Come in, dear! Sit down, the tea is ready. How was your day?' },
  travel: { partner: 'Sam', situation: 'You and the learner are planning a weekend trip together: where to go, how to travel, what to pack.', opening: "Let's go somewhere this weekend! Beach or mountains?" },
  interview: { partner: 'Kate', situation: 'You are interviewing the learner for a part-time job at your café. Ask typical interview questions one at a time.', opening: 'Thanks for coming in. So, tell me a little about yourself.' },
  leo: { partner: 'Leo', situation: 'Free conversation. The learner can talk with you about anything.', opening: "Oh, it's you. I was sleeping, but OK. What do you want to talk about?" },
};

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
const MAX_MESSAGES = 40; // הגבלה כדי שהשיחה לא תתארך בלי סוף
const MAX_CHARS = 500;

// התשובה תמיד במבנה קבוע: תשובה באנגלית, תרגום, ותיקון (אם צריך)
const REPLY_SCHEMA = {
  type: 'object',
  properties: {
    reply: { type: 'string' },
    translation: { type: 'string' },
    corrected: { type: 'string' },
    correction: { type: 'string' },
  },
  required: ['reply', 'translation', 'corrected', 'correction'],
  additionalProperties: false,
};

function systemPrompt(scenarioId: string, level: string): string {
  const scenario = SCENARIOS[scenarioId];
  return `You are ${PERSONAS[scenario.partner]}
You are talking with a learner in Mila, an English-learning app for Hebrew speakers. The learner's English level is CEFR ${level}.
Situation: ${scenario.situation}
You already opened the conversation by saying: "${scenario.opening}"

How to write your reply:
- Stay in character and keep it natural, warm and a little playful.
- 1 to 3 short sentences. Use words and grammar that a ${level} learner can understand.
- Usually end with a question so the conversation keeps going.
- Always write the reply in English only.

The other fields:
- translation: a natural Hebrew translation of your reply.
- corrected: if the learner's last message has a real mistake (grammar, wrong word, or Hebrew words instead of English), the natural correct English version of their message. If it is fine, or the only issues are capital letters or punctuation, use an empty string.
- correction: when "corrected" is not empty, one short, friendly sentence in Hebrew explaining the mistake. Otherwise an empty string.`;
}

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
}

type ChatMessage = { role: 'user' | 'assistant'; content: string };

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return json({ error: 'method' }, 405);

  // ---------- בדיקת הבקשה ----------
  let body: { scenario?: string; level?: string; messages?: ChatMessage[] };
  try {
    body = await req.json();
  } catch {
    return json({ error: 'bad_json' }, 400);
  }
  const { scenario, level, messages } = body;
  if (!scenario || !SCENARIOS[scenario]) return json({ error: 'bad_scenario' }, 400);
  if (!level || !LEVELS.includes(level)) return json({ error: 'bad_level' }, 400);
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > MAX_MESSAGES) {
    return json({ error: 'bad_messages' }, 400);
  }
  for (const m of messages) {
    if ((m.role !== 'user' && m.role !== 'assistant') || typeof m.content !== 'string' || m.content.length > MAX_CHARS) {
      return json({ error: 'bad_messages' }, 400);
    }
  }
  if (messages[0].role !== 'user' || messages[messages.length - 1].role !== 'user') {
    return json({ error: 'bad_messages' }, 400);
  }

  // ---------- שליחה ל-Claude ----------
  try {
    const response = await client.beta.messages.create({
      model: 'claude-opus-5-5',
      max_tokens: 4000,
      // אם מסנני הבטיחות דוחים בקשה, השרת של Anthropic מנסה אוטומטית במודל חלופי
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      // שיחה קצרה: מספיק מאמץ נמוך, וזה גם מהיר וזול יותר
      output_config: { effort: 'low', format: { type: 'json_schema', schema: REPLY_SCHEMA } },
      // ההנחיות קבועות לכל תרחיש, אז שומרים אותן בזיכרון מטמון (זול יותר בהודעות הבאות)
      cache_control: { type: 'ephemeral' },
      system: systemPrompt(scenario, level),
      messages,
    });

    if (response.stop_reason === 'refusal') return json({ error: 'refusal' }, 200);

    const text = response.content.find((b) => b.type === 'text');
    if (!text || text.type !== 'text') return json({ error: 'empty' }, 502);
    const parsed = JSON.parse(text.text);
    // בודקים שהתשובה במבנה הנכון לפני שמחזירים לאפליקציה
    for (const key of ['reply', 'translation', 'corrected', 'correction']) {
      if (typeof parsed[key] !== 'string') return json({ error: 'bad_reply' }, 502);
    }
    return json({
      reply: parsed.reply,
      translation: parsed.translation,
      corrected: parsed.corrected,
      correction: parsed.correction,
    });
  } catch (error) {
    if (error instanceof Anthropic.RateLimitError) return json({ error: 'busy' }, 429);
    if (error instanceof Anthropic.AuthenticationError) return json({ error: 'server_key' }, 500);
    if (error instanceof Anthropic.APIError) return json({ error: 'api', status: error.status }, 502);
    if (error instanceof SyntaxError) return json({ error: 'bad_reply' }, 502);
    return json({ error: 'unknown' }, 500);
  }
});
