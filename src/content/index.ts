import { shuffleExercise, shuffleLesson } from './shuffleAnswers';
import { LEVELS, levelBelow, type Exercise, type Level, type LessonContent, type UnitContent } from './types';
import { allGrammar, grammarFor } from './grammar';
import { pronunciationLessons } from './pronunciation';
import { phrasebookLesson, situations } from './phrasebook';
import { storyLessons } from './stories';
import { podcastLessons } from './podcasts';
import { buildUnitTest, testIdFor } from './tests';
import { bankTopics } from './bank';
import { lessonFacts } from './facts';
import { unit as a1u1 } from './units/a1-u1';
import { unit as a1u2 } from './units/a1-u2';
import { unit as a1u3 } from './units/a1-u3';
import { unit as a1u4 } from './units/a1-u4';
import { unit as a2u1 } from './units/a2-u1';
import { unit as a2u2 } from './units/a2-u2';
import { unit as a2u3 } from './units/a2-u3';
import { unit as b1u1 } from './units/b1-u1';
import { unit as b1u2 } from './units/b1-u2';
import { unit as b1u3 } from './units/b1-u3';
import { unit as b2u1 } from './units/b2-u1';
import { unit as b2u2 } from './units/b2-u2';
import { unit as b2u3 } from './units/b2-u3';
import { unit as c1u1 } from './units/c1-u1';
import { unit as c1u2 } from './units/c1-u2';
import { unit as c1u3 } from './units/c1-u3';

// "ספרייה" של כל התוכן: רמות ← יחידות ← שיעורים ← תרגילים.
// יחידה חדשה = קובץ חדש בתיקייה units + שורה אחת כאן (לפי הסדר).
// שיעור חדש = קובץ חדש בתיקייה lessons + להוסיף אותו לקובץ היחידה שלו.
// מוסיף לכל שיעור בסיפור שלבי לימוד בין השאלות, כדי שהשיעור לא יהיה רק שאלות:
// כרטיסי מילים חדשות (לפני התרגול), "הידעת?" באמצע, ותזכורת של הכלל לקראת הסוף.
const emojiByWord = new Map(
  bankTopics.flatMap((t) => t.words.filter((w) => w[2]).map(([en, , emoji]) => [en.toLowerCase(), emoji as string])),
);

function withTeaching(lesson: LessonContent): LessonContent {
  const steps: Exercise[] = [...lesson.exercises];
  // 1. כרטיסי מילים: מהמילים של תרגיל ההתאמה, אחרי הסרטון
  const match = steps.find((e) => e.type === 'match');
  if (match && match.type === 'match') {
    const at = steps[0]?.type === 'video' ? 1 : 0;
    steps.splice(at, 0, {
      type: 'words',
      id: `${lesson.id}-words`,
      title: 'המילים של השיעור',
      words: match.pairs.map((p) => ({ ...p, emoji: emojiByWord.get(p.en.toLowerCase()) })),
    });
  }
  // 2. הידעת? באמצע השיעור
  const fact = lessonFacts[lesson.id];
  if (fact) steps.splice(Math.ceil(steps.length / 2), 0, { type: 'fact', id: `${lesson.id}-fact`, ...fact });
  // 3. תזכורת של הכלל, בערך בשני שלישים של השיעור
  const tip = lesson.tip;
  const last = tip?.points[tip.points.length - 1];
  if (tip && last && tip.points.length > 1) {
    steps.splice(Math.ceil((steps.length * 2) / 3), 0, {
      type: 'learn',
      id: `${lesson.id}-recap`,
      title: `תזכורת: ${tip.title}`,
      emoji: '🔁',
      text: last.text,
      example: last.example,
      examples: tip.examples?.slice(0, 2),
    });
  }
  return { ...lesson, exercises: steps };
}

export const units: UnitContent[] = [a1u1, a1u2, a1u3, a1u4, a2u1, a2u2, a2u3, b1u1, b1u2, b1u3, b2u1, b2u2, b2u3, c1u1, c1u2, c1u3].map((u) => ({
  ...u,
  lessons: u.lessons.map(withTeaching),
}));

