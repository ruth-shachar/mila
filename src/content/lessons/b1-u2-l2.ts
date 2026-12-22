import type { LessonContent } from '../types';

// B1 · יחידה 2 · שיעור 2: להתנצל ולפתור
// בסיפור: לקוחה מקבלת הזמנה לא נכונה, ונועה צריכה לסדר את זה.
export const lesson: LessonContent = {
  id: 'b1-u2-l2',
  title: 'להתנצל ולפתור',
  subtitle: "I'm sorry for… · Shall I…? · I'll…",
  tip: {
    title: 'מתנצלים ומציעים פתרון',
    points: [
      { text: 'מתנצלים על משהו: sorry for + ing, או sorry about + שם:', example: "I'm sorry for keeping you waiting." },
      { text: 'מציעים לעזור: Shall I…? (שאעשה…?)', example: 'Shall I make you a new one?' },
      { text: "מבטיחים פתרון מיד: I'll…", example: "I'll fix it right away." },
      { text: 'מרגיעים: Don\'t worry / No problem / It happens.', example: "Don't worry, it happens." },
    ],
    examples: [
      { en: "I'm so sorry about that.", he: 'אני מאוד מצטער/ת על זה.' },
      { en: 'Shall I call the manager?', he: 'שאקרא למנהלת?' },
      { en: "I'll bring you a new one.", he: 'אביא לך חדש.' },
    ],
  },
  exercises: [
    {
      type: 'video',
      id: 'b1-u2-l2-e1',
      prompt: 'צפו בסרטון וענו על השאלות',
      title: 'The wrong order',
      place: '🧾',
      props: ['☕', '🍰', '🧾'],
      lines: [
        { speaker: 'Customer', text: "Excuse me, I ordered tea, but this is coffee.", translation: 'סליחה, הזמנתי תה, אבל זה קפה.', show: '🍵❌☕' },
        { speaker: 'Noa', text: "Oh, I'm so sorry about that! Shall I make you a fresh tea?", translation: 'אוי, אני מאוד מצטערת על זה! שאכין לך תה טרי?' },
        { speaker: 'Customer', text: "Yes, please. I'm in a bit of a hurry.", translation: 'כן, בבקשה. אני קצת ממהר.', show: '⏱️' },
        { speaker: 'Noa', text: "I'll bring it right away. And I'm sorry for the wait.", translation: 'אביא אותו מיד. וסליחה על ההמתנה.', show: '🍵' },
        { speaker: 'Customer', text: "No problem. It happens.", translation: 'אין בעיה. זה קורה.', show: '🙂' },
      ],
      questions: [
        { question: 'מה הלקוח הזמין?', options: ['קפה', 'תה', 'עוגה'], correctIndex: 1 },
        { question: 'מה נועה מציעה?', options: ['להכין תה טרי', 'להחזיר כסף', 'לקרוא לקייט'], correctIndex: 0 },
      ],
    },
    {
      type: 'match',
      id: 'b1-u2-l2-e2',
      prompt: 'התאימו כל ביטוי לתרגום שלו',
      pairs: [
        { en: 'right away', he: 'מיד' },
        { en: 'in a hurry', he: 'ממהר' },
        { en: 'it happens', he: 'זה קורה' },
        { en: 'fix', he: 'לתקן' },
        { en: 'wait', he: 'המתנה, לחכות' },
      ],
    },
    {
      type: 'fill',
      id: 'b1-u2-l2-e3',
      prompt: 'השלימו את המשפט',
      sentence: "I'm sorry for ___ you waiting.",
      translation: 'סליחה שגרמתי לך לחכות.',
      options: ['keep', 'keeping', 'kept'],
      correctIndex: 1,
      explanation: 'sorry for + פועל עם ing.',
    },
    {
      type: 'fill',
      id: 'b1-u2-l2-e4',
      prompt: 'השלימו את המשפט',
      sentence: '___ I call the manager?',
      translation: 'שאקרא למנהלת?',
      options: ['Shall', 'Will', 'Do'],
      correctIndex: 0,
      explanation: 'הצעה לעזור: Shall I…?',
    },
    {
      type: 'dialogue',
      id: 'b1-u2-l2-e5',
      prompt: 'את/ה נועה. בחרו מה לענות',
      scene: '🍰 לקוחה עם עוגה לא נכונה',
      lines: [
        { kind: 'say', speaker: 'Customer', text: 'Sorry, this is carrot cake. I asked for chocolate.', translation: 'סליחה, זו עוגת גזר. ביקשתי שוקולד.' },
        { kind: 'choose', options: ["I'm so sorry! I'll change it right away.", 'It is not my problem.', 'Carrot is better.'], correctIndex: 0 },
        { kind: 'say', speaker: 'Customer', text: 'Thank you. Is there any chocolate cake left?', translation: 'תודה. נשארה עוגת שוקולד?' },
        { kind: 'choose', options: ['Yes. Shall I bring you a big piece?', 'Yes. You shall bring.', 'No chocolate never.'], correctIndex: 0 },
        { kind: 'say', speaker: 'Customer', text: "Perfect, you're very kind.", translation: 'מושלם, את מאוד נחמדה.' },
      ],
    },
    {
      type: 'order',
      id: 'b1-u2-l2-e6',
      prompt: 'בנו את המשפט באנגלית',
      sentence: 'אני אתקן את זה מיד.',
      answer: ["I'll", 'fix', 'it', 'right', 'away.'],
      extras: ['shall'],
    },
    {
      type: 'speak',
      id: 'b1-u2-l2-e7',
      prompt: 'הקריאו את המשפט בקול',
      sentence: "I'm so sorry about that. Shall I make you a new one?",
      translation: 'אני מאוד מצטער/ת על זה. שאכין לך חדש?',
    },
  ],
};
