import type { LessonContent } from '../types';

// יחידה 1, שיעור 2: מי אני
export const lesson: LessonContent = {
  id: 'u1-l2',
  title: 'מי אני',
  subtitle: 'My name is, I am from',
  exercises: [
    {
      type: 'choice',
      id: 'u1-l2-e1',
      prompt: 'איך אומרים באנגלית?',
      word: 'קוראים לי…',
      options: ['My name is…', 'I am from…', 'Nice to meet you', 'How are you?'],
      correctIndex: 0,
    },
    {
      type: 'choice',
      id: 'u1-l2-e2',
      prompt: 'מה הפירוש בעברית?',
      word: 'I am from Israel',
      options: ['אני גר בישראל', 'אני מישראל', 'אני אוהב את ישראל', 'אני נוסע לישראל'],
      correctIndex: 1,
    },
    {
      type: 'choice',
      id: 'u1-l2-e3',
      prompt: 'איך אומרים באנגלית?',
      word: 'נעים להכיר',
      options: ['See you later', 'Good morning', 'Nice to meet you', 'Thank you'],
      correctIndex: 2,
    },
    {
      type: 'choice',
      id: 'u1-l2-e4',
      prompt: 'מה הפירוש בעברית?',
      word: 'How are you?',
      options: ['מי אתה?', 'מאיפה אתה?', 'בן כמה אתה?', 'מה שלומך?'],
      correctIndex: 3,
    },
    {
      type: 'order',
      id: 'u1-l2-e5',
      prompt: 'בנו את המשפט באנגלית',
      sentence: 'קוראים לי דנה',
      answer: ['My', 'name', 'is', 'Dana'],
      extras: ['am'],
    },
  ],
};
