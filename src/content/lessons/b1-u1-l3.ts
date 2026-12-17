import type { LessonContent } from '../types';

// B1 · יחידה 1 · שיעור 3: עצה מסבתא. if + will, should.
// בסיפור: אחרי יום קשה בעבודה, סבתא רות מספרת לנועה על היום הראשון שלה.
export const lesson: LessonContent = {
  id: 'b1-u1-l3',
  title: 'עצה מסבתא',
  subtitle: 'If you practise, you will…',
  tip: {
    title: 'אם... אז: if ו-will',
    points: [
      { text: 'כשמדברים על מה שיקרה אם משהו אחר יקרה:', example: 'If you practise, you will improve.' },
      {
        text: 'שימו לב: בעברית אומרים "אם תתרגלי" (עתיד). באנגלית, אחרי if באה צורת הווה, בלי will!',
        example: 'If it rains, we will stay at home.',
      },
    ],
    examples: [
      { en: 'If you practise, you will improve.', he: 'אם תתרגל/י, תשתפר/י.' },
      { en: 'If it rains, we will stay at home.', he: 'אם ירד גשם, נישאר בבית.' },
      { en: "If you're tired, you should rest.", he: 'אם את/ה עייף/ה, כדאי לנוח.' },
    ],
  },
  exercises: [
    {
      type: 'video',
      id: 'b1-u1-l3-v1',
      prompt: 'צפו בסרטון וענו על השאלות',
      title: "Grandma's advice",
      place: "🛋️",
      props: ["🫖","🕰️","📚"],
      lines: [
        { speaker: "Noa", text: "Today was hard. I made so many mistakes.", translation: "היום היה קשה. עשיתי כל כך הרבה טעויות.", show: "😓" },
        { speaker: "Grandma Ruth", text: "Everyone makes mistakes on their first day.", translation: "כולם עושים טעויות ביום הראשון." },
        { speaker: "Grandma Ruth", text: "On my first day, I dropped ten cups!", translation: "ביום הראשון שלי, הפלתי עשר כוסות!", show: "☕💥" },
        { speaker: "Noa", text: "Really? What should I do?", translation: "באמת? מה כדאי לי לעשות?" },
        { speaker: "Grandma Ruth", text: "If you practise, you will improve. Be patient.", translation: "אם תתרגלי, תשתפרי. תהיי סבלנית.", show: "🌱" },
      ],
      questions: [
        { question: "מה סבתא רות הפילה ביום הראשון שלה?", options: ["עשר כוסות","עוגה","צלחת אחת"], correctIndex: 0 },
        { question: "מה העצה של סבתא?", options: ["לעזוב את העבודה","לתרגל ולהיות סבלנית","לא לדבר עם לקוחות"], correctIndex: 1 },
      ],
    },
    {
      type: 'fill',
      id: 'b1-u1-l3-e1',
      prompt: 'השלימו את המשפט',
      sentence: 'If you ___ every day, you will get better.',
      translation: 'אם תתרגל/י כל יום, תשתפר/י.',
      options: ['practise', 'will practise', 'practised'],
      correctIndex: 0,
      explanation: 'אחרי if משתמשים בהווה, גם כשמדברים על העתיד. will בא רק בחלק השני.',
    },
    {
      type: 'fill',
      id: 'b1-u1-l3-e2',
      prompt: 'השלימו את המשפט',
      sentence: 'If it rains tomorrow, we ___ stay at home.',
      translation: 'אם ירד גשם מחר, נישאר בבית.',
      options: ['will', 'would', 'are'],
      correctIndex: 0,
      explanation: 'בחלק של התוצאה (מה יקרה) משתמשים ב-will.',
    },
    {
      type: 'story',
      id: 'b1-u1-l3-e3',
      prompt: 'קראו או הקשיבו, וענו על השאלות',
      title: "Grandma Ruth's advice",
      text: "Noa came home tired after a long Saturday at the café. A customer had shouted at her, and she had dropped two cups. \"Maybe I'm not good at this job,\" she said. Grandma Ruth smiled. \"When I was your age, I worked in a bakery. On my first day, I burned forty loaves of bread! If you keep going, you'll become an expert. Everyone makes mistakes at the beginning.\" Noa laughed. Leo jumped onto her lap, and she felt much better.",
      translation: 'נועה חזרה הביתה עייפה אחרי שבת ארוכה בבית הקפה. לקוח צעק עליה, והיא הפילה שתי כוסות. "אולי אני לא טובה בעבודה הזו," היא אמרה. סבתא רות חייכה. "כשהייתי בגילך, עבדתי במאפייה. ביום הראשון שלי שרפתי ארבעים כיכרות לחם! אם תמשיכי, תהפכי למומחית. כולם עושים טעויות בהתחלה." נועה צחקה. ליאו קפץ לה על הברכיים, והיא הרגישה הרבה יותר טוב.',
      questions: [
        { question: 'למה נועה הייתה עצובה?', options: ['היא איחרה לעבודה', 'לקוח צעק עליה והיא הפילה כוסות', 'היא שכחה את התיק'], correctIndex: 1 },
        { question: 'איפה סבתא רות עבדה כשהייתה צעירה?', options: ['במאפייה', 'בבית קפה', 'בבית ספר'], correctIndex: 0 },
        { question: 'מה המסר של סבתא רות?', options: ['כדאי לעזוב את העבודה', 'לא צריך לעבוד בגיל צעיר', 'כולם טועים בהתחלה, וצריך להמשיך'], correctIndex: 2 },
      ],
    },
    {
      type: 'dialogue',
      id: 'b1-u1-l3-e4',
      prompt: 'את/ה נועה. בחרו מה לענות',
      scene: '🛋️ בסלון אצל סבתא רות',
      lines: [
        { kind: 'say', speaker: 'Grandma Ruth', text: 'You look tired, dear. What happened?', translation: 'את נראית עייפה, יקירתי. מה קרה?' },
        { kind: 'choose', options: ['I have a terrible day yesterday.', "I've had a terrible day at work.", 'I had have a terrible day.'], correctIndex: 1 },
        { kind: 'say', speaker: 'Grandma Ruth', text: 'Oh dear. What should you do next time a customer is angry?', translation: 'אוי. מה כדאי לעשות בפעם הבאה שלקוח כועס?' },
        { kind: 'choose', options: ['I should to stay calm.', 'I should shouting back!', 'I should stay calm and say sorry.'], correctIndex: 2 },
        { kind: 'say', speaker: 'Grandma Ruth', text: 'Exactly. And eat some cake. Cake always helps.', translation: 'בדיוק. ותאכלי קצת עוגה. עוגה תמיד עוזרת.' },
      ],
    },
    {
      type: 'order',
      id: 'b1-u1-l3-e5',
      prompt: 'בנו את המשפט באנגלית',
      sentence: 'כדאי לך לנוח קצת.',
      answer: ['You', 'should', 'get', 'some', 'rest.'],
      extras: ['to'],
    },
    {
      type: 'choice',
      id: 'b1-u1-l3-e6',
      prompt: 'מה הפירוש בעברית?',
      word: 'Everyone makes mistakes.',
      options: ['כל אחד עושה את הטעות.', 'אף אחד לא טועה.', 'כולם עושים טעויות.', 'כולם טעו פעם אחת.'],
      correctIndex: 2,
    },
    {
      type: 'speak',
      id: 'b1-u1-l3-e7',
      prompt: 'הקריאו את המשפט בקול',
      sentence: 'If it rains, we will stay at home.',
      translation: 'אם ירד גשם, נישאר בבית.',
    },
  ],
};
