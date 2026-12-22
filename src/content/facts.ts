import type { FactExercise } from './types';

// "הידעת?": עובדות קצרות ומעניינות על בריטניה ועל השפה האנגלית.
// לכל שיעור בסיפור יש עובדה שקשורה לנושא שלו, והשאר מופיעות בתרגול החופשי.
type Fact = Omit<FactExercise, 'type' | 'id'>;

export const lessonFacts: Record<string, Fact> = {
  'u1-l1': { emoji: '☔', title: 'מדברים על מזג האוויר', text: 'בבריטניה, שיחה עם זר מתחילה כמעט תמיד במזג האוויר. זו לא שאלה אמיתית, זו דרך נימוסית להגיד "שלום".', en: 'Lovely weather today, isn’t it?' },
  'u1-l2': { emoji: '🤝', title: 'Nice to meet you', text: 'בפגישה ראשונה אומרים Nice to meet you. בפעם הבאה שנפגשים כבר אומרים Nice to see you.', en: 'Nice to see you again!' },
  'u1-l3': { emoji: '🎂', title: 'בן כמה? לא שואלים!', text: 'בבריטניה לא נהוג לשאול מבוגרים "בן כמה אתה?". ילדים ובני נוער כן שואלים אחד את השני, בלי בעיה.', en: 'How old are you?' },
  'u1-l4': { emoji: '🎨', title: 'Grey או Gray?', text: 'בבריטניה כותבים grey ובאמריקה gray. יש עוד הבדלים כאלה: colour מול color, favourite מול favorite.', en: 'grey · colour · favourite' },
  'u1-l5': { emoji: '🫖', title: 'תה בחמש', text: 'הבריטים שותים בערך 100 מיליון כוסות תה ביום! ורובם שותים אותו עם חלב.', en: 'Fancy a cup of tea?' },
  'a1-u2-l1': { emoji: '👪', title: 'Mum ו-Mom', text: 'בבריטניה אומרים Mum, ובאמריקה Mom. שתי המילים נכונות, הן פשוט מגיעות ממקומות שונים.', en: 'I love you, Mum!' },
  'a1-u2-l2': { emoji: '✍️', title: 'הגרש הקטן', text: 'הסימן \' ב-Sam\'s נקרא apostrophe. הוא מראה של מי משהו. בלי הגרש, Sams זה פשוט "הרבה סאמים"!', en: "Sam's bag" },
  'a1-u2-l3': { emoji: '🐶', title: 'חיות מחמד', text: 'כמעט בכל בית שני בבריטניה יש חיית מחמד. הכלב הוא המנצח, והחתול במקום השני (ליאו לא מרוצה מזה).', en: 'Do you have a pet?' },
  'a1-u2-l4': { emoji: '💇', title: 'Hair בלי s', text: 'בעברית "שערות", אבל באנגלית hair הוא כמעט תמיד ביחיד. a hair זו שערה אחת בודדת, למשל במרק 😅', en: 'There’s a hair in my soup!' },
  'a1-u2-l5': { emoji: '🍽️', title: 'מתי אוכלים "dinner"?', text: 'בצפון אנגליה הרבה אנשים קוראים לארוחת הצהריים dinner ולארוחת הערב tea. כן, גם ארוחה שלמה יכולה להיקרא "תה"!', en: "What's for tea tonight?" },
  'a1-u3-l1': { emoji: '🏠', title: 'בתים צמודים', text: 'בלונדון יש הרבה terraced houses: שורה של בתים צמודים, כולם באותו סגנון. בדרך כלל יש להם גינה קטנה מאחור.', en: 'a terraced house' },
  'a1-u3-l2': { emoji: '🐱', title: 'חתול באנגלית', text: 'כשמשהו נעלם באופן מסתורי אומרים לפעמים "the cat’s got your tongue?" למי שלא מדבר. מילולית: "החתול תפס לך את הלשון?"', en: "Cat got your tongue?" },
  'a1-u3-l3': { emoji: '🐟', title: 'Fish and chips', text: 'המנה הבריטית הכי מפורסמת! פעם עטפו אותה בעיתון ישן. היום כבר משתמשים בנייר מיוחד.', en: 'fish and chips' },
  'a1-u3-l4': { emoji: '🎹', title: 'Can עם צליל מיוחד', text: `בבריטניה can't נשמע כמו "קַאנְט" (עם a ארוכה), ובאמריקה כמו "קֶנְט". ככה מבדילים בין can ל-can't גם כשמדברים מהר.`, en: "I can't swim." },
  'a1-u3-l5': { emoji: '🍰', title: 'Bake Off', text: 'תוכנית האפייה The Great British Bake Off היא אחת התוכניות הכי אהובות בבריטניה. מיליונים צופים באנשים אופים עוגות!', en: "Let's bake a cake!" },
  'a2-u1-l1': { emoji: '👔', title: 'תלבושת אחידה', text: 'כמעט כל בתי הספר בבריטניה דורשים uniform: חולצה, עניבה ולפעמים גם ז\'קט עם סמל בית הספר.', en: 'school uniform' },
  'a2-u1-l2': { emoji: '📜', title: 'פעלים חריגים', text: 'יש באנגלית בערך 200 פעלים חריגים בעבר (went, saw, ate…). החדשות הטובות: 50 מהם מספיקים לכמעט כל שיחה.', en: 'go → went' },
  'a2-u1-l3': { emoji: '🫛', title: 'Mushy peas', text: 'ליד fish and chips מגישים לפעמים mushy peas: אפונה מעוכה בצבע ירוק בוהק. הבריטים אוהבים, התיירים… פחות.', en: 'mushy peas' },
  'a2-u1-l4': { emoji: '🏫', title: 'Year 11', text: 'בבריטניה לא אומרים "כיתה י\'" אלא Year 11. ובסוף שנת Year 11 עושים מבחנים גדולים שנקראים GCSEs.', en: "I'm in Year 11." },
  'b1-u1-l1': { emoji: '💼', title: 'CV', text: 'בבריטניה קוראים לקורות חיים CV, ובאמריקה résumé. ובראיון עבודה בריטי, לחיצת יד וחיוך הם חובה!', en: 'Here is my CV.' },
  'b1-u1-l2': { emoji: '🙏', title: 'Sorry בכל משפט', text: 'הבריטים אומרים sorry המון, גם כשמישהו אחר נתקל בהם! לפעמים sorry פשוט אומר "סליחה, לא שמעתי".', en: 'Sorry?' },
  'b1-u1-l3': { emoji: '👵', title: '"Practice makes perfect"', text: 'הפתגם הזה אומר "התרגול מביא לשלמות". ושימו לב: בבריטניה practice הוא שם עצם ו-practise הוא הפועל.', en: 'Practice makes perfect.' },
  'a2-u2-l1': { emoji: '🧺', title: 'Borough Market', text: 'השוק הכי מפורסם בלונדון פועל כבר יותר מ-1,000 שנה! יש בו דוכנים של אוכל מכל העולם, וגם פלאפל.', en: "Let's go to the market!" },
  'a2-u2-l2': { emoji: '💷', title: 'Quid', text: 'בדיבור, הבריטים קוראים לפאונד quid. "Ten quid" זה עשרה פאונד. ולעולם לא אומרים "quids"!', en: "It's five quid." },
  'a2-u2-l3': { emoji: '🏷️', title: 'Bargain!', text: 'bargain זו מציאה, משהו שקנית בזול. בשווקים בבריטניה לא ממש מתמקחים כמו בשוק הכרמל, אבל בסוף היום הכול זול יותר.', en: 'What a bargain!' },
  'a2-u2-l4': { emoji: '🙏', title: 'Please ו-thank you', text: 'בבריטניה, בקשה בלי please נשמעת גסה. גם אצל מוכר בשוק אומרים please, ותמיד thank you או cheers בסוף.', en: 'Cheers!' },
  'a2-u2-l5': { emoji: '🍲', title: 'Sunday roast', text: 'ארוחת יום ראשון המסורתית בבריטניה היא Sunday roast: בשר צלוי, תפוחי אדמה, ירקות ו-Yorkshire pudding (שהוא בכלל לא פודינג!).', en: 'Sunday roast' },
  'b1-u2-l1': { emoji: '🐕', title: 'כלבים בבתי קפה', text: 'בהרבה בתי קפה ופאבים בבריטניה מותר להיכנס עם כלבים, ולפעמים יש אפילו קערת מים ועוגיות לכלבים.', en: 'a dog-friendly café' },
  'b1-u2-l2': { emoji: '😅', title: 'My bad', text: 'דרך קלילה להגיד "הטעות שלי" היא My bad. בעבודה עדיף משהו רשמי יותר, כמו I apologise.', en: 'My bad!' },
  'b1-u2-l3': { emoji: '🤔', title: 'With respect…', text: 'בבריטניה מתווכחים בעדינות. משפט כמו "With the greatest respect…" בדרך כלל אומר שהדובר מאוד לא מסכים 😄', en: 'With the greatest respect…' },
  'b1-u2-l4': { emoji: '🍀', title: 'Break a leg', text: 'כשמאחלים הצלחה לפני משהו גדול, אומרים לפעמים Break a leg ("תשבור רגל"). זו דווקא ברכה!', en: 'Break a leg!' },
  'b2-u1-l1': { emoji: '🎉', title: "Freshers' Week", text: 'בבריטניה, השבוע הראשון באוניברסיטה נקרא Freshers\' Week. סטודנטים חדשים (freshers) מכירים חברים, מצטרפים למועדונים ומקבלים המון דברים בחינם.', en: "Welcome to Freshers' Week!" },
  'b2-u1-l2': { emoji: '🕯️', title: 'Used to ו-would', text: 'דוברי אנגלית משתמשים ב-would כשהם נזכרים בזיכרונות נעימים מהעבר. זה נשמע כמעט כמו התחלה של סיפור.', en: 'We would sit by the fire for hours.' },
  'b2-u1-l3': { emoji: '🏰', title: 'אוניברסיטה עתיקה', text: 'אוניברסיטת אדינבורו נוסדה ב-1583 והיא אחת העתיקות בעולם. צ׳ארלס דרווין למד בה (ולא סיים!).', en: 'It was founded in 1583.' },
  'b2-u1-l4': { emoji: '🎭', title: 'הפסטיבל הכי גדול בעולם', text: 'פסטיבל Fringe באדינבורו הוא פסטיבל האמנות הגדול בעולם: אלפי הופעות בכל אוגוסט, ברחובות, בפאבים ואפילו בשירותים ציבוריים!', en: 'the Edinburgh Fringe' },
  'b2-u2-l1': { emoji: '🎓', title: 'מועדוני דיבייט', text: 'למועדון הדיבייט של אוקספורד (Oxford Union) הגיעו לדבר נשיאים, מדענים ואפילו אלברט איינשטיין!', en: 'the Oxford Union' },
  'b2-u2-l2': { emoji: '😅', title: 'Hindsight', text: 'יש באנגלית מילה לחוכמה שבאה רק אחרי מעשה: hindsight. ואומרים: "Hindsight is 20/20", כלומר בדיעבד הכול ברור.', en: 'Hindsight is 20/20.' },
  'b2-u2-l3': { emoji: '🏛️', title: 'Hear, hear!', text: 'בפרלמנט הבריטי לא מוחאים כפיים. מי שמסכים עם הדובר קורא "Hear, hear!".', en: 'Hear, hear!' },
  'b2-u2-l4': { emoji: '🏆', title: 'Over the moon', text: 'כשבריטים שמחים במיוחד הם אומרים שהם over the moon, כלומר "מעל הירח".', en: "I'm over the moon!" },
  'a2-u3-l1': { emoji: '🎂', title: 'Happy birthday to you', text: 'השיר "Happy Birthday to You" הוא כנראה השיר המושר ביותר בעולם באנגלית. המנגינה שלו נכתבה כבר ב-1893, במקור לשיר בוקר טוב לגן ילדים!', en: 'Happy birthday!' },
  'a2-u3-l2': { emoji: '💌', title: 'RSVP', text: 'על הזמנות באנגלית כתוב לפעמים RSVP. זה קיצור בצרפתית שפירושו "נא להשיב": מבקשים להודיע אם תגיעו.', en: 'Please RSVP by Friday.' },
  'a2-u3-l3': { emoji: '🎁', title: 'Boxing Day', text: 'בבריטניה, היום שאחרי חג המולד נקרא Boxing Day. פעם נתנו בו קופסאות מתנה לעובדים. היום זה בעיקר יום של מבצעים בחנויות.', en: 'Boxing Day sales' },
  'a2-u3-l4': { emoji: '🎈', title: 'Many happy returns', text: 'ברכה בריטית ותיקה ליום הולדת היא "Many happy returns!", כלומר שהיום הזה יחזור אליך עוד הרבה פעמים בשמחה.', en: 'Many happy returns!' },
  'c1-u1-l1': { emoji: '🗞️', title: 'Scoop', text: 'בעיתונות, scoop זו כתבה בלעדית שאף עיתון אחר עוד לא פרסם. כל עיתונאי חולם על אחת כזאת.', en: "It's a scoop!" },
  'c1-u1-l2': { emoji: '⏰', title: 'Deadline', text: 'המילה deadline הופיעה במאה ה-19 כ"קו מוות" בבתי כלא. היום זה פשוט מועד אחרון, אבל לפעמים זה עדיין מרגיש ככה 😅', en: 'Tight deadline!' },
  'c1-u1-l3': { emoji: '✍️', title: 'Headlinese', text: 'לכותרות בעיתונים בריטיים יש "שפה" משלהן: מילים קצרות ודרמטיות כמו slam, vow ו-axe. למשל: "PM vows to axe tax".', en: 'PM vows to axe tax' },
  'c1-u2-l1': { emoji: '🎙️', title: 'On the record', text: 'כשמרואיין אומר off the record, אסור לצטט אותו בשמו. on the record פירושו שמותר לפרסם הכול עם השם שלו.', en: 'Is this off the record?' },
  'c1-u2-l2': { emoji: '⚖️', title: 'Libel', text: 'בבריטניה, חוקי לשון הרע (libel) נחשבים מהמחמירים בעולם. לכן עיתונאים בריטים מקפידים כל כך על מילים כמו allegedly.', en: 'allegedly' },
  'c1-u2-l3': { emoji: '✉️', title: 'Faithfully או sincerely?', text: 'כשפותחים ב-Dear Sir or Madam (לא יודעים את השם), חותמים Yours faithfully. כשפותחים בשם, למשל Dear Ms Brown, חותמים Yours sincerely.', en: 'Yours sincerely' },
  'c1-u2-l4': { emoji: '📚', title: 'Libraries', text: 'הספרייה הציבורית הראשונה בבריטניה שהייתה פתוחה לכולם בחינם נפתחה במנצ׳סטר ב-1852. צ׳ארלס דיקנס נאם בטקס הפתיחה!', en: 'Knowledge is power.' },
  'c1-u1-l4': { emoji: '🥖', title: 'The best thing since sliced bread', text: 'כשמשהו מעולה ומהפכני אומרים שהוא "the best thing since sliced bread", הדבר הכי טוב מאז הלחם הפרוס.', en: 'the best thing since sliced bread' },
  'b1-u1-l4': { emoji: '☕', title: 'הזמנה בבית קפה', text: 'בבית קפה בריטי לא אומרים "תן לי קפה". אומרים Could I have…? או I\'d like…, ותמיד מוסיפים please.', en: "Could I have a flat white, please?" },
};

