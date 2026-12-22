import type { LessonContent } from '../types';

// B2 · יחידה 2 · שיעור 4: הגמר (סיכום היחידה)
// בסיפור: הגמר הארצי בדיבייט. נועה ופרייה מול הקבוצה מאוקספורד.
export const lesson: LessonContent = {
  id: 'b2-u2-l4',
  title: 'הגמר',
  subtitle: 'סיכום: Past Perfect, תנאי בעבר, שפת ויכוח',
  tip: {
    title: 'סיכום היחידה',
    points: [
      { text: 'מה קרה עוד לפני משהו אחר בעבר:', example: 'They had prepared for weeks.' },
      { text: 'מה היה קורה אילו (בעבר):', example: 'If we had lost, we would have been sad.' },
      { text: 'שפת ויכוח:', example: 'On the one hand… · I take your point, but…' },
    ],
    examples: [
      { en: 'Nobody had expected us to win.', he: 'אף אחד לא ציפה שננצח.' },
      { en: "If Priya hadn't believed in me, I would have given up.", he: 'אילו פרייה לא הייתה מאמינה בי, הייתי מוותרת.' },
      { en: 'What is more, the judges agreed with us.', he: 'יתרה מזאת, השופטים הסכימו איתנו.' },
    ],
  },
  exercises: [
    {
      type: 'video',
      id: 'b2-u2-l4-e1',
      prompt: 'צפו בסרטון וענו על השאלות',
      title: 'The final',
      place: '🏆',
      props: ['🎤', '⚖️', '👏'],
      lines: [
        { speaker: 'Teacher', text: 'And the winners of the national final are… Edinburgh!', translation: 'והזוכים בגמר הארצי הם… אדינבורו!', show: '🏆🎉' },
        { speaker: 'Priya', text: "We did it! Nobody had expected us to win!", translation: 'עשינו את זה! אף אחד לא ציפה שננצח!' },
        { speaker: 'Noa', text: "If you hadn't believed in me, I would have given up after the first round.", translation: 'אילו לא היית מאמינה בי, הייתי מוותרת אחרי הסיבוב הראשון.', show: '🤗' },
        { speaker: 'Sam', text: "I watched it online! On the one hand you were calm, on the other hand you were on fire!", translation: 'צפיתי בזה באינטרנט! מצד אחד היית רגועה, מצד שני היית בוערת!', show: '📱🔥' },
        { speaker: 'Grandma Ruth', text: "I'm so proud of you, dear. I had always known you could do it.", translation: 'אני כל כך גאה בך, יקירתי. תמיד ידעתי שתצליחי.', show: '👵❤️' },
      ],
      questions: [
        { question: 'מי ניצח בגמר?', options: ['אוקספורד', 'אדינבורו', 'אף אחד'], correctIndex: 1 },
        { question: 'מה סבתא רות אומרת?', options: ['שהיא תמיד ידעה שנועה תצליח', 'שהיא הופתעה', 'שהיא לא צפתה'], correctIndex: 0 },
      ],
    },
    {
      type: 'story',
      id: 'b2-u2-l4-e2',
      prompt: 'קראו או הקשיבו, וענו על השאלות',
      title: 'From nervous to national champion',
      text: "Three months earlier, Noa had never spoken in front of more than ten people. At her first practice she had arrived late, and in the first round she had forgotten her best argument. However, she didn't give up. She practised every evening, and Priya taught her how to answer the other side politely but firmly. In the final, she spoke clearly and calmly. If she had quit after the first round, she would never have discovered how much she loved debating.",
      translation: 'שלושה חודשים קודם, נועה אף פעם לא דיברה מול יותר מעשרה אנשים. באימון הראשון היא איחרה, ובסיבוב הראשון היא שכחה את הטיעון הכי טוב שלה. עם זאת, היא לא ויתרה. היא התאמנה כל ערב, ופרייה לימדה אותה איך לענות לצד השני בנימוס אבל בתקיפות. בגמר היא דיברה בבהירות וברוגע. אילו הייתה פורשת אחרי הסיבוב הראשון, היא אף פעם לא הייתה מגלה כמה היא אוהבת דיבייט.',
      questions: [
        { question: 'מול כמה אנשים נועה דיברה לפני כן לכל היותר?', options: ['עשרה', 'מאה', 'אלף'], correctIndex: 0 },
        { question: 'מה פרייה לימדה אותה?', options: ['לדבר מהר', 'לענות בנימוס אבל בתקיפות', 'לצעוק'], correctIndex: 1 },
      ],
    },
    {
      type: 'fill',
      id: 'b2-u2-l4-e3',
      prompt: 'השלימו את המשפט',
      sentence: 'Nobody ___ expected us to win.',
      translation: 'אף אחד לא ציפה שננצח.',
      options: ['has', 'had', 'was'],
      correctIndex: 1,
      explanation: 'לפני הרגע שניצחו (בעבר): had expected.',
    },
    {
      type: 'fill',
      id: 'b2-u2-l4-e4',
      prompt: 'השלימו את המשפט',
      sentence: "If you hadn't believed in me, I would have ___ up.",
      translation: 'אילו לא היית מאמינה בי, הייתי מוותרת.',
      options: ['give', 'gave', 'given'],
      correctIndex: 2,
      explanation: 'would have + צורה שלישית: given (up).',
    },
    {
      type: 'match',
      id: 'b2-u2-l4-e5',
      prompt: 'התאימו כל מילה לתרגום שלה',
      pairs: [
        { en: 'judges', he: 'שופטים' },
        { en: 'champion', he: 'אלוף' },
        { en: 'firmly', he: 'בתקיפות' },
        { en: 'quit', he: 'לפרוש, לוותר' },
      ],
    },
    {
      type: 'order',
      id: 'b2-u2-l4-e6',
      prompt: 'בנו את המשפט באנגלית',
      sentence: 'תמיד ידעתי שתצליחי.',
      answer: ['I', 'had', 'always', 'known', 'you', 'could', 'do', 'it.'],
      extras: ['have'],
    },
    {
      type: 'speak',
      id: 'b2-u2-l4-e7',
      prompt: 'הקריאו את המשפט בקול',
      sentence: "If you hadn't believed in me, I would have given up.",
      translation: 'אילו לא היית מאמין/ה בי, הייתי מוותר/ת.',
    },
  ],
};
