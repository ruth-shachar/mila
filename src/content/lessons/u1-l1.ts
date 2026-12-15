import type { LessonContent } from '../types';

// יחידה 1, שיעור 1: שלום!
export const lesson: LessonContent = {
  id: 'u1-l1',
  title: 'שלום!',
  subtitle: 'Hello, Goodbye, Thank you',
  exercises: [
    {
      type: 'choice',
      id: 'u1-l1-e1',
      prompt: 'איך אומרים באנגלית?',
      word: 'שלום',
      options: ['Thank you', 'Hello', 'Goodbye', 'Please'],
      correctIndex: 1,
    },
    {
      type: 'choice',
      id: 'u1-l1-e2',
      prompt: 'איך אומרים באנגלית?',
      word: 'להתראות',
      options: ['Goodbye', 'Hello', 'Sorry', 'Yes'],
      correctIndex: 0,
    },
    {
      type: 'choice',
      id: 'u1-l1-e3',
      prompt: 'מה הפירוש בעברית?',
      word: 'Thank you',
      options: ['בבקשה', 'סליחה', 'תודה', 'שלום'],
      correctIndex: 2,
    },
    {
      type: 'choice',
      id: 'u1-l1-e4',
      prompt: 'איך אומרים באנגלית?',
      word: 'בבקשה',
      options: ['Sorry', 'Thank you', 'No', 'Please'],
      correctIndex: 3,
    },
    {
      type: 'match',
      id: 'u1-l1-e5',
      prompt: 'התאימו כל מילה לתרגום שלה',
      pairs: [
        { en: 'Hello', he: 'שלום' },
        { en: 'Goodbye', he: 'להתראות' },
        { en: 'Thank you', he: 'תודה' },
        { en: 'Please', he: 'בבקשה' },
      ],
    },
  ],
};
