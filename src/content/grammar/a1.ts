import type { LessonContent } from '../types';
import { choose, fill, listen, order, speak, tip, topic } from './helpers';

// דקדוק ברמה A1 (מתחילים)
export const a1Grammar: LessonContent[] = [
  topic('g-a1-be', 'am, is, are', 'הפועל "להיות"',
    tip('הפועל to be: am, is, are', [
      ['בעברית אומרים "אני סטודנט" בלי פועל. באנגלית חייבים פועל באמצע:', 'I am a student.'],
      ['I הולך עם am:', 'I am happy.'],
      ['he, she, it (ושם של אחד) הולכים עם is:', 'Sam is funny.'],
      ['you, we, they (ורבים) הולכים עם are:', 'We are friends.'],
      ['בדיבור מקצרים:', "I'm · she's · they're"],
    ], [['I am from Israel.', 'אני מישראל.'], ['Leo is a cat.', 'ליאו הוא חתול.'], ['They are in London.', 'הם בלונדון.']]),
    [
      fill('I ___ sixteen.', 'אני בן/בת 16.', ['am', 'is', 'are'], 0, 'עם I תמיד am.'),
      fill('Grandma Ruth ___ very kind.', 'סבתא רות מאוד נחמדה.', ['am', 'is', 'are'], 1, 'סבתא רות = she, אז is.'),
      fill('Noa and Sam ___ neighbours.', 'נועה וסאם שכנים.', ['is', 'am', 'are'], 2, 'שני אנשים = they, אז are.'),
      choose('אני עייף/ה.', ['I tired.', 'I am tired.', 'I is tired.', 'Am I tired.'], 1),
      order('אנחנו בבית.', 'We are at home.', ['is']),
      fill('Leo ___ hungry again!', 'ליאו שוב רעב!', ['are', 'is', 'be'], 1, 'ליאו = he (או it), אז is.'),
      speak("I'm happy to be here.", 'אני שמח/ה להיות כאן.'),
    ]),

  topic('g-a1-articles', 'a, an, the', 'מילות היידוע',
    tip('a, an או the?', [
      ['a = "אחד/איזשהו", לפני מילה שמתחילה בעיצור:', 'a cat · a book'],
      ['an = אותו דבר, אבל לפני מילה שמתחילה בתנועה (a, e, i, o, u):', 'an apple · an egg'],
      ['the = ה׳ הידיעה, כשמדברים על משהו מסוים שכבר יודעים עליו:', 'The cat is on the sofa.'],
      ['בעברית אין "a". באנגלית לא אומרים "I have cat", אלא:', 'I have a cat.'],
    ], [['I have a dog.', 'יש לי כלב.'], ['She eats an apple.', 'היא אוכלת תפוח.'], ['The dog is in the garden.', 'הכלב בגינה.']]),
    [
      fill('I have ___ brother.', 'יש לי אח.', ['a', 'an', '-'], 0, 'brother מתחיל בעיצור (b), אז a.'),
      fill('Can I have ___ egg?', 'אפשר לקבל ביצה?', ['a', 'an', 'the'], 1, 'egg מתחיל בתנועה (e), אז an.'),
      fill('Close ___ door, please.', 'סגרו את הדלת, בבקשה.', ['a', 'an', 'the'], 2, 'מדברים על דלת מסוימת (הדלת הזאת), אז the.'),
      choose('היא מורה.', ['She is teacher.', 'She is a teacher.', 'She is an teacher.', 'She a teacher.'], 1),
      fill('Sam has ___ orange bag.', 'לסאם יש תיק כתום.', ['a', 'an', '-'], 1, 'המילה שאחרי an היא orange, שמתחילה בתנועה.'),
      order('השמש חמה.', 'The sun is hot.', ['a']),
    ]),

  topic('g-a1-plural', 'רבים: s, es', 'cat → cats',
    tip('איך עושים רבים', [
      ['בדרך כלל מוסיפים s:', 'a cat → two cats'],
      ['אחרי s, sh, ch, x מוסיפים es:', 'a bus → buses · a box → boxes'],
      ['עיצור + y: מחליפים ל-ies:', 'a baby → babies'],
      ['יש מילים מיוחדות שצריך לזכור:', 'man → men · child → children · foot → feet'],
    ], [['I have two sisters.', 'יש לי שתי אחיות.'], ['There are three boxes.', 'יש שלושה ארגזים.'], ['The children are in the park.', 'הילדים בפארק.']]),
    [
      fill('I have two ___.', 'יש לי שני חתולים.', ['cat', 'cats', 'cates'], 1, 'רוב המילים: מוסיפים s.'),
      fill('There are three ___ in the room.', 'יש שלושה ארגזים בחדר.', ['boxs', 'boxes', 'box'], 1, 'אחרי x מוסיפים es.'),
      fill('The ___ are sleeping.', 'התינוקות ישנים.', ['babys', 'babies', 'baby'], 1, 'baby: עיצור + y, אז ies.'),
      choose('הילדים משחקים.', ['The childs are playing.', 'The children are playing.', 'The child are playing.', 'The childrens are playing.'], 1),
      fill('Two ___ are at the door.', 'שני גברים בדלת.', ['mans', 'men', 'man'], 1, 'man היא מילה מיוחדת: הרבים הוא men.'),
      listen('There are two buses.', ['There are two buses.', 'There is a bus.', 'There are two boxes.'], 0),
    ]),

  topic('g-a1-present', 'Present Simple', 'I work · she works',
    tip('הווה פשוט: מה עושים בדרך כלל', [
      ['משתמשים בו להרגלים ולדברים שתמיד נכונים:', 'I drink tea every morning.'],
      ['עם he, she, it מוסיפים s לפועל:', 'Sam plays football.'],
      ['פעלים שנגמרים ב-o, sh, ch מקבלים es:', 'go → goes · watch → watches'],
      ['have הופך ל-has:', 'Noa has a brother.'],
    ], [['We live in London.', 'אנחנו גרים בלונדון.'], ['She works in a café.', 'היא עובדת בבית קפה.'], ['Leo sleeps all day.', 'ליאו ישן כל היום.']]),
    [
      fill('Sam ___ football every day.', 'סאם משחק כדורגל כל יום.', ['play', 'plays', 'playing'], 1, 'סאם = he, אז מוסיפים s.'),
      fill('I ___ to school by bus.', 'אני נוסע/ת לבית הספר באוטובוס.', ['go', 'goes', 'going'], 0, 'עם I הפועל נשאר כמו שהוא.'),
      fill('Grandma Ruth ___ TV in the evening.', 'סבתא רות צופה בטלוויזיה בערב.', ['watch', 'watchs', 'watches'], 2, 'watch נגמר ב-ch, אז es.'),
      choose('היא גרה בלונדון.', ['She live in London.', 'She lives in London.', 'She living in London.', 'She is live in London.'], 1),
      order('אנחנו אוכלים ארוחת ערב בשבע.', 'We eat dinner at seven.', ['eats']),
      fill('My brother ___ a new phone.', 'לאח שלי יש טלפון חדש.', ['have', 'has', 'haves'], 1, 'עם he, have הופך ל-has.'),
      speak('She works in a café.', 'היא עובדת בבית קפה.'),
    ]),

  topic('g-a1-questions', 'שאלות ושלילה עם do', 'Do you…? · I don\'t…',
    tip('שאלות ושלילה בהווה פשוט', [
      ['שאלה: מתחילים ב-Do:', 'Do you like tea?'],
      ['עם he, she, it: מתחילים ב-Does, והפועל בלי s:', 'Does Sam like tea?'],
      ["שלילה: don't (או doesn't עם he/she/it), והפועל בלי s:", "Leo doesn't like water."],
      ['תשובות קצרות:', "Yes, I do. · No, she doesn't."],
    ], [['Do you speak English?', 'את/ה מדבר/ת אנגלית?'], ['Does she live here?', 'היא גרה פה?'], ["I don't eat meat.", 'אני לא אוכל/ת בשר.']]),
    [
      fill('___ you like football?', 'את/ה אוהב/ת כדורגל?', ['Do', 'Does', 'Are'], 0, 'עם you שואלים עם Do.'),
      fill('___ Noa speak Hebrew?', 'נועה מדברת עברית?', ['Do', 'Does', 'Is'], 1, 'נועה = she, אז Does.'),
      fill('Does Sam ___ in London?', 'סאם גר בלונדון?', ['live', 'lives', 'living'], 0, 'אחרי Does הפועל חוזר לצורה הבסיסית, בלי s.'),
      choose('הוא לא אוהב קפה.', ["He don't like coffee.", "He doesn't likes coffee.", "He doesn't like coffee.", 'He not like coffee.'], 2),
      order('את/ה גר/ה כאן?', 'Do you live here?', ['Does']),
      fill('No, I ___.', 'לא (תשובה קצרה ל-Do you...?).', ["don't", "doesn't", 'not'], 0, "תשובה קצרה עם I: No, I don't."),
    ]),

  topic('g-a1-this', 'this, that, these, those', 'זה, ההוא, אלה',
    tip('קרוב או רחוק, אחד או הרבה', [
      ['this = זה (קרוב, אחד):', 'This is my bag.'],
      ['that = ההוא (רחוק, אחד):', 'That is Sam’s house.'],
      ['these = אלה (קרובים, הרבה):', 'These are my shoes.'],
      ['those = ההם (רחוקים, הרבה):', 'Those are Grandma’s flowers.'],
    ], [['This cake is great!', 'העוגה הזאת מעולה!'], ['That car is red.', 'המכונית ההיא אדומה.'], ['These books are new.', 'הספרים האלה חדשים.']]),
    [
      fill('___ is my phone. (בידיים שלי)', 'זה הטלפון שלי.', ['This', 'These', 'Those'], 0, 'אחד וקרוב = this.'),
      fill('___ are my shoes. (לידי)', 'אלה הנעליים שלי.', ['This', 'That', 'These'], 2, 'כמה וקרובים = these.'),
      fill('Look at ___ bird on the roof!', 'תראו את הציפור ההיא על הגג!', ['this', 'that', 'these'], 1, 'אחת ורחוקה = that.'),
      choose('הפרחים ההם יפים.', ['That flowers are beautiful.', 'Those flowers are beautiful.', 'This flowers are beautiful.', 'These flower are beautiful.'], 1),
      order('הספרים האלה חדשים.', 'These books are new.', ['This']),
    ]),
];
