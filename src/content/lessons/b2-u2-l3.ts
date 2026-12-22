import type { LessonContent } from '../types';

// B2 · יחידה 2 · שיעור 3: איך מתווכחים
// בסיפור: אימון לקראת הגמר. פרייה מלמדת את נועה את ה"טריקים" של ויכוח טוב.
export const lesson: LessonContent = {
  id: 'b2-u2-l3',
  title: 'איך מתווכחים',
  subtitle: 'On the one hand… · I take your point, but…',
  tip: {
    title: 'השפה של ויכוח טוב',
    points: [
      { text: 'מציגים שני צדדים:', example: 'On the one hand… On the other hand…' },
      { text: 'מודים בנקודה של הצד השני, ומיד עונים:', example: 'I take your point, but…' },
      { text: 'מנגידים בין שני דברים: whereas, while, although.', example: 'Cities are exciting, whereas villages are calm.' },
      { text: 'מוסיפים חיזוק לטיעון:', example: 'What is more,… · Not only that, but…' },
    ],
    examples: [
      { en: 'On the one hand, phones are useful.', he: 'מצד אחד, טלפונים שימושיים.' },
      { en: 'On the other hand, they can be addictive.', he: 'מצד שני, הם עלולים לגרום להתמכרות.' },
      { en: 'I take your point, but the evidence says otherwise.', he: 'אני מבין/ה את הנקודה שלך, אבל הראיות אומרות אחרת.' },
    ],
  },
  exercises: [
    {
      type: 'video',
      id: 'b2-u2-l3-e1',
      prompt: 'צפו בסרטון וענו על השאלות',
      title: 'Debate training',
      place: '🎙️',
      props: ['📚', '⚖️', '📋'],
      lines: [
        { speaker: 'Priya', text: "Today's topic: should phones be banned in schools?", translation: 'הנושא של היום: האם צריך לאסור טלפונים בבתי ספר?', show: '📱🚫' },
        { speaker: 'Noa', text: 'On the one hand, phones distract students.', translation: 'מצד אחד, טלפונים מסיחים את דעת התלמידים.', show: '😵‍💫' },
        { speaker: 'Noa', text: 'On the other hand, they can be useful for learning.', translation: 'מצד שני, הם יכולים להיות שימושיים ללמידה.', show: '📖' },
        { speaker: 'Priya', text: 'But what is more, some students need them for safety.', translation: 'ומה שיותר חשוב, חלק מהתלמידים צריכים אותם לביטחון.' },
        { speaker: 'Noa', text: 'I take your point, but teachers could keep them during lessons.', translation: 'אני מבינה את הנקודה שלך, אבל המורים יכולים לשמור אותם בזמן השיעורים.', show: '🧑‍🏫' },
        { speaker: 'Priya', text: "Perfect! That's exactly how we'll win.", translation: 'מושלם! בדיוק ככה ננצח.', show: '🏆' },
      ],
      questions: [
        { question: 'על מה הוויכוח?', options: ['על טלפונים בבתי ספר', 'על שיעורי בית', 'על תלבושת אחידה'], correctIndex: 0 },
        { question: 'מה נועה מציעה בסוף?', options: ['לאסור טלפונים לגמרי', 'שהמורים ישמרו את הטלפונים בשיעורים', 'לתת לכולם טלפונים'], correctIndex: 1 },
      ],
    },
    {
      type: 'match',
      id: 'b2-u2-l3-e2',
      prompt: 'התאימו כל ביטוי לתרגום שלו',
      pairs: [
        { en: 'on the one hand', he: 'מצד אחד' },
        { en: 'on the other hand', he: 'מצד שני' },
        { en: 'I take your point', he: 'אני מבין את הנקודה שלך' },
        { en: 'what is more', he: 'יתר על כן' },
        { en: 'argument', he: 'טיעון' },
      ],
    },
    {
      type: 'fill',
      id: 'b2-u2-l3-e3',
      prompt: 'השלימו את המשפט',
      sentence: 'On the one hand, it is cheap. On the ___ hand, it is slow.',
      translation: 'מצד אחד, זה זול. מצד שני, זה איטי.',
      options: ['other', 'another', 'second'],
      correctIndex: 0,
      explanation: 'הביטוי הקבוע: On the other hand.',
    },
    {
      type: 'fill',
      id: 'b2-u2-l3-e4',
      prompt: 'השלימו את המשפט',
      sentence: 'Cities are exciting, ___ villages are calm.',
      translation: 'ערים מרגשות, ואילו כפרים שקטים.',
      options: ['whereas', 'because', 'so'],
      correctIndex: 0,
      explanation: 'whereas = ואילו (ניגוד בין שני דברים).',
    },
    {
      type: 'choice',
      id: 'b2-u2-l3-e5',
      prompt: 'איזו תגובה הכי מתאימה לוויכוח מנומס?',
      word: 'היריב אומר: "Homework is useless."',
      options: [
        "That's stupid.",
        'I take your point, but homework helps us practise.',
        'No. You are wrong.',
        'Whatever.',
      ],
      correctIndex: 1,
    },
    {
      type: 'order',
      id: 'b2-u2-l3-e6',
      prompt: 'בנו את המשפט באנגלית',
      sentence: 'מצד שני, הם עלולים לגרום להתמכרות.',
      answer: ['On', 'the', 'other', 'hand,', 'they', 'can', 'be', 'addictive.'],
      extras: ['another'],
    },
    {
      type: 'listen',
      id: 'b2-u2-l3-e7',
      prompt: 'הקשיבו ובחרו מה שמעתם',
      audio: "I take your point, but I don't agree.",
      options: ["I take your point, but I don't agree.", "I take your pen, but I don't agree.", 'I take your point, and I agree.'],
      correctIndex: 0,
    },
    {
      type: 'speak',
      id: 'b2-u2-l3-e8',
      prompt: 'הקריאו את המשפט בקול',
      sentence: 'On the one hand, phones are useful. On the other hand, they distract us.',
      translation: 'מצד אחד, טלפונים שימושיים. מצד שני, הם מסיחים את דעתנו.',
    },
  ],
};
