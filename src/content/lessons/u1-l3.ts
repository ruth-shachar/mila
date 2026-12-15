import type { LessonContent } from '../types';

// יחידה 1, שיעור 3: מספרים 1–10
export const lesson: LessonContent = {
  id: 'u1-l3',
  title: 'מספרים 1–10',
  subtitle: 'one, two, three…',
  exercises: [
    {
      type: 'choice',
      id: 'u1-l3-e1',
      prompt: 'איך אומרים באנגלית?',
      word: '3',
      options: ['two', 'three', 'tree', 'ten'],
      correctIndex: 1,
    },
    {
      type: 'choice',
      id: 'u1-l3-e2',
      prompt: 'איזה מספר זה?',
      word: 'seven',
      options: ['7', '6', '9', '1'],
      correctIndex: 0,
    },
    {
      type: 'choice',
      id: 'u1-l3-e3',
      prompt: 'איך אומרים באנגלית?',
      word: '8',
      options: ['five', 'four', 'eight', 'night'],
      correctIndex: 2,
    },
    {
      type: 'choice',
      id: 'u1-l3-e4',
      prompt: 'איזה מספר זה?',
      word: 'ten',
      options: ['2', '5', '4', '10'],
      correctIndex: 3,
    },
    {
      type: 'choice',
      id: 'u1-l3-e5',
      prompt: 'איך אומרים באנגלית?',
      word: '1',
      options: ['won', 'one', 'on', 'own'],
      correctIndex: 1,
    },
    {
      // three מול tree: הבדל שדוברי עברית מתקשים לשמוע
      type: 'listen',
      id: 'u1-l3-e6',
      prompt: 'הקשיבו ובחרו מה שמעתם',
      audio: 'three',
      options: ['tree', 'free', 'three', 'tea'],
      correctIndex: 2,
    },
    {
      type: 'listen',
      id: 'u1-l3-e7',
      prompt: 'הקשיבו ובחרו מה שמעתם',
      audio: 'five',
      options: ['five', 'fine', 'fire', 'nine'],
      correctIndex: 0,
    },
  ],
};
