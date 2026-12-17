import type { LessonContent } from '../types';

// A1 · יחידה 3 · שיעור 5: אופים עוגה
// בסיפור: נועה וסאם אופים עם סבתא רות. שיעור סיכום של היחידה.
export const lesson: LessonContent = {
  id: 'a1-u3-l5',
  title: 'אופים עם סבתא',
  subtitle: 'סיכום: there is, in/on, like, can',
  tip: {
    title: 'סיכום היחידה',
    points: [
      { text: 'יש במקום:', example: 'There is flour in the kitchen.' },
      { text: 'איפה:', example: 'The eggs are on the table.' },
      { text: 'אוהבים:', example: "I like cake. Leo doesn't like the mixer!" },
      { text: 'יכולים:', example: 'Can you help me?' },
    ],
    examples: [
      { en: 'There are three eggs.', he: 'יש שלוש ביצים.' },
      { en: 'The sugar is next to the milk.', he: 'הסוכר ליד החלב.' },
      { en: 'We can make a cake!', he: 'אנחנו יכולים להכין עוגה!' },
    ],
  },
  exercises: [
    {
      type: 'video',
      id: 'a1-u3-l5-e1',
      prompt: 'צפו בסרטון וענו על השאלות',
      title: 'Baking with Grandma',
      place: '🧁',
      props: ['🥚', '🥛', '🧈'],
      lines: [
        { speaker: 'Grandma Ruth', text: "Let's make a cake! Can you help me?", translation: 'בואו נכין עוגה! אתם יכולים לעזור לי?', show: '🎂' },
        { speaker: 'Noa', text: 'Yes! Where are the eggs?', translation: 'כן! איפה הביצים?' },
        { speaker: 'Grandma Ruth', text: 'They are on the table. There are three eggs.', translation: 'הן על השולחן. יש שלוש ביצים.', show: '🥚🥚🥚' },
        { speaker: 'Sam', text: 'And the chocolate?', translation: 'והשוקולד?', show: '🍫' },
        { speaker: 'Grandma Ruth', text: "It's in the cupboard. Sam, don't eat it!", translation: 'הוא בארון. סאם, אל תאכל אותו!' },
        { speaker: 'Sam', text: 'I like chocolate too much!', translation: 'אני אוהב שוקולד יותר מדי!', show: '😋🍫' },
        { speaker: 'Noa', text: 'The cake is ready!', translation: 'העוגה מוכנה!', show: '🎂✨' },
      ],
      questions: [
        { question: 'כמה ביצים יש?', options: ['שתיים', 'שלוש', 'ארבע'], correctIndex: 1 },
        { question: 'איפה השוקולד?', options: ['על השולחן', 'בארון', 'מתחת לליאו'], correctIndex: 1 },
      ],
    },
    {
      type: 'story',
      id: 'a1-u3-l5-e2',
      prompt: 'קראו או הקשיבו, וענו על השאלות',
      title: 'A cake for everyone',
      text: "There is a big kitchen in Grandma Ruth's house. Today Noa and Sam can help her. There are eggs, milk and chocolate on the table. Sam likes chocolate, so he eats a little. Leo doesn't like the mixer. It is very loud! He is under the table.",
      translation: 'יש מטבח גדול בבית של סבתא רות. היום נועה וסאם יכולים לעזור לה. יש ביצים, חלב ושוקולד על השולחן. סאם אוהב שוקולד, אז הוא אוכל קצת. ליאו לא אוהב את המיקסר. הוא רועש מאוד! הוא מתחת לשולחן.',
      questions: [
        { question: 'מה יש על השולחן?', options: ['ביצים, חלב ושוקולד', 'דג ומרק', 'ספרים'], correctIndex: 0 },
        { question: 'למה ליאו מתחת לשולחן?', options: ['הוא רעב', 'המיקסר רועש', 'הוא ישן'], correctIndex: 1 },
      ],
    },
    {
      type: 'fill',
      id: 'a1-u3-l5-e3',
      prompt: 'השלימו את המשפט',
      sentence: 'There ___ three eggs on the table.',
      translation: 'יש שלוש ביצים על השולחן.',
      options: ['is', 'are', 'can'],
      correctIndex: 1,
      explanation: 'שלוש ביצים (יותר מאחת), אז There are.',
    },
    {
      type: 'fill',
      id: 'a1-u3-l5-e4',
      prompt: 'השלימו את המשפט',
      sentence: 'Leo is ___ the table.',
      translation: 'ליאו מתחת לשולחן.',
      options: ['on', 'under', 'in'],
      correctIndex: 1,
      explanation: '"מתחת" = under.',
    },
    {
      type: 'picture',
      id: 'a1-u3-l5-e5',
      prompt: 'מה רואים בתמונה?',
      emoji: '🥚',
      options: ['egg', 'milk', 'sugar', 'cake'],
      correctIndex: 0,
    },
    {
      type: 'order',
      id: 'a1-u3-l5-e6',
      prompt: 'בנו את המשפט באנגלית',
      sentence: 'אנחנו יכולים להכין עוגה!',
      answer: ['We', 'can', 'make', 'a', 'cake!'],
      extras: ['to'],
    },
    {
      type: 'choice',
      id: 'a1-u3-l5-e7',
      prompt: 'איך אומרים באנגלית?',
      word: 'סאם אוהב שוקולד.',
      options: ['Sam like chocolate.', 'Sam likes chocolate.', 'Sam is like chocolate.', 'Sam can chocolate.'],
      correctIndex: 1,
    },
    {
      type: 'speak',
      id: 'a1-u3-l5-e8',
      prompt: 'הקריאו את המשפט בקול',
      sentence: 'We can make a cake!',
      translation: 'אנחנו יכולים להכין עוגה!',
    },
  ],
};