// מחזיר יחידה לפי המזהה שלה
// השיעור הבא במסלול אחרי שיעור מסוים: הבא באותה יחידה, או נושא הדקדוק הבא באותה רמה.
// בסוף יחידה (או בסוף נושאי הדקדוק של הרמה) אין "הבא", וחוזרים למסלול.
export function nextLessonAfter(lessonId: string): { id: string; title: string } | undefined {
  for (const unit of units) {
    const i = unit.lessons.findIndex((l) => l.id === lessonId);
    if (i >= 0) {
      const next = unit.lessons[i + 1];
      return next && getLesson(next.id) ? { id: next.id, title: next.title } : undefined;
    }
  }
  for (const level of LEVELS) {
    const topics = grammarFor(level);
    const i = topics.findIndex((t) => t.id === lessonId);
    if (i >= 0) {
      const next = topics[i + 1];
      return next ? { id: next.id, title: next.title } : undefined;
    }
  }
  return undefined;
}

export function getUnit(id: string): UnitContent | undefined {
  return units.find((u) => u.id === id);
}

// היחידה הראשונה ברמה מסוימת (לשם מגיעים אחרי מבחן המיון)
export function getFirstUnitOfLevel(level: Level): UnitContent {
  return units.find((u) => u.level === level) ?? units[0];
}

// יחידת הסיפור שבה מתחילים ברמה מסוימת: הראשונה ברמה, ואם עוד אין יחידות ברמה הזו
// (למשל B2), היחידה האחרונה שיש מתחתיה
export function storyUnitFor(level: Level): UnitContent {
  const atLevel = units.find((u) => u.level === level);
  if (atLevel) return atLevel;
  const below = units.filter((u) => levelBelow(u.level, level));
  return below[below.length - 1] ?? units[0];
}

// מחזיר שיעור לפי המזהה שלו, מכל היחידות, או undefined אם עוד לא כתבנו אותו.
// התשובות בכל תרגיל מעורבבות (shuffleAnswers.ts), כדי שהתשובה הנכונה לא תהיה תמיד באותו מקום.
export function getLesson(id: string): LessonContent | undefined {
  for (const unit of units) {
    const lesson = unit.lessons.find((l) => l.id === id);
    if (lesson) return shuffleLesson(lesson);
  }
  // גם נושאי הדקדוק, הסיפורים, ההגייה ומבחני היחידות הם שיעורים
  const other = [...allGrammar, ...extraLessons()].find((l) => l.id === id);
  return other && shuffleLesson(other);
}

// מחזיר תרגיל לפי המזהה שלו, מכל השיעורים (משמש את מסך החזרה)
export function getExercise(id: string): Exercise | undefined {
  for (const lesson of [...units.flatMap((u) => u.lessons), ...allGrammar, ...pronunciationLessons]) {
    const exercise = lesson.exercises.find((e) => e.id === id);
    if (exercise) return shuffleExercise(exercise);
  }
  return undefined;
}

// תרגול לכל מצב בשיחון
const phrasebookLessons: LessonContent[] = situations.map((s) => phrasebookLesson(s.id) as LessonContent);

// מבחן סוף יחידה לכל יחידה (השאלות נבחרות כשהאפליקציה עולה)
// (לרשימה במפה. כשנכנסים למבחן בונים אותו עם seed משלו, ראו buildTestLesson)
export const unitTests: LessonContent[] = units.map((u) => buildUnitTest(u));

// מבחן עם seed מסוים: אותו seed = אותן שאלות באותו סדר (רענון באמצע המבחן לא משנה כלום)
export function buildTestLesson(testId: string, seed: number): LessonContent | undefined {
  const unit = units.find((u) => testIdFor(u.id) === testId);
  return unit && shuffleLesson(buildUnitTest(unit, seed));
}

// שיעורים שלא שייכים ליחידות: סיפורים, הגייה ומבחנים
function extraLessons(): LessonContent[] {
  return [...unitTests, ...storyLessons, ...pronunciationLessons, ...phrasebookLessons, ...podcastLessons];
}
