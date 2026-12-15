import type { LessonContent } from '../types';

// יחידה 1, שיעור 4: נעים להכיר. שיחה ראשונה וסיפור ראשון.
export const lesson: LessonContent = {
  id: 'u1-l4',
  title: 'נעים להכיר',
  subtitle: "שיחה ראשונה, I'm, סיפור קצר",
  tip: {
    title: "I am = I'm",
    body: "בשיחה רגילה באנגלית מחברים מילים וקוצרים אותן. במקום I am אומרים I'm. הגרש (') מסמן שאות נעלמה.",
    examples: [
      { en: "I'm Dana.", he: 'אני דנה.' },
      { en: "I'm from Israel.", he: 'אני מישראל.' },
      { en: "What's your name?", he: 'איך קוראים לך? (What is = What\'s)' },
    ],
  },
  exercises: [
    {
      type: 'dialogue',
      id: 'u1-l4-e1',
      prompt: 'בחרו מה לענות',
      scene: '🎒 יום ראשון בקורס אנגלית',
      lines: [
        { kind: 'say', speaker: 'Tom', text: "Hi! I'm Tom. What's your name?", translation: 'היי! אני טום. איך קוראים לך?' },
        { kind: 'choose', options: ["I'm Dana. Nice to meet you!", "I'm fine, thank you.", 'Goodbye, Tom!'], correctIndex: 0 },
        { kind: 'say', speaker: 'Tom', text: 'Nice to meet you too! Where are you from?', translation: 'נעים להכיר גם לי! מאיפה את/ה?' },
        { kind: 'choose', options: ["I'm ten.", "I'm from Israel.", 'My name is Israel.'], correctIndex: 1 },
        { kind: 'say', speaker: 'Tom', text: "Cool! I'm from London. See you tomorrow!", translation: 'מגניב! אני מלונדון. נתראה מחר!' },
        { kind: 'choose', options: ['Nice to meet you!', "I'm Tom.", 'See you!'], correctIndex: 2 },
      ],
    },
    {
      type: 'fill',
      id: 'u1-l4-e2',
      prompt: 'השלימו את המשפט',
      sentence: '___ from Israel.',
      translation: 'אני מישראל.',
      options: ['I', "I'm", 'Im'],
      correctIndex: 1,
      explanation: "I'm הוא קיצור של I am. בלי am המשפט לא שלם, ובלי הגרש (') זו טעות כתיב.",
    },
    {
      type: 'story',
      id: 'u1-l4-e3',
      prompt: 'קראו או הקשיבו, וענו על השאלות',
      title: 'Hello from Maya',
      text: "Hi! My name is Maya. I'm ten years old. I'm from Haifa, in Israel. I have a dog. His name is Max. Max is black and white. I love Max!",
      translation: 'היי! קוראים לי מאיה. אני בת עשר. אני מחיפה, בישראל. יש לי כלב. קוראים לו מקס. מקס שחור ולבן. אני אוהבת את מקס!',
      questions: [
        { question: 'מאיפה מאיה?', options: ['London', 'Haifa', 'Tel Aviv'], correctIndex: 1 },
        { question: 'איך קוראים לכלב?', options: ['Maya', 'Tom', 'Max'], correctIndex: 2 },
        { question: 'בת כמה מאיה?', options: ['10', '8', '12'], correctIndex: 0 },
      ],
    },
    {
      type: 'order',
      id: 'u1-l4-e4',
      prompt: 'בנו את המשפט באנגלית',
      sentence: 'נעים להכיר',
      answer: ['Nice', 'to', 'meet', 'you'],
      extras: ['me'],
    },
  ],
};
