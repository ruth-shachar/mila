import type { Exercise, LessonContent } from './types';

// ערבוב התשובות: בשיעורים שכתבנו ביד התשובה הנכונה כמעט תמיד במקום הראשון או השני,
// ואפשר "לנחש" בלי לדעת. כאן מערבבים את סדר התשובות לכל תרגיל.
// הערבוב קבוע לכל תרגיל (לפי המזהה שלו), כך שהסדר לא קופץ באמצע שיעור או בין חזרות.

export function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

// מחולל מספרים אקראיים "קבוע": אותו seed נותן תמיד את אותה סדרה (כדי שרענון לא ישנה את התרגילים)
export function seededRandom(seed: number): () => number {
  let s = seed >>> 0 || 1;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// ערבוב לפי מחולל נתון
export function shuffleWith<T>(items: T[], random: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// מחזיר את התשובות בסדר חדש, ואת המקום החדש של התשובה הנכונה
function mix(key: string, options: string[], correctIndex: number): { options: string[]; correctIndex: number } {
  let seed = hash(key) || 1;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const order = options.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return { options: order.map((i) => options[i]), correctIndex: order.indexOf(correctIndex) };
}

export function shuffleExercise(exercise: Exercise): Exercise {
  switch (exercise.type) {
    case 'choice':
    case 'listen':
    case 'picture':
    case 'fill':
      return { ...exercise, ...mix(exercise.id, exercise.options, exercise.correctIndex) };
    case 'dialogue':
      return {
        ...exercise,
        lines: exercise.lines.map((line, i) =>
          line.kind === 'choose' ? { ...line, ...mix(`${exercise.id}-${i}`, line.options, line.correctIndex) } : line,
        ),
      };
    case 'story':
    case 'video':
    case 'podcast':
      return {
        ...exercise,
        questions: exercise.questions.map((q, i) => ({ ...q, ...mix(`${exercise.id}-q${i}`, q.options, q.correctIndex) })),
      };
    default:
      return exercise;
  }
}

// שומרים את השיעור המעורבב, כדי שכל קריאה תחזיר בדיוק את אותו אובייקט
const cache = new Map<LessonContent, LessonContent>();

export function shuffleLesson(lesson: LessonContent): LessonContent {
  let mixed = cache.get(lesson);
  if (!mixed) {
    mixed = { ...lesson, exercises: lesson.exercises.map(shuffleExercise) };
    cache.set(lesson, mixed);
  }
  return mixed;
}
