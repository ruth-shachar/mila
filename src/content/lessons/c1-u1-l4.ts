import type { LessonContent } from '../types';

// C1 · יחידה 1 · שיעור 4: הכתבה הגדולה (סיכום היחידה)
// בסיפור: הכתבה של נועה על המאפייה מתפרסמת בעמוד הראשון.
export const lesson: LessonContent = {
  id: 'c1-u1-l4',
  title: 'הכתבה הגדולה',
  subtitle: 'סיכום: must have, wish, הדגשה',
  tip: {
    title: 'סיכום היחידה',
    points: [
      { text: 'מסקנות על העבר:', example: 'Thousands must have read it by now.' },
      { text: 'משאלות וחרטות:', example: 'I wish I had written it sooner.' },
      { text: 'הדגשה ועוצמה בכתיבה:', example: 'What matters most is the community.' },
    ],
    examples: [
      { en: 'The story must have touched a lot of people.', he: 'הכתבה בטח נגעה בהרבה אנשים.' },
      { en: 'If only every story ended like this.', he: 'הלוואי שכל סיפור היה נגמר ככה.' },
      { en: 'Not only did the bakery reopen, but it is busier than ever.', he: 'לא רק שהמאפייה נפתחה מחדש, היא עמוסה יותר מאי פעם.' },
    ],
  },
  exercises: [
    {
      type: 'video',
      id: 'c1-u1-l4-e1',
      prompt: 'צפו בסרטון וענו על השאלות',
      title: 'Front page',
      place: '🗞️',
      props: ['🥖', '📰', '🎉'],
      lines: [
        { speaker: 'Martin', text: 'Your article is on the front page, Noa. Thousands must have read it already.', translation: 'הכתבה שלך בעמוד הראשון, נועה. אלפים בטח כבר קראו אותה.', show: '📰⭐' },
        { speaker: 'Noa', text: "I can't believe it. I wish Grandma Ruth could see it in person.", translation: 'אני לא מאמינה. הלוואי שסבתא רות הייתה יכולה לראות את זה מקרוב.' },
        { speaker: 'Grandma Ruth', text: "Who says I can't? I'm right behind you, dear!", translation: 'מי אמר שאני לא יכולה? אני ממש מאחורייך, יקירתי!', show: '👵😄' },
        { speaker: 'Sam', text: "And guess what? Not only has the bakery reopened, but they've named a cake after you!", translation: 'ונחשי מה? לא רק שהמאפייה נפתחה מחדש, הם קראו לעוגה על שמך!', show: '🍰🏷️' },
        { speaker: 'Noa', text: 'What I love most is that the whole street did this together.', translation: 'מה שאני הכי אוהבת זה שכל הרחוב עשה את זה ביחד.', show: '🏘️❤️' },
      ],
      questions: [
        { question: 'איפה פורסמה הכתבה?', options: ['בעמוד הראשון', 'באינטרנט בלבד', 'בעמוד האחרון'], correctIndex: 0 },
        { question: 'מה המאפייה עשתה לכבוד נועה?', options: ['נתנה לה הנחה', 'קראה לעוגה על שמה', 'שלחה לה מכתב'], correctIndex: 1 },
      ],
    },
    {
      type: 'story',
      id: 'c1-u1-l4-e2',
      prompt: 'קראו או הקשיבו, וענו על השאלות',
      title: 'The bakery that refused to close',
      text: "For sixty years, the little bakery on Elm Street had fed the neighbourhood. When it was threatened with closure, few believed it could be saved. Yet it was an eighty-year-old woman who refused to give up. Not only did Ruth collect over two thousand signatures, but she also convinced local businesses to invest. What the campaign revealed was something larger than bread: a community that had quietly been waiting for a reason to come together. Had it not been for her persistence, Elm Street would have lost far more than a shop.",
      translation: 'במשך שישים שנה, המאפייה הקטנה ברחוב אלם האכילה את השכונה. כשהיא עמדה בפני סגירה, מעטים האמינו שאפשר להציל אותה. אבל זו הייתה אישה בת שמונים שסירבה לוותר. לא רק שרות אספה יותר מאלפיים חתימות, היא גם שכנעה עסקים מקומיים להשקיע. מה שהקמפיין חשף היה משהו גדול יותר מלחם: קהילה שחיכתה בשקט לסיבה להתאחד. אלמלא ההתמדה שלה, רחוב אלם היה מאבד הרבה יותר מחנות.',
      questions: [
        { question: 'כמה זמן המאפייה פעלה?', options: ['שישים שנה', 'שש שנים', 'מאה שנה'], correctIndex: 0 },
        { question: 'מה הקמפיין חשף לפי הכתבה?', options: ['שהלחם יקר מדי', 'קהילה שחיכתה לסיבה להתאחד', 'שאף אחד לא אכפת לו'], correctIndex: 1 },
        { question: 'מה המשמעות של "Had it not been for her persistence"?', options: ['בזכות העצלות שלה', 'אלמלא ההתמדה שלה', 'למרות שהיא ויתרה'], correctIndex: 1 },
      ],
    },
    {
      type: 'fill',
      id: 'c1-u1-l4-e3',
      prompt: 'השלימו את המשפט',
      sentence: 'Thousands ___ have read it by now.',
      translation: 'אלפים בטח כבר קראו את זה.',
      options: ['must', "can't", 'should'],
      correctIndex: 0,
      explanation: 'מסקנה כמעט בטוחה = must have.',
    },
    {
      type: 'fill',
      id: 'c1-u1-l4-e4',
      prompt: 'השלימו את המשפט',
      sentence: 'Not only ___ the bakery reopen, but it is busier than ever.',
      translation: 'לא רק שהמאפייה נפתחה מחדש, היא עמוסה יותר מאי פעם.',
      options: ['did', 'does', 'has'],
      correctIndex: 0,
      explanation: 'עבר אחרי Not only: did + פועל בסיסי (reopen).',
    },
    {
      type: 'match',
      id: 'c1-u1-l4-e5',
      prompt: 'התאימו כל מילה לתרגום שלה',
      pairs: [
        { en: 'closure', he: 'סגירה' },
        { en: 'persistence', he: 'התמדה' },
        { en: 'signatures', he: 'חתימות' },
        { en: 'revealed', he: 'חשף' },
      ],
    },
    {
      type: 'order',
      id: 'c1-u1-l4-e6',
      prompt: 'בנו את המשפט באנגלית',
      sentence: 'מה שאני הכי אוהבת זה שעשינו את זה ביחד.',
      answer: ['What', 'I', 'love', 'most', 'is', 'that', 'we', 'did', 'it', 'together.'],
      extras: ['which'],
    },
    {
      type: 'speak',
      id: 'c1-u1-l4-e7',
      prompt: 'הקריאו את המשפט בקול',
      sentence: 'What I love most is that the whole street did this together.',
      translation: 'מה שאני הכי אוהב/ת זה שכל הרחוב עשה את זה ביחד.',
    },
  ],
};