// עובדות כלליות לתרגול החופשי (וגם כל העובדות של השיעורים)
const extraFacts: Fact[] = [
  { emoji: '🥪', title: 'מאיפה בא ה-sandwich?', text: 'הכריך קיבל את השם שלו מהרוזן של סנדוויץ\', שרצה לאכול בלי לעזוב את משחק הקלפים.', en: 'sandwich' },
  { emoji: '🔤', title: 'האות הכי נפוצה', text: 'האות הכי נפוצה באנגלית היא e. המילה הכי נפוצה? the!', en: 'the' },
  { emoji: '🌍', title: 'שפה עולמית', text: 'יותר ממיליארד וחצי אנשים מדברים אנגלית, אבל רובם לומדים אותה כשפה שנייה. בדיוק כמוך!', en: 'Do you speak English?' },
  { emoji: '💂', title: 'הזקיפים של המלך', text: 'השומרים מול ארמון בקינגהאם לובשים כובעי פרווה גבוהים שנקראים bearskins. אסור להם לחייך!', en: 'the King’s Guard' },
  { emoji: '🚇', title: 'Mind the gap', text: 'ברכבת התחתית של לונדון שומעים כל הזמן Mind the gap: "שימו לב לרווח" בין הרכבת לרציף.', en: 'Mind the gap!' },
  { emoji: '🧱', title: 'מילים מצרפתית', text: 'כמעט שליש מהמילים באנגלית מגיעות מצרפתית, כמו restaurant, menu ו-café.', en: 'restaurant · menu · café' },
  { emoji: '😴', title: 'Bob’s your uncle', text: 'ביטוי בריטי שאומר "וזהו, פשוט!". למשל: לוחצים על הכפתור, ו-Bob’s your uncle!', en: "And Bob's your uncle!" },
  { emoji: '🔇', title: 'אותיות שקטות', text: 'בהרבה מילים יש אותיות שלא שומעים: ה-k ב-knife, ה-w ב-write, וה-b ב-lamb.', en: 'knife · write · lamb' },
];

export const allFacts: Fact[] = [...Object.values(lessonFacts), ...extraFacts];
