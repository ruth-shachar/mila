import type { LessonContent } from '../types';

// A1 · יחידה 3 · שיעור 1: הבית של סבתא
// בסיפור: סבתא רות עושה לנועה סיור בבית הישן והמלא שלה.
export const lesson: LessonContent = {
  id: 'a1-u3-l1',
  title: 'הבית של סבתא',
  subtitle: 'There is… · There are…',
  tip: {
    title: 'יש בבית: There is / There are',
    points: [
      { text: 'כשאומרים "יש" על משהו שנמצא במקום, אומרים There is (לדבר אחד):', example: 'There is a sofa in the room.' },
      { text: 'ולכמה דברים אומרים There are:', example: 'There are two cats in the garden.' },
      { text: 'שימו לב: "יש לי" זה I have (כמו ביחידה הקודמת). "יש בחדר" זה There is.', example: 'I have a cat. · There is a cat in the kitchen.' },
    ],
    examples: [
      { en: 'There is a big kitchen.', he: 'יש מטבח גדול.' },
      { en: 'There are three bedrooms.', he: 'יש שלושה חדרי שינה.' },
      { en: 'There is a cat on the sofa!', he: 'יש חתול על הספה!' },
    ],
  },
  exercises: [
    {
      type: 'video',
      id: 'a1-u3-l1-e1',
      prompt: 'צפו בסרטון וענו על השאלות',
      title: "Grandma Ruth's house",
      place: '🏠',
      props: ['🛋️', '📚', '🕰️'],
      lines: [
        { speaker: 'Grandma Ruth', text: 'Welcome to my house, Noa!', translation: 'ברוכה הבאה לבית שלי, נועה!' },
        { speaker: 'Grandma Ruth', text: 'This is the living room. There is a big sofa.', translation: 'זה הסלון. יש ספה גדולה.', show: '🛋️' },
        { speaker: 'Noa', text: 'There are so many books!', translation: 'יש כל כך הרבה ספרים!', show: '📚' },
        { speaker: 'Grandma Ruth', text: 'Yes, I love books. And this is the kitchen.', translation: 'כן, אני אוהבת ספרים. וזה המטבח.', show: '🍳' },
        { speaker: 'Sam', text: 'There is cake in the kitchen!', translation: 'יש עוגה במטבח!', show: '🍰' },
        { speaker: 'Grandma Ruth', text: 'Sam! Not now!', translation: 'סאם! לא עכשיו!' },
      ],
      questions: [
        { question: 'מה יש בסלון?', options: ['ספה גדולה', 'מיטה', 'מקרר'], correctIndex: 0 },
        { question: 'מה סאם מוצא במטבח?', options: ['ספר', 'עוגה', 'את ליאו'], correctIndex: 1 },
      ],
    },
    {
      type: 'match',
      id: 'a1-u3-l1-e2',
      prompt: 'התאימו כל מילה לתרגום שלה',
      pairs: [
        { en: 'living room', he: 'סלון' },
        { en: 'kitchen', he: 'מטבח' },
        { en: 'bedroom', he: 'חדר שינה' },
        { en: 'bathroom', he: 'חדר אמבטיה' },
        { en: 'garden', he: 'גינה' },
      ],
    },
    {
      type: 'fill',
      id: 'a1-u3-l1-e3',
      prompt: 'השלימו את המשפט',
      sentence: 'There ___ a big sofa in the living room.',
      translation: 'יש ספה גדולה בסלון.',
      options: ['is', 'are', 'have'],
      correctIndex: 0,
      explanation: 'ספה אחת, אז There is.',
    },
    {
      type: 'fill',
      id: 'a1-u3-l1-e4',
      prompt: 'השלימו את המשפט',
      sentence: 'There ___ three bedrooms upstairs.',
      translation: 'יש שלושה חדרי שינה למעלה.',
      options: ['is', 'are', 'has'],
      correctIndex: 1,
      explanation: 'שלושה חדרים (יותר מאחד), אז There are.',
    },
    {
      type: 'choice',
      id: 'a1-u3-l1-e5',
      prompt: 'איך אומרים באנגלית?',
      word: 'יש חתול במטבח.',
      options: ['I have a cat in the kitchen.', 'There is a cat in the kitchen.', 'There are a cat in the kitchen.', 'Is there cat kitchen.'],
      correctIndex: 1,
    },
    {
      type: 'order',
      id: 'a1-u3-l1-e6',
      prompt: 'בנו את המשפט באנגלית',
      sentence: 'יש הרבה ספרים בסלון.',
      answer: ['There', 'are', 'many', 'books', 'in', 'the', 'living', 'room.'],
      extras: ['is'],
    },
    {
      type: 'listen',
      id: 'a1-u3-l1-e7',
      prompt: 'הקשיבו ובחרו מה שמעתם',
      audio: 'There is a garden.',
      options: ['There is a garden.', 'There is a kitchen.', 'There are gardens.'],
      correctIndex: 0,
    },
    {
      type: 'speak',
      id: 'a1-u3-l1-e8',
      prompt: 'הקריאו את המשפט בקול',
      sentence: 'There is a big kitchen.',
      translation: 'יש מטבח גדול.',
    },
  ],
};
