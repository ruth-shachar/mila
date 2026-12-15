import type { LessonContent } from '../types';

// A2 · יחידה 1 · שיעור 4: חזרה. השבוע הראשון של נועה בבית הספר.
export const lesson: LessonContent = {
  id: 'a2-u1-l4',
  title: 'השבוע הראשון',
  subtitle: 'חזרה על היחידה: סיפור ושיחה',
  exercises: [
    {
      type: 'story',
      id: 'a2-u1-l4-e1',
      prompt: 'קראו או הקשיבו, וענו על השאלות',
      title: "Grandma Ruth's diary",
      text: "Monday. Noa started school today. She was nervous, but Sam helped her. In the evening, she came here for dinner. She didn't like my fish soup, but she ate three pieces of my apple cake! Leo slept on her bag again. I think he loves her.",
      translation: 'יום שני. נועה התחילה היום את בית הספר. היא הייתה לחוצה, אבל סאם עזר לה. בערב היא באה לכאן לארוחת ערב. היא לא אהבה את מרק הדגים שלי, אבל היא אכלה שלוש חתיכות מעוגת התפוחים שלי! ליאו שוב ישן על התיק שלה. אני חושבת שהוא אוהב אותה.',
      questions: [
        { question: 'איך נועה הרגישה ביום הראשון?', options: ['כועסת', 'לחוצה', 'עייפה'], correctIndex: 1 },
        { question: 'מה נועה לא אהבה?', options: ['את מרק הדגים', 'את עוגת התפוחים', 'את ליאו'], correctIndex: 0 },
        { question: 'איפה ליאו ישן?', options: ['במיטה', 'בגינה', 'על התיק של נועה'], correctIndex: 2 },
      ],
    },
    {
      type: 'dialogue',
      id: 'a2-u1-l4-e2',
      prompt: 'את/ה נועה. בחרו מה לענות',
      scene: '📱 שיחת וידאו עם אמא בישראל',
      lines: [
        { kind: 'say', speaker: 'Mom', text: 'Hi, sweetie! How was your first week?', translation: 'היי, מתוקה! איך היה השבוע הראשון?' },
        { kind: 'choose', options: ['It is great yesterday!', 'It were great!', 'It was great!'], correctIndex: 2 },
        { kind: 'say', speaker: 'Mom', text: 'What did you do?', translation: 'מה עשית?' },
        { kind: 'choose', options: ['I goed to school.', 'I went to school and I made new friends.', 'I go to school and I make friends yesterday.'], correctIndex: 1 },
        { kind: 'say', speaker: 'Mom', text: "I'm so proud of you!", translation: 'אני כל כך גאה בך!' },
      ],
    },
    {
      type: 'fill',
      id: 'a2-u1-l4-e3',
      prompt: 'השלימו את המשפט',
      sentence: 'She ___ nervous on the first day.',
      translation: 'היא הייתה לחוצה ביום הראשון.',
      options: ['was', 'were', 'is'],
      correctIndex: 0,
      explanation: 'העבר של is הוא was, והעבר של are הוא were. she = was.',
    },
    {
      type: 'match',
      id: 'a2-u1-l4-e4',
      prompt: 'חזרה: התאימו כל מילה לתרגום שלה',
      pairs: [
        { en: 'yesterday', he: 'אתמול' },
        { en: 'always', he: 'תמיד' },
        { en: 'never', he: 'אף פעם' },
        { en: 'woke up', he: 'התעוררתי' },
        { en: 'every day', he: 'כל יום' },
      ],
    },
    {
      type: 'listen',
      id: 'a2-u1-l4-e5',
      prompt: 'הקשיבו ובחרו מה שמעתם',
      audio: 'How was your day?',
      options: ['How is your day?', 'Who was your day?', 'How was your day?'],
      correctIndex: 2,
    },
    {
      type: 'order',
      id: 'a2-u1-l4-e6',
      prompt: 'בנו את המשפט באנגלית',
      sentence: 'לא הלכתי לבית הספר.',
      answer: ['I', "didn't", 'go', 'to', 'school.'],
      extras: ['went'],
    },
    {
      type: 'speak',
      id: 'a2-u1-l4-e7',
      prompt: 'הקריאו את המשפט בקול',
      sentence: 'How was your day?',
      translation: 'איך היה היום שלך?',
    },
  ],
};
