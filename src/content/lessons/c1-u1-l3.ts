import type { LessonContent } from '../types';

// C1 · יחידה 1 · שיעור 3: כותבים בעוצמה
// בסיפור: מרטין מלמד את נועה איך לכתוב פתיחה חזקה לכתבה.
export const lesson: LessonContent = {
  id: 'c1-u1-l3',
  title: 'כותבים בעוצמה',
  subtitle: 'What I love is… · Never have I… · Not only…',
  tip: {
    title: 'משפטים שמדגישים',
    points: [
      { text: 'מדגישים את הדבר החשוב בעזרת What … is:', example: 'What the street needs is its bakery back.' },
      { text: 'מדגישים מי עשה משהו בעזרת It was … who:', example: 'It was the neighbours who saved it.' },
      { text: 'בכתיבה רשמית אפשר להפוך את סדר המילים אחרי מילה שלילית בתחילת המשפט:', example: 'Never have I seen such a community.' },
      { text: 'גם אחרי Not only הופכים את הסדר:', example: 'Not only did they save it, but they also reopened it.' },
    ],
    examples: [
      { en: 'What surprised me most was the kindness.', he: 'מה שהכי הפתיע אותי היה הטוב לב.' },
      { en: 'It was Grandma Ruth who started the campaign.', he: 'זו הייתה סבתא רות שהתחילה את הקמפיין.' },
      { en: 'Rarely do we see such loyalty.', he: 'רק לעתים רחוקות רואים נאמנות כזאת.' },
    ],
  },
  exercises: [
    {
      type: 'video',
      id: 'c1-u1-l3-e1',
      prompt: 'צפו בסרטון וענו על השאלות',
      title: 'A strong opening',
      place: '✍️',
      props: ['💻', '📓', '☕'],
      lines: [
        { speaker: 'Martin', text: "Your first line is too gentle. What a reader needs is a reason to keep reading.", translation: 'השורה הראשונה שלך עדינה מדי. מה שקורא צריך זו סיבה להמשיך לקרוא.', show: '📖' },
        { speaker: 'Noa', text: 'How about: "Never has a bakery meant so much to one street"?', translation: 'מה דעתך על: "מעולם מאפייה לא הייתה כל כך משמעותית לרחוב אחד"?', show: '🥖' },
        { speaker: 'Martin', text: "Much better! And who started the campaign to save it?", translation: 'הרבה יותר טוב! ומי התחיל את הקמפיין להציל אותה?' },
        { speaker: 'Noa', text: 'It was Grandma Ruth who started it. Not only did she collect signatures, but she also baked for the whole street.', translation: 'זו הייתה סבתא רות שהתחילה אותו. לא רק שהיא אספה חתימות, היא גם אפתה לכל הרחוב.', show: '👵🍰' },
        { speaker: 'Martin', text: "That's your story, Noa.", translation: 'זה הסיפור שלך, נועה.', show: '⭐' },
      ],
      questions: [
        { question: 'מה הבעיה בשורה הראשונה של נועה?', options: ['היא עדינה מדי', 'היא ארוכה מדי', 'יש בה טעות כתיב'], correctIndex: 0 },
        { question: 'מי התחילה את הקמפיין?', options: ['נועה', 'סבתא רות', 'פרייה'], correctIndex: 1 },
      ],
    },
    {
      type: 'fill',
      id: 'c1-u1-l3-e2',
      prompt: 'השלימו את המשפט',
      sentence: '___ the street needs is its bakery back.',
      translation: 'מה שהרחוב צריך זה את המאפייה שלו בחזרה.',
      options: ['What', 'That', 'Which'],
      correctIndex: 0,
      explanation: 'What … is: מדגיש את הדבר החשוב.',
    },
    {
      type: 'fill',
      id: 'c1-u1-l3-e3',
      prompt: 'השלימו את המשפט',
      sentence: 'It was the neighbours ___ saved the bakery.',
      translation: 'אלה היו השכנים שהצילו את המאפייה.',
      options: ['who', 'what', 'whose'],
      correctIndex: 0,
      explanation: 'It was + אנשים + who.',
    },
    {
      type: 'fill',
      id: 'c1-u1-l3-e4',
      prompt: 'השלימו את המשפט',
      sentence: 'Never ___ I seen such a united community.',
      translation: 'מעולם לא ראיתי קהילה כל כך מאוחדת.',
      options: ['have', 'did', 'had been'],
      correctIndex: 0,
      explanation: 'אחרי Never בתחילת משפט הופכים: have I seen.',
    },
    {
      type: 'choice',
      id: 'c1-u1-l3-e5',
      prompt: 'איזה משפט נכון?',
      word: 'בחרו את המשפט הנכון אחרי Not only',
      options: [
        'Not only she collected signatures, but she also baked.',
        'Not only did she collect signatures, but she also baked.',
        'Not only she did collect signatures, but also she baked.',
        'Not only collected she signatures, but she baked.',
      ],
      correctIndex: 1,
    },
    {
      type: 'order',
      id: 'c1-u1-l3-e6',
      prompt: 'בנו את המשפט באנגלית',
      sentence: 'רק לעתים רחוקות רואים נאמנות כזאת.',
      answer: ['Rarely', 'do', 'we', 'see', 'such', 'loyalty.'],
      extras: ['we'],
    },
    {
      type: 'speak',
      id: 'c1-u1-l3-e7',
      prompt: 'הקריאו את המשפט בקול',
      sentence: 'What a reader needs is a reason to keep reading.',
      translation: 'מה שקורא צריך זו סיבה להמשיך לקרוא.',
    },
  ],
};
