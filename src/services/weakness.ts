import { allGrammar, grammarByLevel } from '../content/grammar';
import { LEVELS, type Exercise, type LessonContent, type Level } from '../content/types';
import type { LearnerData } from './progress';

// "הנקודות החלשות שלי": סופרים תשובות נכונות ושגויות לכל נושא דקדוק,
// ומוצאים את הנושאים שהכי קשים, כדי לתרגל בדיוק אותם.

export type TopicStat = { right: number; wrong: number };

const MIN_ANSWERS = 3; // מאיזו כמות תשובות אפשר לשפוט נושא
const WEAK_BELOW = 0.75; // נושא "חלש" = פחות מ-75% הצלחה

// מאיזה נושא דקדוק התרגיל (למשל g-a1-be-e3 → g-a1-be). לא דקדוק → undefined
export function grammarTopicOf(exerciseId: string): string | undefined {
  return exerciseId.match(/^(g-.+?)-e\d+/)?.[1];
}

// מעדכנים את הספירה של הנושא אחרי תשובה
export function recordTopicAnswer(data: LearnerData, exercise: Exercise, correct: boolean): LearnerData {
  const topic = grammarTopicOf(exercise.id);
  if (!topic) return data;
  const stat = data.topicStats[topic] ?? { right: 0, wrong: 0 };
  const next = correct ? { ...stat, right: stat.right + 1 } : { ...stat, wrong: stat.wrong + 1 };
  return { ...data, topicStats: { ...data.topicStats, [topic]: next } };
}

export type WeakTopic = { topic: LessonContent; level: Level; accuracy: number; answers: number };

const levelOfTopic = (id: string): Level =>
  LEVELS.find((l) => grammarByLevel[l].some((t) => t.id === id)) ?? 'A1';

// כל הנושאים שענו בהם מספיק, מהחלש לחזק
export function topicResults(data: LearnerData): WeakTopic[] {
  return allGrammar
    .map((topic) => {
      const s = data.topicStats[topic.id];
      const answers = s ? s.right + s.wrong : 0;
      return { topic, level: levelOfTopic(topic.id), answers, accuracy: answers ? s.right / answers : 1 };
    })
    .filter((t) => t.answers >= MIN_ANSWERS)
    .sort((a, b) => a.accuracy - b.accuracy);
}

export const weakTopics = (data: LearnerData) => topicResults(data).filter((t) => t.accuracy < WEAK_BELOW);

const shuffle = <T,>(items: T[]) => {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

let counter = 0;

// סבב ממוקד: 10 תרגילים מהנושאים החלשים (קודם החלשים ביותר)
export function buildWeakPractice(data: LearnerData): LessonContent | undefined {
  const weak = weakTopics(data).slice(0, 3);
  if (!weak.length) return undefined;
  const questions = (t: LessonContent) =>
    shuffle(t.exercises.filter((e) => e.type === 'fill' || e.type === 'choice' || e.type === 'write'));
  // מחלקים את 10 התרגילים בין הנושאים, יותר לנושא החלש ביותר
  const shares = weak.length === 1 ? [10] : weak.length === 2 ? [6, 4] : [4, 3, 3];
  const picked = weak.flatMap((w, i) => questions(w.topic).slice(0, shares[i]));
  const exercises = shuffle(picked).map((e) => ({ ...e, id: `${e.id}-w${Date.now()}-${counter++}` }));
  return { id: 'weak-practice', title: 'תרגול ממוקד', subtitle: '', exercises };
}
