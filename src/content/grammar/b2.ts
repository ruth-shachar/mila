import type { LessonContent } from '../types';
import { choose, fill, order, speak, tip, topic } from './helpers';

// דקדוק ברמה B2 (מתקדם)
export const b2Grammar: LessonContent[] = [
  topic('g-b2-second-conditional', 'תנאי דמיוני: If I were…', 'If I had…, I would…',
    tip('Second Conditional: מצב דמיוני', [
      ['לדבר לא אמיתי או לא סביר עכשיו: If + עבר, would + פועל:', 'If I had money, I would travel.'],
      ['עם to be משתמשים ב-were לכל הגופים:', 'If I were you, I would apply.'],
      ['ההבדל מתנאי אמיתי: If it rains, I will… (אפשרי באמת) מול If I won the lottery, I would… (דמיון)'],
    ], [['If I were rich, I would buy a house.', 'אם הייתי עשיר/ה, הייתי קונה בית.'], ['What would you do if you lost your job?', 'מה היית עושה אם היית מאבד/ת את העבודה?'], ["If I were you, I'd take the job.", 'במקומך, הייתי לוקח/ת את העבודה.']]),
    [
      fill('If I ___ more time, I would learn Japanese.', 'אם היה לי יותר זמן, הייתי לומד/ת יפנית.', ['have', 'had', 'will have'], 1, 'מצב דמיוני: If + עבר.'),
      fill('If I were you, I ___ apologise.', 'במקומך, הייתי מתנצל/ת.', ['will', 'would', 'am'], 1, 'בחלק השני: would.'),
      fill('If she ___ here, she would help us.', 'אם היא הייתה כאן, היא הייתה עוזרת לנו.', ['is', 'were', 'will be'], 1, 'בתנאי דמיוני: were (גם was נשמע בדיבור, אבל were הכי נכון).'),
      choose('מה היית עושה אם היית זוכה בלוטו?', ['What will you do if you win the lottery?', 'What would you do if you won the lottery?', 'What would you do if you win the lottery?', 'What you would do if you won the lottery?'], 1),
      speak('If I were you, I would take the job.', 'במקומך, הייתי לוקח/ת את העבודה.'),
    ]),

  topic('g-b2-passive', 'סביל: is made, was built', 'Passive voice',
    tip('Passive: כשהפעולה חשובה יותר ממי שעשה אותה', [
      ['to be + הצורה השלישית:', 'English is spoken all over the world.'],
      ['בעבר: was/were + צורה שלישית:', 'The bridge was built in 1894.'],
      ['רוצים להגיד מי עשה? מוסיפים by:', 'The cake was made by Grandma Ruth.'],
    ], [['Coffee is grown in Brazil.', 'קפה מגודל בברזיל.'], ['The windows were broken.', 'החלונות נשברו.'], ['The letter was written by Noa.', 'המכתב נכתב על ידי נועה.']]),
    [
      fill('This house ___ built in 1900.', 'הבית הזה נבנה ב-1900.', ['is', 'was', 'were'], 1, 'עבר, בית אחד: was built.'),
      fill('English is ___ in many countries.', 'מדברים אנגלית בהרבה מדינות.', ['spoke', 'speaking', 'spoken'], 2, 'סביל: is + צורה שלישית (spoken).'),
      fill('The cake was made ___ Grandma Ruth.', 'העוגה הוכנה על ידי סבתא רות.', ['from', 'by', 'with'], 1, 'מי עשה = by.'),
      choose('המכוניות האלה מיוצרות ביפן.', ['These cars make in Japan.', 'These cars are made in Japan.', 'These cars are make in Japan.', 'These cars made in Japan.'], 1),
      order('החלון נשבר אתמול.', 'The window was broken yesterday.', ['is']),
    ]),

  topic('g-b2-reported', 'דיבור עקיף: She said that…', 'Reported speech',
    tip('מספרים מה מישהו אמר', [
      ['בדיווח על מה שנאמר, הזמן "זז אחורה":', '"I am tired." → She said (that) she was tired.'],
      ['הווה ← עבר, will ← would, can ← could:', '"I will help." → He said he would help.'],
      ['say בלי "למי". tell עם "למי":', 'She said that… · She told me that…'],
    ], [['He said he was busy.', 'הוא אמר שהוא עסוק.'], ['She told me she would call.', 'היא אמרה לי שהיא תתקשר.'], ['Sam said he could come.', 'סאם אמר שהוא יכול לבוא.']]),
    [
      fill('"I am hungry." → Sam said he ___ hungry.', 'סאם אמר שהוא רעב.', ['is', 'was', 'were'], 1, 'is זז אחורה ל-was.'),
      fill('"I will call you." → She said she ___ call me.', 'היא אמרה שהיא תתקשר אליי.', ['will', 'would', 'can'], 1, 'will זז ל-would.'),
      fill('Noa ___ me that she loved London.', 'נועה אמרה לי שהיא אוהבת את לונדון.', ['said', 'told', 'say'], 1, 'עם "למי" (me) משתמשים ב-told.'),
      choose('הוא אמר שהוא לא יכול לבוא.', ["He said he can't come.", "He said he couldn't come.", "He told he couldn't come.", "He said me he couldn't come."], 1),
    ]),

  topic('g-b2-past-perfect', 'Past Perfect: had done', 'מה קרה לפני משהו אחר בעבר',
    tip('Past Perfect: העבר של העבר', [
      ['had + צורה שלישית, למה שקרה לפני אירוע אחר בעבר:', 'When I arrived, the film had started.'],
      ['עוזר להבהיר את סדר האירועים:', 'She had already left when I called.'],
    ], [['I had never seen snow before I came to London.', 'אף פעם לא ראיתי שלג לפני שהגעתי ללונדון.'], ['When we got there, the shop had closed.', 'כשהגענו, החנות כבר נסגרה.']]),
    [
      fill('When I got to the station, the train ___ left.', 'כשהגעתי לתחנה, הרכבת כבר יצאה.', ['has', 'had', 'was'], 1, 'קרה לפני שהגעתי (בעבר): had left.'),
      fill("She was tired because she ___ slept well.", 'היא הייתה עייפה כי היא לא ישנה טוב.', ["hadn't", "hasn't", "doesn't"], 0, 'השינה הייתה לפני שהיא הייתה עייפה: had not slept.'),
      choose('אף פעם לא אכלתי סושי לפני הטיול הזה.', ['I never eat sushi before this trip.', 'I had never eaten sushi before this trip.', 'I have never eaten sushi before this trip.', 'I had never ate sushi before this trip.'], 1),
      order('כשהגענו, הסרט כבר התחיל.', 'When we arrived, the film had already started.', ['has']),
    ]),

  topic('g-b2-third-conditional', 'תנאי בעבר: If I had known…', 'Third Conditional',
    tip('Third Conditional: חרטה ודמיון על העבר', [
      ['על משהו שלא קרה בעבר: If + had + צורה שלישית, would have + צורה שלישית:', 'If I had studied, I would have passed.'],
      ['טוב לדבר על חרטות:', "If I had known, I wouldn't have come."],
    ], [['If you had told me, I would have helped.', 'אם היית אומר/ת לי, הייתי עוזר/ת.'], ["If we had left earlier, we wouldn't have missed the train.", 'אם היינו יוצאים מוקדם יותר, לא היינו מפספסים את הרכבת.']]),
    [
      fill('If I ___ known, I would have called you.', 'אם הייתי יודע/ת, הייתי מתקשר/ת אלייך.', ['have', 'had', 'would'], 1, 'If + had + צורה שלישית.'),
      fill('If she had studied, she would ___ passed.', 'אם היא הייתה לומדת, היא הייתה עוברת.', ['have', 'had', 'has'], 0, 'החלק השני: would have + צורה שלישית.'),
      choose('אם היינו יוצאים מוקדם, היינו מגיעים בזמן.', ['If we left early, we would arrive on time.', 'If we had left early, we would have arrived on time.', 'If we have left early, we would have arrived on time.', 'If we had left early, we will arrive on time.'], 1),
      speak('If I had known, I would have helped.', 'אם הייתי יודע/ת, הייתי עוזר/ת.'),
    ]),

  topic('g-b2-used-to', 'used to', 'הרגלים מהעבר',
    tip('used to: מה היינו עושים פעם', [
      ['הרגל או מצב בעבר שכבר לא נכון היום:', 'I used to live in Israel.'],
      ['שאלה ושלילה עם did, ו-use בלי d:', "Did you use to play football? · I didn't use to like coffee."],
      ['לא להתבלבל עם be used to = להיות רגיל ל-:', "I'm used to the rain now."],
    ], [['Noa used to live in Tel Aviv.', 'נועה גרה פעם בתל אביב.'], ["I didn't use to like tea.", 'פעם לא אהבתי תה.'], ['Grandma used to be a teacher.', 'סבתא הייתה פעם מורה.']]),
    [
      fill('Noa ___ live in Israel.', 'נועה גרה פעם בישראל.', ['use to', 'used to', 'using to'], 1, 'במשפט חיובי: used to.'),
      fill("I didn't ___ like coffee, but now I love it.", 'פעם לא אהבתי קפה, אבל עכשיו אני מת/ה עליו.', ['used to', 'use to', 'using'], 1, "אחרי didn't: use to (בלי d)."),
      fill('After a year in London, Noa is used to the ___.', 'אחרי שנה בלונדון, נועה רגילה לגשם.', ['rain', 'raining', 'rains'], 0, 'be used to + שם עצם: רגילה לגשם.'),
      choose('סבתא רות הייתה פעם מורה.', ['Grandma Ruth use to be a teacher.', 'Grandma Ruth used to be a teacher.', 'Grandma Ruth was used to be a teacher.', 'Grandma Ruth used to being a teacher.'], 1),
    ]),
];
