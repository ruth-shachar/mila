import type { LessonContent, Level, StoryQuestion } from './types';

// פודקאסטים: "Mila Radio", תוכנית שסאם מגיש, ובכל פרק הוא מראיין מישהו מהדמויות.
// כל פרק = שיעור עם תרגיל פודקאסט אחד (שיחה ארוכה בקול בלבד + שאלות הבנה).

type Line = [speaker: string, text: string, translation: string];
type Episode = { id: string; level: Level; emoji: string; title: string; heTitle: string; lines: Line[]; questions: StoryQuestion[] };

const q = (question: string, options: string[], correctIndex: number): StoryQuestion => ({ question, options, correctIndex });

const EPISODES: Episode[] = [
  {
    id: 'pod-a1-1', level: 'A1', emoji: '👋', title: 'Hello from London', heTitle: 'שלום מלונדון',
    lines: [
      ['Sam', "Hello and welcome to Mila Radio! I'm Sam. Today my guest is Noa.", 'שלום וברוכים הבאים לרדיו מילה! אני סאם. היום האורחת שלי היא נועה.'],
      ['Noa', 'Hi, Sam! Hi, everyone!', 'היי, סאם! היי, כולם!'],
      ['Sam', 'Noa, where are you from?', 'נועה, מאיפה את?'],
      ['Noa', "I'm from Israel. I live in London now, with my family.", 'אני מישראל. אני גרה עכשיו בלונדון, עם המשפחה שלי.'],
      ['Sam', 'Do you like London?', 'את אוהבת את לונדון?'],
      ['Noa', 'Yes, I do! But it is very cold and it rains a lot.', 'כן! אבל קר מאוד ויורד הרבה גשם.'],
      ['Sam', 'Ha ha, welcome to England! What is your favourite food here?', 'חה חה, ברוכה הבאה לאנגליה! מה האוכל האהוב עלייך פה?'],
      ['Noa', "Fish and chips! And Grandma Ruth's cakes, of course.", 'פיש אנד צ׳יפס! והעוגות של סבתא רות, כמובן.'],
      ['Sam', 'Good answer! Thank you, Noa. See you next time!', 'תשובה טובה! תודה, נועה. נתראה בפעם הבאה!'],
    ],
    questions: [
      q('איפה נועה גרה עכשיו?', ['בישראל', 'בלונדון', 'באדינבורו'], 1),
      q('מה נועה לא כל כך אוהבת בלונדון?', ['את האוכל', 'את מזג האוויר', 'את האנשים'], 1),
      q('מה האוכל האהוב על נועה?', ['פיצה', 'פיש אנד צ׳יפס', 'פלאפל'], 1),
    ],
  },
  {
    id: 'pod-a1-2', level: 'A1', emoji: '🐱', title: "Leo's day", heTitle: 'יום בחיים של ליאו',
    lines: [
      ['Sam', 'Welcome to Mila Radio! Today Grandma Ruth is here. We talk about Leo the cat.', 'ברוכים הבאים לרדיו מילה! היום סבתא רות כאן. אנחנו מדברים על ליאו החתול.'],
      ['Grandma Ruth', 'Hello, dear. Leo is a very busy cat!', 'שלום, יקירי. ליאו חתול עסוק מאוד!'],
      ['Sam', 'Busy? What does he do every day?', 'עסוק? מה הוא עושה כל יום?'],
      ['Grandma Ruth', 'He gets up at six. Then he eats his breakfast.', 'הוא קם בשש. אחר כך הוא אוכל את ארוחת הבוקר שלו.'],
      ['Grandma Ruth', 'After breakfast, he sleeps on the sofa.', 'אחרי ארוחת הבוקר, הוא ישן על הספה.'],
      ['Sam', 'And in the afternoon?', 'ובצהריים?'],
      ['Grandma Ruth', 'In the afternoon, he sits in the garden and watches the birds.', 'אחר הצהריים, הוא יושב בגינה ומסתכל על הציפורים.'],
      ['Sam', 'Does he play with you?', 'הוא משחק איתך?'],
      ['Grandma Ruth', "Yes, he does. But only when I have fish!", 'כן. אבל רק כשיש לי דג!'],
      ['Sam', 'Ha ha! Thank you, Grandma. Bye, everyone!', 'חה חה! תודה, סבתא. ביי, כולם!'],
    ],
    questions: [
      q('באיזו שעה ליאו קם?', ['בחמש', 'בשש', 'בשבע'], 1),
      q('איפה ליאו ישן אחרי ארוחת הבוקר?', ['במיטה', 'על הספה', 'בגינה'], 1),
      q('מתי ליאו משחק עם סבתא רות?', ['כל בוקר', 'כשיש לה דג', 'אף פעם'], 1),
    ],
  },
  {
    id: 'pod-a2-1', level: 'A2', emoji: '🧺', title: 'Market day', heTitle: 'יום שוק',
    lines: [
      ['Sam', "Hello, listeners! I'm at the market with Grandma Ruth.", 'שלום, מאזינים! אני בשוק עם סבתא רות.'],
      ['Grandma Ruth', "I come here every Saturday. It's much cheaper than the supermarket.", 'אני באה לפה כל שבת. זה הרבה יותר זול מהסופרמרקט.'],
      ['Sam', 'What do you usually buy?', 'מה את קונה בדרך כלל?'],
      ['Grandma Ruth', "Some vegetables, some cheese and fresh bread. Today I'm going to buy apples for a pie.", 'קצת ירקות, קצת גבינה ולחם טרי. היום אני הולכת לקנות תפוחים לפאי.'],
      ['Sam', 'An apple pie? My favourite!', 'פאי תפוחים? האהוב עליי!'],
      ['Grandma Ruth', "Last week the apples were expensive. Let's see the price today.", 'בשבוע שעבר התפוחים היו יקרים. בוא נראה את המחיר היום.'],
      ['Sam', 'Excuse me, how much are the apples?', 'סליחה, כמה עולים התפוחים?'],
      ['Seller', 'Two pounds a kilo. They are the best apples in the market!', 'שני פאונד לקילו. הם התפוחים הכי טובים בשוק!'],
      ['Grandma Ruth', "Lovely. Two kilos, please. Sam, you're carrying the bag.", 'מקסים. שני קילו, בבקשה. סאם, אתה סוחב את השקית.'],
      ['Sam', "Of course. That's the price of apple pie!", 'בטח. זה המחיר של פאי תפוחים!'],
    ],
    questions: [
      q('מתי סבתא רות באה לשוק?', ['כל יום ראשון', 'כל שבת', 'כל יום'], 1),
      q('כמה עולים התפוחים היום?', ['פאונד לקילו', 'שני פאונד לקילו', 'חמישה פאונד לקילו'], 1),
      q('מה סאם צריך לעשות?', ['לשלם', 'לסחוב את השקית', 'לאפות את הפאי'], 1),
    ],
  },
  {
    id: 'pod-a2-2', level: 'A2', emoji: '⛺', title: 'A crazy weekend', heTitle: 'סוף שבוע מטורף',
    lines: [
      ['Sam', 'Welcome back to Mila Radio. Noa, you went camping last weekend. How was it?', 'ברוכים השבים לרדיו מילה. נועה, יצאת לקמפינג בסוף השבוע שעבר. איך היה?'],
      ['Noa', 'It was crazy! We went to the countryside with my family on Friday.', 'זה היה מטורף! נסענו לכפר עם המשפחה שלי ביום שישי.'],
      ['Sam', 'Did you sleep in a tent?', 'ישנתם באוהל?'],
      ['Noa', 'Yes, we did. But at night it started to rain. A lot!', 'כן. אבל בלילה התחיל לרדת גשם. הרבה!'],
      ['Sam', 'Oh no! What did you do?', 'אוי לא! מה עשיתם?'],
      ['Noa', 'Dad tried to fix the tent, but he fell in the mud.', 'אבא ניסה לתקן את האוהל, אבל הוא נפל לבוץ.'],
      ['Sam', "Poor Dad! Was Itai scared?", 'אבא המסכן! איתי פחד?'],
      ['Noa', "No, he wasn't. He laughed all night. Mum and I slept in the car.", 'לא. הוא צחק כל הלילה. אמא ואני ישנו באוטו.'],
      ['Sam', 'Are you going to go camping again?', 'אתם הולכים לצאת שוב לקמפינג?'],
      ['Noa', 'Maybe in the summer. In a hotel!', 'אולי בקיץ. במלון!'],
    ],
    questions: [
      q('מה קרה בלילה?', ['היה שלג', 'ירד הרבה גשם', 'היה חם מאוד'], 1),
      q('מה קרה לאבא?', ['הוא נפל לבוץ', 'הוא הלך לאיבוד', 'הוא נרדם באוטו'], 0),
      q('איפה נועה ישנה?', ['באוהל', 'באוטו', 'במלון'], 1),
    ],
  },
  {
    id: 'pod-b1-1', level: 'B1', emoji: '☕', title: 'My first job', heTitle: 'העבודה הראשונה שלי',
    lines: [
      ['Sam', "Today on Mila Radio, we're talking about first jobs. My guest is Kate, who owns The Corner Café.", 'היום ברדיו מילה אנחנו מדברים על עבודה ראשונה. האורחת שלי היא קייט, הבעלים של בית הקפה בפינה.'],
      ['Kate', "Thanks for having me, Sam. I've owned the café for twelve years now.", 'תודה שהזמנת אותי, סאם. יש לי את בית הקפה כבר שתים עשרה שנה.'],
      ['Sam', 'What was your first job?', 'מה הייתה העבודה הראשונה שלך?'],
      ['Kate', 'I washed dishes in a restaurant when I was fifteen. It was hard work, but I learned a lot.', 'שטפתי כלים במסעדה כשהייתי בת חמש עשרה. זו הייתה עבודה קשה, אבל למדתי הרבה.'],
      ['Sam', 'What should young people do if they want a job in a café?', 'מה צעירים צריכים לעשות אם הם רוצים עבודה בבית קפה?'],
      ['Kate', 'They should smile and be on time. I can teach anyone to make coffee, but I can’t teach them to be friendly.', 'הם צריכים לחייך ולהגיע בזמן. אני יכולה ללמד כל אחד להכין קפה, אבל אני לא יכולה ללמד מישהו להיות נחמד.'],
      ['Sam', "Have you ever had a really difficult customer?", 'היה לך פעם לקוח ממש קשה?'],
      ['Kate', "Oh yes. Once a man complained that his coffee was too hot. It was ice coffee!", 'אוי, כן. פעם איש התלונן שהקפה שלו חם מדי. זה היה קפה קר!'],
      ['Sam', 'Ha! And who was your best worker ever?', 'חה! ומי הייתה העובדת הכי טובה שלך אי פעם?'],
      ['Kate', "That's easy. Noa. If she hadn't gone to university, she'd be running the café by now.", 'זה קל. נועה. אילו היא לא הייתה הולכת לאוניברסיטה, היא כבר הייתה מנהלת את בית הקפה.'],
    ],
    questions: [
      q('מה הייתה העבודה הראשונה של קייט?', ['מלצרית', 'שוטפת כלים', 'קופאית'], 1),
      q('מה הכי חשוב לקייט בעובד חדש?', ['שידע להכין קפה', 'שיהיה נחמד ויגיע בזמן', 'שיהיה לו ניסיון'], 1),
      q('על מה התלונן הלקוח הקשה?', ['שהקפה קר מדי', 'שהקפה חם מדי', 'שהקפה יקר'], 1),
    ],
  },
  {
    id: 'pod-b1-2', level: 'B1', emoji: '🗣️', title: 'How I learned English', heTitle: 'איך למדתי אנגלית',
    lines: [
      ['Sam', 'Noa, your English is great now. How did you learn so fast?', 'נועה, האנגלית שלך מעולה עכשיו. איך למדת כל כך מהר?'],
      ['Noa', "Honestly, at first it was really hard. I didn't understand people when they spoke fast.", 'בכנות, בהתחלה זה היה ממש קשה. לא הבנתי אנשים כשהם דיברו מהר.'],
      ['Sam', 'So what helped you the most?', 'אז מה הכי עזר לך?'],
      ['Noa', 'Talking to people, even when I made mistakes. Making mistakes is part of learning.', 'לדבר עם אנשים, גם כשטעיתי. טעויות הן חלק מהלמידה.'],
      ['Sam', 'Did you watch films in English?', 'ראית סרטים באנגלית?'],
      ['Noa', 'Yes, with English subtitles. I think everyone should try that.', 'כן, עם כתוביות באנגלית. אני חושבת שכולם צריכים לנסות את זה.'],
      ['Sam', 'What was the most difficult thing?', 'מה היה הכי קשה?'],
      ['Noa', 'The spelling! Why do "though", "through" and "tough" look so similar but sound so different?', 'האיות! למה though, through ו-tough נראות כל כך דומות אבל נשמעות כל כך שונה?'],
      ['Sam', "Even English people don't know that!", 'אפילו אנגלים לא יודעים את זה!'],
      ['Noa', 'My advice: practise a little every day. Ten minutes a day is better than two hours once a week.', 'העצה שלי: לתרגל קצת כל יום. עשר דקות ביום עדיף על שעתיים פעם בשבוע.'],
    ],
    questions: [
      q('מה היה קשה לנועה בהתחלה?', ['להבין אנשים שמדברים מהר', 'לקרוא ספרים', 'לכתוב מיילים'], 0),
      q('איך נועה ראתה סרטים?', ['בלי כתוביות', 'עם כתוביות באנגלית', 'עם כתוביות בעברית'], 1),
      q('מה העצה של נועה?', ['ללמוד שעתיים בשבוע', 'לתרגל קצת כל יום', 'לא לטעות אף פעם'], 1),
    ],
  },
  {
    id: 'pod-b2-1', level: 'B2', emoji: '🏰', title: 'Student life in Edinburgh', heTitle: 'חיי סטודנטים באדינבורו',
    lines: [
      ['Sam', 'Today I’m calling Edinburgh! With me are Noa and her flatmate Priya. How is student life?', 'היום אני מתקשר לאדינבורו! איתי נועה ושותפתה לדירה פרייה. איך חיי הסטודנטים?'],
      ['Priya', "It's intense. We've been studying for exams for three weeks and we've barely slept.", 'זה אינטנסיבי. אנחנו לומדות למבחנים כבר שלושה שבועות וכמעט לא ישנו.'],
      ['Noa', 'But we still find time for fun. Last night we climbed Arthur’s Seat to watch the sunrise.', 'אבל אנחנו עדיין מוצאות זמן לכיף. אתמול בלילה טיפסנו על ארתורס סיט לראות את הזריחה.'],
      ['Sam', 'At night? Is that safe?', 'בלילה? זה בטוח?'],
      ['Priya', "We went with a group. Besides, if we hadn't gone, we would have missed the best view in Scotland.", 'הלכנו עם קבוצה. חוץ מזה, אילו לא היינו הולכות, היינו מפספסות את הנוף הכי יפה בסקוטלנד.'],
      ['Sam', 'What do you miss about London?', 'למה אתן מתגעגעות בלונדון?'],
      ['Noa', "Grandma Ruth's cooking, definitely. Student food is… let's say, creative.", 'לבישול של סבתא רות, בהחלט. אוכל של סטודנטים הוא... נגיד, יצירתי.'],
      ['Priya', 'Noa once made pasta with ketchup and called it Italian.', 'נועה פעם הכינה פסטה עם קטשופ וקראה לזה איטלקי.'],
      ['Noa', "It was a cultural experiment! Anyway, I'm used to it now. I wouldn't change a thing.", 'זה היה ניסוי תרבותי! בכל מקרה, אני כבר רגילה לזה. לא הייתי משנה שום דבר.'],
      ['Sam', 'Good luck with the exams, both of you!', 'בהצלחה במבחנים, לשתיכן!'],
    ],
    questions: [
      q('כמה זמן הן לומדות למבחנים?', ['שבוע', 'שלושה שבועות', 'חודשיים'], 1),
      q('למה הן טיפסו על ארתורס סיט בלילה?', ['כדי לראות את הזריחה', 'כדי ללמוד בשקט', 'כי הלכו לאיבוד'], 0),
      q('למה נועה מתגעגעת בלונדון?', ['לבית הקפה', 'לבישול של סבתא רות', 'לחברים מבית הספר'], 1),
    ],
  },
  {
    id: 'pod-b2-2', level: 'B2', emoji: '📱', title: 'Phones in schools: yes or no?', heTitle: 'טלפונים בבית הספר: כן או לא?',
    lines: [
      ['Sam', "Welcome to a special debate on Mila Radio. The question: should mobile phones be banned in schools? Priya says yes, I say no.", 'ברוכים הבאים לדיבייט מיוחד ברדיו מילה. השאלה: האם צריך לאסור טלפונים ניידים בבתי ספר? פרייה אומרת כן, ואני אומר לא.'],
      ['Priya', "Studies suggest that students who don't have their phones in class concentrate better and get higher marks.", 'מחקרים מראים שתלמידים שאין להם טלפון בכיתה מתרכזים טוב יותר ומקבלים ציונים גבוהים יותר.'],
      ['Sam', 'But phones are useful. Students can look things up, use dictionaries, even learn with apps like this one!', 'אבל טלפונים שימושיים. תלמידים יכולים לחפש מידע, להשתמש במילונים, ואפילו ללמוד עם אפליקציות כמו זו!'],
      ['Priya', "In theory, yes. In practice, most of them are on social media, aren't they?", 'בתיאוריה, כן. בפועל, רובם ברשתות החברתיות, לא?'],
      ['Sam', "That's a fair point. However, banning them completely isn't the answer. Teachers should teach students to use them wisely.", 'זו נקודה הוגנת. עם זאת, לאסור אותם לגמרי זה לא הפתרון. מורים צריכים ללמד תלמידים להשתמש בהם בחוכמה.'],
      ['Priya', 'I see where you’re coming from, but young people need a break from screens.', 'אני מבינה מאיפה אתה בא, אבל צעירים צריכים הפסקה מהמסכים.'],
      ['Sam', 'What about emergencies? Parents want to be able to reach their children.', 'ומה עם מקרי חירום? הורים רוצים להיות מסוגלים להשיג את הילדים שלהם.'],
      ['Priya', 'Phones could be kept in the office and returned at the end of the day.', 'אפשר לשמור את הטלפונים במשרד ולהחזיר אותם בסוף היום.'],
      ['Sam', "So maybe the answer is somewhere in the middle. Listeners, what do you think?", 'אז אולי התשובה נמצאת איפשהו באמצע. מאזינים, מה אתם חושבים?'],
    ],
    questions: [
      q('מה פרייה חושבת?', ['שצריך לאסור טלפונים בבית הספר', 'שטלפונים עוזרים ללמוד', 'שלא משנה'], 0),
      q('מה סאם מציע במקום איסור?', ['לקנות טלפונים חדשים', 'ללמד תלמידים להשתמש בהם בחוכמה', 'לבטל את המבחנים'], 1),
      q('מה הפתרון של פרייה למקרי חירום?', ['לשמור את הטלפונים במשרד', 'לתת לכל תלמיד שעון', 'לשים טלפון בכל כיתה'], 0),
    ],
  },
  {
    id: 'pod-c1-1', level: 'C1', emoji: '📰', title: 'Inside the newsroom', heTitle: 'מאחורי הקלעים של העיתון',
    lines: [
      ['Sam', 'This week I’m joined by Martin, editor of The London Herald, and the man who apparently terrifies every new reporter.', 'השבוע מצטרף אליי מרטין, העורך של הלונדון הרלד, והאיש שכנראה מפחיד כל כתב חדש.'],
      ['Martin', "Terrifies is a strong word. I'd say I hold them to high standards.", 'מפחיד זו מילה חזקה. הייתי אומר שאני דורש מהם רמה גבוהה.'],
      ['Sam', "What's the hardest part of your job?", 'מה החלק הכי קשה בעבודה שלך?'],
      ['Martin', "Deciding what not to publish. Every day we're offered stories that would sell thousands of copies, but can't be verified.", 'להחליט מה לא לפרסם. כל יום מציעים לנו כתבות שהיו מוכרות אלפי עותקים, אבל אי אפשר לאמת אותן.'],
      ['Sam', 'Has social media changed journalism?', 'הרשתות החברתיות שינו את העיתונות?'],
      ['Martin', 'Enormously. News spreads in seconds, but so do rumours. Speed has become more valuable than accuracy, which is precisely the problem.', 'מאוד. חדשות מתפשטות בשניות, אבל גם שמועות. מהירות הפכה לחשובה יותר מדיוק, וזו בדיוק הבעיה.'],
      ['Sam', 'What advice would you give to someone who wants to become a journalist?', 'איזו עצה היית נותן למי שרוצה להיות עיתונאי?'],
      ['Martin', 'Read everything, trust nothing, and check it twice. And learn to take criticism without taking it personally.', 'לקרוא הכול, לא לסמוך על כלום, ולבדוק פעמיים. וללמוד לקבל ביקורת בלי להיעלב.'],
      ['Sam', 'Is that what you told Noa?', 'זה מה שאמרת לנועה?'],
      ['Martin', "Noa didn't need telling. Had I known how good she'd be, I'd have hired her years earlier.", 'לנועה לא היה צריך להגיד. אילו ידעתי כמה טובה היא תהיה, הייתי מגייס אותה שנים קודם.'],
    ],
    questions: [
      q('מה לדעת מרטין החלק הקשה בעבודה?', ['לכתוב כותרות', 'להחליט מה לא לפרסם', 'לעבוד בלילות'], 1),
      q('מה הבעיה עם רשתות חברתיות, לפי מרטין?', ['מהירות חשובה יותר מדיוק', 'אף אחד לא קורא חדשות', 'הן יקרות מדי'], 0),
      q('מה מרטין אומר על נועה?', ['שהייתה צריכה עוד ניסיון', 'שהיה מגייס אותה קודם אילו ידע', 'שהיא מפחדת ממנו'], 1),
    ],
  },
  {
    id: 'pod-c1-2', level: 'C1', emoji: '📚', title: 'What a community can do', heTitle: 'מה קהילה יכולה לעשות',
    lines: [
      ['Sam', 'One year after the library was saved, I’m talking to Mr Evans, the baker who started it all.', 'שנה אחרי שהספרייה ניצלה, אני מדבר עם מר אוונס, האופה שהתחיל את הכול.'],
      ['Mr Evans', "I didn't start it, really. I simply refused to stay quiet, and it turned out that I wasn't alone.", 'לא באמת התחלתי את זה. פשוט סירבתי לשתוק, ומסתבר שלא הייתי לבד.'],
      ['Sam', 'What made you think you could win against a big developer?', 'מה גרם לך לחשוב שתוכל לנצח יזם גדול?'],
      ['Mr Evans', "Nothing, to be honest. Had anyone asked me the odds, I'd have said one in a hundred.", 'כלום, בכנות. אילו מישהו היה שואל אותי מה הסיכויים, הייתי אומר אחד למאה.'],
      ['Sam', 'So why carry on?', 'אז למה להמשיך?'],
      ['Mr Evans', "Because some things are worth fighting for regardless of whether you win. A library isn't just books; it's the one place where nobody expects you to buy anything.", 'כי על כמה דברים שווה להילחם, בלי קשר לשאלה אם תנצח. ספרייה זה לא רק ספרים; זה המקום היחיד שאף אחד לא מצפה ממך לקנות בו משהו.'],
      ['Sam', 'How has the street changed since then?', 'איך הרחוב השתנה מאז?'],
      ['Mr Evans', 'People who had lived next door to each other for years without speaking now meet every Saturday. The campaign gave us a reason to know one another.', 'אנשים שגרו אחד ליד השני שנים בלי לדבר נפגשים עכשיו כל שבת. הקמפיין נתן לנו סיבה להכיר אחד את השני.'],
      ['Sam', 'Any final thoughts?', 'מחשבות אחרונות?'],
      ['Mr Evans', "Never underestimate a street full of stubborn neighbours. Or a grandmother with a cake tin.", 'לעולם אל תזלזל ברחוב מלא שכנים עקשנים. או בסבתא עם תבנית עוגה.'],
    ],
    questions: [
      q('איך מר אוונס מתאר את התפקיד שלו?', ['הוא תכנן הכול לבד', 'הוא פשוט סירב לשתוק', 'הוא שילם על הספרייה'], 1),
      q('מה מר אוונס חשב על הסיכויים לנצח?', ['שהם טובים', 'שהם קטנים מאוד', 'שזה בטוח'], 1),
      q('מה השתנה ברחוב?', ['השכנים נפגשים כל שבת', 'נפתחו חנויות חדשות', 'אנשים עזבו'], 0),
    ],
  },
];

export const podcastLessons: LessonContent[] = EPISODES.map((e) => ({
  id: e.id,
  title: e.heTitle,
  subtitle: e.title,
  exercises: [
    {
      type: 'podcast',
      id: `${e.id}-e1`,
      prompt: 'האזינו לפרק וענו על השאלות',
      title: e.title,
      lines: e.lines.map(([speaker, text, translation]) => ({ speaker, text, translation })),
      questions: e.questions,
    },
  ],
}));

export const podcastList = EPISODES.map((e) => ({ id: e.id, level: e.level, emoji: e.emoji, title: e.title, heTitle: e.heTitle, minutes: Math.max(1, Math.round(e.lines.reduce((n, l) => n + l[1].length, 0) / 650)) }));
