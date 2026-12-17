import type { LessonContent } from '../types';

// A2 · יחידה 1 · שיעור 1: הבוקר הראשון. סדר יום בהווה פשוט.
// בסיפור: נועה וסאם הולכים יחד לבית הספר ביום הראשון שלה.
export const lesson: LessonContent = {
  id: 'a2-u1-l1',
  title: 'הבוקר הראשון',
  subtitle: 'סדר יום: I wake up, she goes, every day',
  tip: {
    title: 'ה-s הקטנה של he ו-she',
    points: [
      { text: 'על דברים שקורים כל יום משתמשים בהווה פשוט:', example: 'I go to school every day.' },
      { text: 'על he, she או it מוסיפים s לפועל. זו הטעות הכי נפוצה ברמה הזו!', example: 'She goes. He wakes up.' },
      { text: 'מילים כמו always ו-never באות לפני הפועל:', example: 'Leo always sleeps on my bag.' },
    ],
    examples: [
      { en: 'I wake up at seven.', he: 'אני מתעורר/ת בשבע.' },
      { en: 'Noa wakes up at seven.', he: 'נועה מתעוררת בשבע.' },
      { en: 'We go to school together.', he: 'אנחנו הולכים לבית הספר ביחד.' },
    ],
  },
  exercises: [
    {
      type: 'video',
      id: 'a2-u1-l1-v1',
      prompt: 'צפו בסרטון וענו על השאלות',
      title: "Noa's first morning",
      place: "⏰",
      props: ["🛏️","🪞","🎒"],
      lines: [
        { speaker: "Mum", text: "Noa! Wake up! It's seven o'clock.", translation: "נועה! תתעוררי! השעה שבע.", show: "⏰" },
        { speaker: "Noa", text: "I always wake up at seven thirty...", translation: "אני תמיד מתעוררת בשבע וחצי..." },
        { speaker: "Mum", text: "Not today. Today you start school!", translation: "לא היום. היום את מתחילה בית ספר!", show: "🏫" },
        { speaker: "Noa", text: "OK, OK. I have breakfast and I go.", translation: "אוקיי, אוקיי. אני אוכלת ארוחת בוקר והולכת.", show: "🥣" },
        { speaker: "Sam", text: "Noa! I'm outside! We go to school together.", translation: "נועה! אני בחוץ! אנחנו הולכים לבית הספר ביחד.", show: "🚶🚶‍♀️" },
      ],
      questions: [
        { question: "באיזו שעה נועה בדרך כלל מתעוררת?", options: ["בשבע","בשבע וחצי","בשמונה"], correctIndex: 1 },
        { question: "עם מי נועה הולכת לבית הספר?", options: ["עם אמא","עם סאם","לבד"], correctIndex: 1 },
      ],
    },
    {
      type: 'match',
      id: 'a2-u1-l1-e1',
      prompt: 'התאימו כל פעולה לתרגום שלה',
      pairs: [
        { en: 'wake up', he: 'להתעורר' },
        { en: 'have breakfast', he: 'לאכול ארוחת בוקר' },
        { en: 'go to school', he: 'ללכת לבית הספר' },
        { en: 'come home', he: 'לחזור הביתה' },
        { en: 'go to bed', he: 'ללכת לישון' },
      ],
    },
    {
      type: 'fill',
      id: 'a2-u1-l1-e2',
      prompt: 'השלימו את המשפט',
      sentence: 'Noa ___ up at seven every day.',
      translation: 'נועה מתעוררת בשבע כל יום.',
      options: ['wake', 'wakes', 'waking'],
      correctIndex: 1,
      explanation: 'Noa היא she, ולכן מוסיפים s: she wakes.',
    },
    {
      type: 'fill',
      id: 'a2-u1-l1-e3',
      prompt: 'השלימו את המשפט',
      sentence: 'Sam and Noa ___ to school together.',
      translation: 'סאם ונועה הולכים לבית הספר ביחד.',
      options: ['go', 'goes', 'going'],
      correctIndex: 0,
      explanation: 'Sam and Noa הם שניים (they). על they אין s: they go.',
    },
    {
      type: 'listen',
      id: 'a2-u1-l1-e4',
      prompt: 'הקשיבו ובחרו מה שמעתם',
      audio: 'I have breakfast at eight.',
      options: ['I had breakfast at eight.', 'I have breakfast at eight.', 'I have breakfast late.'],
      correctIndex: 1,
    },
    {
      type: 'dialogue',
      id: 'a2-u1-l1-e5',
      prompt: 'את/ה נועה. בחרו מה לענות',
      scene: '🏫 בבוקר, בדרך לבית הספר',
      lines: [
        { kind: 'say', speaker: 'Sam', text: 'Morning, Noa! Are you nervous?', translation: 'בוקר טוב, נועה! את לחוצה?' },
        { kind: 'choose', options: ["Yes, I'm a nervous.", "A little. It's my first day!", 'No, I go nervous.'], correctIndex: 1 },
        { kind: 'say', speaker: 'Sam', text: "Don't worry. School starts at nine. We have time for a snack!", translation: 'אל תדאגי. הלימודים מתחילים בתשע. יש לנו זמן לחטיף!' },
        { kind: 'choose', options: ['You eat always, Sam!', 'You always eats, Sam!', 'You always eat, Sam!'], correctIndex: 2 },
        { kind: 'say', speaker: 'Sam', text: 'True. Food is life!', translation: 'נכון. אוכל זה החיים!' },
      ],
    },
    {
      type: 'order',
      id: 'a2-u1-l1-e6',
      prompt: 'בנו את המשפט באנגלית',
      sentence: 'אני הולכת לבית הספר כל יום.',
      answer: ['I', 'go', 'to', 'school', 'every', 'day.'],
      extras: ['the'],
    },
    {
      type: 'choice',
      id: 'a2-u1-l1-e7',
      prompt: 'איך אומרים באנגלית? (שימו לב איפה always)',
      word: 'ליאו תמיד ישן על התיק שלי.',
      options: [
        'Leo always sleeps on my bag.',
        'Leo sleeps always on my bag.',
        'Leo sleeps on my bag always.',
        'Always Leo sleeps on my bag.',
      ],
      correctIndex: 0,
    },
    {
      type: 'speak',
      id: 'a2-u1-l1-e8',
      prompt: 'הקריאו את המשפט בקול',
      sentence: 'I wake up at seven.',
      translation: 'אני מתעורר/ת בשבע.',
    },
  ],
};
