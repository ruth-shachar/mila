import type { LessonContent } from '../types';
import { choose, fill, listen, order, speak, tip, topic } from './helpers';

// דקדוק ברמה B1 (בינוני)
export const b1Grammar: LessonContent[] = [
  topic('g-b1-perfect', 'Present Perfect', 'I have seen · She has been',
    tip('Present Perfect: עבר שמחובר להווה', [
      ['have/has + הצורה השלישית של הפועל:', 'I have seen this film.'],
      ['לניסיון בחיים (בלי לציין מתי):', 'Have you ever been to Paris?'],
      ['למשהו שהתחיל בעבר ועדיין נמשך, עם for/since:', 'I have lived here since 2020.'],
      ['for = במשך (כמה זמן). since = מאז (נקודת התחלה):', 'for two years · since Monday'],
    ], [['She has finished her work.', 'היא סיימה את העבודה שלה.'], ["I've never eaten sushi.", 'אף פעם לא אכלתי סושי.'], ['We have known Sam for a year.', 'אנחנו מכירים את סאם כבר שנה.']]),
    [
      fill('I have ___ this film three times.', 'ראיתי את הסרט הזה שלוש פעמים.', ['saw', 'seen', 'see'], 1, 'have + צורה שלישית: seen.'),
      fill('Noa ___ lived in London since June.', 'נועה גרה בלונדון מאז יוני.', ['have', 'has', 'is'], 1, 'נועה = she, אז has.'),
      fill('We have been friends ___ five years.', 'אנחנו חברים כבר חמש שנים.', ['since', 'for', 'from'], 1, 'משך זמן (חמש שנים) = for.'),
      fill('I have worked here ___ 2022.', 'אני עובד/ת כאן מאז 2022.', ['for', 'since', 'in'], 1, 'נקודת התחלה (2022) = since.'),
      choose('היית פעם באיטליה?', ['Did you ever be in Italy?', 'Have you ever been to Italy?', 'Were you ever to Italy?', 'Have you ever went to Italy?'], 1),
      order('אף פעם לא אכלתי סושי.', "I've never eaten sushi.", ['ate']),
    ]),

  topic('g-b1-perfect-vs-past', 'Present Perfect או Past Simple?', 'have seen או saw?',
    tip('מתי להשתמש בכל אחד', [
      ['Past Simple: כשאומרים מתי בדיוק (yesterday, in 2019, last week):', 'I saw Sam yesterday.'],
      ['Present Perfect: בלי זמן מדויק, או כשזה משפיע על עכשיו:', "I've visited Rome. · I've lost my keys!"],
      ['אחרי ago ובשאלות עם When תמיד Past Simple:', 'I moved here two years ago.'],
    ], [['I lost my keys yesterday.', 'איבדתי את המפתחות אתמול.'], ["I've lost my keys!", 'איבדתי את המפתחות! (ועדיין אין לי)'], ['When did you arrive?', 'מתי הגעת?']]),
    [
      fill('I ___ Sam yesterday.', 'פגשתי את סאם אתמול.', ['have met', 'met', 'meet'], 1, 'yesterday = זמן מדויק, אז Past Simple.'),
      fill('I have never ___ to Japan.', 'אף פעם לא הייתי ביפן.', ['been', 'went', 'go'], 0, 'ניסיון בחיים בלי זמן: have been.'),
      fill('She moved to London two years ___.', 'היא עברה ללונדון לפני שנתיים.', ['ago', 'since', 'for'], 0, 'לפני X זמן = ago, עם Past Simple.'),
      choose('מתי הגעת?', ['When have you arrived?', 'When did you arrive?', 'When you arrived?', 'When have you arrive?'], 1),
      fill("Oh no! I ___ my phone. I can't find it.", 'אוי לא! איבדתי את הטלפון. אני לא מוצא/ת אותו.', ['lost', 'have lost', 'lose'], 1, 'משפיע על עכשיו (אין טלפון), בלי זמן מדויק: Present Perfect.'),
    ]),

  topic('g-b1-will', 'עתיד: will או going to?', 'החלטה ברגע מול תוכנית',
    tip('will או going to', [
      ['will: החלטה ברגע הדיבור, הבטחה, או הצעה:', "I'll help you! · I'll call you later."],
      ['will גם לניחוש או תחזית:', 'I think it will rain.'],
      ['going to: תוכנית שכבר החלטנו עליה:', "I'm going to study medicine."],
      ["השלילה של will היא won't:", "I won't tell anyone."],
    ], [["The phone is ringing. I'll answer it!", 'הטלפון מצלצל. אני אענה!'], ["I'm going to visit Paris next month.", 'אני נוסע/ת לפריז בחודש הבא (תוכנית).'], ["Don't worry, I won't be late.", 'אל תדאג/י, אני לא אאחר.']]),
    [
      fill("It's cold. ___ close the window.", 'קר. אני אסגור את החלון.', ["I'll", "I'm going to", 'I'], 0, 'החלטה ברגע הדיבור: will.'),
      fill('We ___ visit Grandma next Sunday. We planned it.', 'אנחנו הולכים לבקר את סבתא ביום ראשון הבא. תכננו את זה.', ['will', 'are going to', 'go to'], 1, 'תוכנית שכבר קבענו: going to.'),
      fill('I promise I ___ tell anyone.', 'אני מבטיח/ה שלא אספר לאף אחד.', ["won't", "don't", 'not will'], 0, "הבטחה בשלילה: won't."),
      choose('אני חושב/ת שהיא תצליח.', ['I think she will succeed.', 'I think she succeeds will.', 'I think she going to succeed.', 'I think she will succeeds.'], 0),
      speak("Don't worry, I'll help you.", 'אל תדאג/י, אני אעזור לך.'),
    ]),

  topic('g-b1-first-conditional', 'משפטי תנאי: If + will', 'If it rains, we will…',
    tip('תנאי אמיתי (First Conditional)', [
      ['לדבר שבאמת יכול לקרות: If + הווה, will + פועל:', 'If it rains, we will stay home.'],
      ['טעות נפוצה: אחרי If לא שמים will:', 'If it rains (ולא If it will rain)'],
      ['אפשר גם להפוך את הסדר (בלי פסיק):', 'We will stay home if it rains.'],
    ], [['If you study, you will pass.', 'אם תלמד/י, תעבור/י.'], ["If I see Sam, I'll tell him.", 'אם אראה את סאם, אגיד לו.'], ["If it's sunny, we'll go to the beach.", 'אם יהיה שמשי, נלך לחוף.']]),
    [
      fill('If it ___ tomorrow, we will stay at home.', 'אם ירד גשם מחר, נישאר בבית.', ['rains', 'will rain', 'rained'], 0, 'אחרי If: הווה (rains), לא will.'),
      fill('If you practise every day, you ___ improve.', 'אם תתרגל/י כל יום, תשתפר/י.', ['will', 'would', 'are'], 0, 'בחלק השני: will.'),
      choose('אם אראה אותה, אגיד לה.', ['If I will see her, I tell her.', 'If I see her, I will tell her.', 'If I saw her, I tell her.', 'If I see her, I tell her will.'], 1),
      order('נלך לחוף אם יהיה שמשי.', "We'll go to the beach if it's sunny.", ['will']),
      listen('If you call me, I will come.', ['If you call me, I will come.', 'If you called me, I would come.', 'When you call me, I come.'], 0),
    ]),

  topic('g-b1-modals', 'should, must, have to', 'כדאי, חייב, צריך',
    tip('נותנים עצה וחובה', [
      ['should = כדאי (עצה):', 'You should drink more water.'],
      ['must = חייב (חובה חזקה, לרוב מהדובר או מחוק):', 'You must wear a seatbelt.'],
      ['have to = צריך (חובה מבחוץ):', 'I have to work tomorrow.'],
      ["don't have to = לא חייבים (אבל אפשר). mustn't = אסור!", "You don't have to come. · You mustn't smoke here."],
    ], [['You should see a doctor.', 'כדאי לך ללכת לרופא.'], ['I have to go now.', 'אני צריך/ה ללכת עכשיו.'], ["You mustn't touch that!", 'אסור לגעת בזה!']]),
    [
      fill('You look tired. You ___ go to bed.', 'את/ה נראה/ית עייף/ה. כדאי לך ללכת לישון.', ['should', "mustn't", 'have'], 0, 'עצה = should.'),
      fill('Tomorrow is Saturday. I ___ go to work.', 'מחר שבת. אני לא צריך/ה ללכת לעבודה.', ["mustn't", "don't have to", "shouldn't"], 1, "לא חייבים (אבל אפשר) = don't have to."),
      fill('You ___ smoke in the hospital.', 'אסור לעשן בבית החולים.', ["mustn't", "don't have to", 'should'], 0, "אסור = mustn't."),
      fill('She ___ to wear a uniform at school.', 'היא צריכה ללבוש תלבושת אחידה בבית הספר.', ['has', 'must', 'should'], 0, 'have to עם she: has to.'),
      choose('כדאי לך לנסות את העוגה.', ['You should to try the cake.', 'You should try the cake.', 'You should trying the cake.', 'You must to try the cake.'], 1),
    ]),

  topic('g-b1-relative', 'who, which, that', 'מילות חיבור: ש…',
    tip('מתארים מי או מה: who, which, that', [
      ['who לאנשים:', 'Sam is the boy who lives next door.'],
      ['which לדברים ולבעלי חיים:', 'This is the cake which Grandma made.'],
      ['that מתאים לשניהם (בדיבור הכי נפוץ):', 'the girl that I met · the book that I read'],
    ], [['Kate is the woman who owns the café.', 'קייט היא האישה שבית הקפה שייך לה.'], ['I lost the bag that you gave me.', 'איבדתי את התיק שנתת לי.'], ['Leo is a cat which loves fish.', 'ליאו הוא חתול שאוהב דגים.']]),
    [
      fill('Sam is the boy ___ lives next door.', 'סאם הוא הילד שגר בבית ליד.', ['who', 'which', 'where'], 0, 'מדברים על אדם: who.'),
      fill('This is the phone ___ I bought yesterday.', 'זה הטלפון שקניתי אתמול.', ['who', 'which', 'what'], 1, 'מדברים על דבר: which (או that).'),
      fill('Where is the book ___ was on the table?', 'איפה הספר שהיה על השולחן?', ['that', 'who', 'what'], 0, 'that מתאים לדברים.'),
      choose('זאת האישה שעובדת בבית הקפה.', ['This is the woman which works in the café.', 'This is the woman who works in the café.', 'This is the woman what works in the café.', 'This is the woman who work in the café.'], 1),
      order('ליאו הוא חתול שאוהב דגים.', 'Leo is a cat that loves fish.', ['who']),
    ]),
];
