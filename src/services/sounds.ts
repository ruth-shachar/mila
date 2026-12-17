// צלילים קצרים למשוב (נכון, טעות, סיום).
// הצלילים נוצרים ישירות בדפדפן (Web Audio), בלי קבצי שמע ובלי ספריות נוספות.
// בטלפון (בלי דפדפן) אין Web Audio, ואז פשוט אין צליל. אפשר להוסיף שם בעתיד.

type ToneStep = { freq: number; at: number; length: number };
export type SoundName = 'correct' | 'wrong' | 'finish';

// כל צליל = כמה צלילים קצרים אחד אחרי השני (תדר בהרץ, מתי מתחיל ובכמה שניות)
const SOUNDS: Record<SoundName, ToneStep[]> = {
  correct: [
    { freq: 660, at: 0, length: 0.12 },
    { freq: 880, at: 0.1, length: 0.18 },
  ],
  wrong: [
    { freq: 300, at: 0, length: 0.15 },
    { freq: 240, at: 0.13, length: 0.22 },
  ],
  finish: [
    { freq: 523, at: 0, length: 0.14 },
    { freq: 659, at: 0.12, length: 0.14 },
    { freq: 784, at: 0.24, length: 0.14 },
    { freq: 1047, at: 0.36, length: 0.3 },
  ],
};

type AudioCtx = {
  currentTime: number;
  destination: unknown;
  createOscillator: () => {
    type: string;
    frequency: { value: number };
    connect: (n: unknown) => void;
    start: (t: number) => void;
    stop: (t: number) => void;
  };
  createGain: () => {
    gain: { setValueAtTime: (v: number, t: number) => void; exponentialRampToValueAtTime: (v: number, t: number) => void };
    connect: (n: unknown) => void;
  };
};

let enabled = true;
let ctx: AudioCtx | null = null;

// מופעל מההגדרות (אפשר לכבות צלילים בהעדפות)
export function setSoundsEnabled(on: boolean) {
  enabled = on;
}

function getContext(): AudioCtx | null {
  if (ctx) return ctx;
  const g = globalThis as unknown as { AudioContext?: new () => AudioCtx; webkitAudioContext?: new () => AudioCtx };
  const Ctor = g.AudioContext ?? g.webkitAudioContext;
  ctx = Ctor ? new Ctor() : null;
  return ctx;
}

export function playSound(name: SoundName) {
  if (!enabled) return;
  const audio = getContext();
  if (!audio) return;
  const now = audio.currentTime;
  for (const step of SOUNDS[name]) {
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = 'sine';
    osc.frequency.value = step.freq;
    // עוצמה עדינה שדועכת, כדי שזה יישמע נעים ולא "צפצוף"
    gain.gain.setValueAtTime(0.15, now + step.at);
    gain.gain.exponentialRampToValueAtTime(0.001, now + step.at + step.length);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now + step.at);
    osc.stop(now + step.at + step.length + 0.02);
  }
}
