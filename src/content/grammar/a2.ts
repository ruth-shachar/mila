import type { LessonContent } from '../types';
import { choose, fill, listen, order, speak, tip, topic } from './helpers';

// דקדוק ברמה A2 (בסיסי)
export const a2Grammar: LessonContent[] = [
  topic('g-a2-past-regular', 'עבר פשוט: ed', 'I played · she walked',
    tip('Past Simple: פעלים רגילים', [
      ['מדברים על משהו שקרה ונגמר בעבר. מוסיפים ed לפועל:', 'play → played'],
      ['אותה צורה לכל הגופים (אין s!):', 'I played · she played · they played'],
      ['פועל שנגמר ב-e: מוסיפים רק d:', 'like → liked'],
      ['מילים שמראות עבר:', 'yesterday · last week · two days ago'],
    ], [['I watched a film yesterday.', 'ראיתי סרט אתמול.'], ['We walked to the park.', 'הלכנו לפארק.'], ['She cooked dinner.', 'היא בישלה ארוחת ערב.']]),
    [
      fill('Yesterday I ___ football with Sam.', 'אתמול שיחקתי כדורגל עם סאם.', ['play', 'played', 'plays'], 1, 'אתמול = עבר, אז ed.'),
      fill('She ___ the film last night.', 'היא אהבה את הסרט אתמול בלילה.', ['likeed', 'liked', 'likes'], 1, 'like נגמר ב-e, אז מוסיפים רק d.'),
      choose('הם בישלו ארוחת ערב.', ['They cook dinner.', 'They cooked dinner.', 'They cooks dinner.', 'They cookeded dinner.'], 1),
      order('ראיתי סרט אתמול.', 'I watched a film yesterday.', ['watch']),
      listen('We walked to school.', ['We walk to school.', 'We walked to school.', 'We worked at school.'], 1),
    ]),

  topic('g-a2-past-irregular', 'עבר פשוט: פעלים חריגים', 'go → went · eat → ate',
    tip('פעלים חריגים בעבר', [
      ['הרבה פעלים נפוצים לא מקבלים ed. צריך פשוט לזכור אותם:', 'go → went · see → saw'],
      ['עוד כמה חשובים:', 'eat → ate · have → had · make → made'],
      ['ועוד:', 'buy → bought · come → came · take → took'],
      ['גם הם אותו דבר לכל הגופים:', 'I went · Sam went · they went'],
    ], [['We went to the beach.', 'הלכנו לחוף.'], ['Leo ate my sandwich!', 'ליאו אכל לי את הכריך!'], ['I saw Sam yesterday.', 'ראיתי את סאם אתמול.']]),
    [
      fill('Last summer we ___ to Scotland.', 'בקיץ שעבר נסענו לסקוטלנד.', ['goed', 'went', 'go'], 1, 'go הוא חריג: בעבר went.'),
      fill('Leo ___ all the chicken!', 'ליאו אכל את כל העוף!', ['eated', 'ate', 'eats'], 1, 'eat הוא חריג: בעבר ate.'),
      fill('I ___ a new phone last week.', 'קניתי טלפון חדש בשבוע שעבר.', ['buyed', 'bought', 'buy'], 1, 'buy הוא חריג: בעבר bought.'),
      choose('ראיתי את נועה בפארק.', ['I seed Noa in the park.', 'I saw Noa in the park.', 'I see Noa in the park yesterday.', 'I sawed Noa in the park.'], 1),
      order('היה לנו יום נהדר.', 'We had a great day.', ['have']),
      speak('We went to the beach yesterday.', 'הלכנו לחוף אתמול.'),
    ]),

  topic('g-a2-past-questions', "עבר: did ו-didn't", 'Did you…? · I didn\'t…',
    tip('שאלות ושלילה בעבר', [
      ['שאלה בעבר: Did בהתחלה, והפועל בצורה הבסיסית:', 'Did you see the film?'],
      ["שלילה: didn't + הפועל בצורה הבסיסית:", "I didn't go to school."],
      ['טעות נפוצה: לא אומרים did went. אחרי did הפועל לא בעבר:', 'Did you go? (ולא Did you went?)'],
    ], [['Did you sleep well?', 'ישנת טוב?'], ["She didn't call me.", 'היא לא התקשרה אליי.'], ['Where did you go?', 'לאן הלכת?']]),
    [
      fill('___ you like the cake?', 'אהבת את העוגה?', ['Do', 'Did', 'Was'], 1, 'שאלה בעבר מתחילה ב-Did.'),
      fill("I didn't ___ my homework.", 'לא הכנתי את שיעורי הבית.', ['did', 'do', 'done'], 1, "אחרי didn't הפועל בצורה הבסיסית: do."),
      fill('Did Sam ___ to the party?', 'סאם בא למסיבה?', ['came', 'come', 'comes'], 1, 'אחרי Did: come (ולא came).'),
      choose('לא ראיתי אותו.', ["I didn't saw him.", "I didn't see him.", "I don't saw him.", 'I not see him.'], 1),
      order('לאן הלכת אתמול?', 'Where did you go yesterday?', ['went']),
    ]),

  topic('g-a2-continuous', 'Present Continuous', 'I am eating (עכשיו)',
    tip('מה קורה עכשיו', [
      ['למה שקורה ממש עכשיו: am/is/are + פועל עם ing:', 'I am eating.'],
      ['עם he/she/it משתמשים ב-is:', 'Leo is sleeping.'],
      ['ההבדל מהווה הפשוט: הרגל מול עכשיו:', 'I play football every day. · I am playing football now.'],
    ], [['Sam is cooking.', 'סאם מבשל (עכשיו).'], ['We are watching a film.', 'אנחנו צופים בסרט (עכשיו).'], ['What are you doing?', 'מה את/ה עושה (עכשיו)?']]),
    [
      fill('Look! Leo ___ on the sofa.', 'תראו! ליאו ישן על הספה.', ['sleeps', 'is sleeping', 'sleep'], 1, 'קורה עכשיו (תראו!), אז is + ing.'),
      fill('I ___ my homework right now.', 'אני עושה עכשיו את שיעורי הבית.', ['am doing', 'do', 'doing'], 0, 'right now = עכשיו, אז am + ing.'),
      fill('Sam ___ football every Saturday.', 'סאם משחק כדורגל כל שבת.', ['is playing', 'plays', 'playing'], 1, 'כל שבת = הרגל, אז הווה פשוט.'),
      choose('מה את/ה עושה?', ['What do you doing?', 'What are you doing?', 'What you are doing?', 'What is you doing?'], 1),
      order('אנחנו צופים בסרט.', 'We are watching a film.', ['watch']),
      listen('She is reading a book.', ['She is reading a book.', 'She reads a book.', 'She is riding a bike.'], 0),
    ]),

  topic('g-a2-compare', 'השוואות: bigger, the biggest', 'יותר… · הכי…',
    tip('יותר מ- והכי', [
      ['מילה קצרה: מוסיפים er ומשתמשים ב-than ("מ-"):', 'London is bigger than Tel Aviv.'],
      ['הכי: the + est:', 'Sam is the tallest in the class.'],
      ['מילה ארוכה: more / the most:', 'more expensive · the most beautiful'],
      ['חריגים:', 'good → better → the best · bad → worse → the worst'],
    ], [['Leo is smaller than Sam’s dog.', 'ליאו קטן יותר מהכלב של סאם.'], ['This is the best cake!', 'זו העוגה הכי טובה!'], ['Paris is more expensive.', 'פריז יקרה יותר.']]),
    [
      fill('Sam is ___ than Noa.', 'סאם גבוה יותר מנועה.', ['tall', 'taller', 'tallest'], 1, 'השוואה בין שניים: er + than.'),
      fill('This is the ___ day of my life!', 'זה היום הכי טוב בחיים שלי!', ['good', 'better', 'best'], 2, 'good הוא חריג: הכי טוב = the best.'),
      fill('This phone is ___ expensive than that one.', 'הטלפון הזה יקר יותר מההוא.', ['more', 'most', '-er'], 0, 'expensive מילה ארוכה, אז more.'),
      choose('היום חם יותר מאתמול.', ['Today is hotter than yesterday.', 'Today is more hot than yesterday.', 'Today is hottest yesterday.', 'Today is hot than yesterday.'], 0),
      order('היא התלמידה הכי חכמה בכיתה.', 'She is the smartest student in the class.', ['more']),
    ]),

  topic('g-a2-going-to', 'עתיד: going to', 'I am going to…',
    tip('תוכניות לעתיד', [
      ['כשיש תוכנית: am/is/are + going to + פועל:', 'I am going to visit Grandma.'],
      ['גם כשרואים שמשהו עומד לקרות:', 'Look at the clouds! It is going to rain.'],
      ['שלילה ושאלה כמו ב-to be:', "I'm not going to… · Are you going to…?"],
    ], [['We are going to travel to Italy.', 'אנחנו הולכים לטוס לאיטליה.'], ['Is Sam going to come?', 'סאם הולך לבוא?'], ["I'm not going to eat that!", 'אני לא הולך/ת לאכול את זה!']]),
    [
      fill('Tomorrow I ___ going to visit Grandma Ruth.', 'מחר אני הולך/ת לבקר את סבתא רות.', ['am', 'is', 'are'], 0, 'עם I: am going to.'),
      fill('Look at those clouds! It ___ rain.', 'תראו את העננים! הולך לרדת גשם.', ['is going to', 'going to', 'goes to'], 0, 'רואים שזה עומד לקרות: is going to.'),
      choose('הם הולכים לקנות מכונית.', ['They going to buy a car.', 'They are going to buy a car.', 'They are going buy a car.', 'They is going to buy a car.'], 1),
      order('את/ה הולך/ת לבוא למסיבה?', 'Are you going to come to the party?', ['Do']),
      speak("I'm going to learn English every day.", 'אני הולך/ת ללמוד אנגלית כל יום.'),
    ]),

  topic('g-a2-quantity', 'some, any, much, many', 'כמה ומהכמות',
    tip('כמה? some, any, much, many', [
      ['some = קצת/כמה, במשפט חיובי:', 'I have some money.'],
      ['any = בשאלה ובשלילה:', "Do you have any milk? · I don't have any time."],
      ['many לדברים שאפשר לספור (books, friends):', 'How many friends do you have?'],
      ['much לדברים שאי אפשר לספור (water, money, time):', 'How much water do you drink?'],
    ], [['There are some apples.', 'יש כמה תפוחים.'], ["We don't have any bread.", 'אין לנו לחם בכלל.'], ['How much is it?', 'כמה זה עולה?']]),
    [
      fill('Do you have ___ brothers?', 'יש לך אחים?', ['some', 'any', 'much'], 1, 'בשאלה משתמשים ב-any.'),
      fill('I have ___ friends in London.', 'יש לי כמה חברים בלונדון.', ['any', 'some', 'much'], 1, 'משפט חיובי: some.'),
      fill('How ___ water do you drink a day?', 'כמה מים את/ה שותה ביום?', ['many', 'much', 'any'], 1, 'מים אי אפשר לספור, אז much.'),
      fill('How ___ books are on the table?', 'כמה ספרים יש על השולחן?', ['much', 'many', 'some'], 1, 'ספרים אפשר לספור, אז many.'),
      choose('אין לי זמן בכלל.', ["I don't have some time.", "I don't have any time.", "I don't have many time.", 'I have any time.'], 1),
    ]),
];
