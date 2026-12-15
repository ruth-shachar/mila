import type { LessonContent } from '../types';

// A1 · יחידה 1 · שיעור 5: חזרה. היום הראשון של נועה בלונדון.
export const lesson: LessonContent = {
  id: 'u1-l5',
  title: 'יום ראשון בלונדון',
  subtitle: 'חזרה על היחידה: סיפור ושיחה',
  exercises: [
    {
      type: 'story',
      id: 'u1-l5-e1',
      prompt: 'קראו או הקשיבו, וענו על השאלות',
      title: "Noa's first day",
      text: "Hello! I'm Noa. I'm sixteen and I'm from Israel. Today is my first day in London. My new neighbor is Sam. He is very funny. Sam's grandma, Ruth, makes tea and cake. And Leo, the black and white cat, sits on my bag!",
      translation: 'שלום! אני נועה. אני בת שש-עשרה ואני מישראל. היום הוא היום הראשון שלי בלונדון. השכן החדש שלי הוא סאם. הוא מאוד מצחיק. סבתא של סאם, רות, מכינה תה ועוגה. וליאו, החתול השחור-לבן, יושב על התיק שלי!',
      questions: [
        { question: 'מאיפה נועה?', options: ['London', 'Israel', 'Ruth'], correctIndex: 1 },
        { question: 'מי השכן של נועה?', options: ['Sam', 'Leo', 'Ruth'], correctIndex: 0 },
        { question: 'מה ליאו עושה?', options: ['אוכל עוגה', 'שותה תה', 'יושב על התיק'], correctIndex: 2 },
      ],
    },
    {
      type: 'dialogue',
      id: 'u1-l5-e2',
      prompt: 'את/ה נועה. בחרו מה לענות',
      scene: '☕ תה אצל סבתא רות',
      lines: [
        { kind: 'say', speaker: 'Grandma Ruth', text: 'Tea, Noa?', translation: 'תה, נועה?' },
        { kind: 'choose', options: ["Yes, I'm tea.", 'Yes, please!', 'Yes, goodbye!'], correctIndex: 1 },
        { kind: 'say', speaker: 'Grandma Ruth', text: 'And cake?', translation: 'ועוגה?' },
        { kind: 'choose', options: ['No, thank you.', 'No, hello.', 'No, I am cake.'], correctIndex: 0 },
        { kind: 'say', speaker: 'Sam', text: 'More cake for me!', translation: 'יותר עוגה בשבילי!' },
      ],
    },
    {
      type: 'fill',
      id: 'u1-l5-e3',
      prompt: 'השלימו את המשפט',
      sentence: 'Sam ___ very funny.',
      translation: 'סאם מאוד מצחיק.',
      options: ['am', 'is', 'are'],
      correctIndex: 1,
      explanation: 'Sam הוא אדם אחד (he), ולכן is.',
    },
    {
      type: 'listen',
      id: 'u1-l5-e4',
      prompt: 'הקשיבו ובחרו מה שמעתם',
      audio: 'Welcome to London',
      options: ['Welcome to Lisbon', 'Welcome to London', 'Hello from London'],
      correctIndex: 1,
    },
    {
      type: 'order',
      id: 'u1-l5-e5',
      prompt: 'בנו את המשפט באנגלית',
      sentence: 'נעים להכיר!',
      answer: ['Nice', 'to', 'meet', 'you!'],
      extras: ['me'],
    },
    {
      type: 'match',
      id: 'u1-l5-e6',
      prompt: 'חזרה: התאימו כל מילה לתרגום שלה',
      pairs: [
        { en: 'Thank you', he: 'תודה' },
        { en: 'red', he: 'אדום' },
        { en: 'seven', he: 'שבע' },
        { en: 'Goodbye', he: 'להתראות' },
      ],
    },
    {
      type: 'speak',
      id: 'u1-l5-e7',
      prompt: 'הקריאו את המשפט בקול',
      sentence: 'Welcome to London!',
      translation: 'ברוכים הבאים ללונדון!',
    },
  ],
};
