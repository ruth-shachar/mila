import type { Exercise, LessonContent, UnitContent } from './types';

// מבחן סוף יחידה: 10 שאלות מכל השיעורים ביחידה, בלי הסברים באמצע.
// עוברים עם 80% ומעלה. כשעוברים את כל המבחנים ברמה, מקבלים תעודה.
export const TEST_PASS = 0.8;
const TEST_SIZE = 10;
const TEST_TYPES = ['choice', 'fill', 'listen', 'order', 'picture', 'match'];

export const testIdFor = (unitId: string) => `test-${unitId}`;
export const isTestId = (id: string) => id.startsWith('test-');

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildUnitTest(unit: UnitContent): LessonContent {
  const id = testIdFor(unit.id);
  // שאלות מכל השיעורים, מפוזרות: קודם לוקחים מכל שיעור, אחר כך משלימים
  const perLesson = unit.lessons.map((l) => shuffle(l.exercises.filter((e) => TEST_TYPES.includes(e.type))));
  const picked: Exercise[] = [];
  for (let round = 0; picked.length < TEST_SIZE && round < 10; round++) {
    for (const pool of perLesson) {
      if (pool[round] && picked.length < TEST_SIZE) picked.push(pool[round]);
    }
  }
  return {
    id,
    title: `מבחן: ${unit.title}`,
    subtitle: `${TEST_SIZE} שאלות · עוברים עם 80%`,
    exercises: shuffle(picked).map((e, i) => ({ ...e, id: `${id}-q${i + 1}` })),
  };
}
