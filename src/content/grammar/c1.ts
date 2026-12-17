import type { LessonContent } from '../types';
import { choose, fill, order, speak, tip, topic } from './helpers';

// דקדוק ברמה C1 (מתקדם מאוד)
export const c1Grammar: LessonContent[] = [
  topic('g-c1-modal-perfect', 'must have, should have, might have', 'השערות וחרטות על העבר',
    tip('מודאלים על העבר', [
      ['must have + צורה שלישית = כנראה מאוד (מסקנה):', 'She must have missed the bus.'],
      ["can't have = בטוח שלא:", "He can't have finished already!"],
      ['might/may have = אולי:', 'They might have forgotten.'],
      ['should have = היה צריך (חרטה או ביקורת):', 'I should have listened to you.'],
    ], [['You must have been tired.', 'בטח היית עייף/ה.'], ['I should have called earlier.', 'הייתי צריך/ה להתקשר קודם.'], ['She might have taken the wrong train.', 'אולי היא עלתה על הרכבת הלא נכונה.']]),
    [
      fill("Sam isn't here yet. He ___ have missed the bus.", 'סאם עוד לא פה. כנראה הוא פספס את האוטובוס.', ['must', 'should', "can't"], 0, 'מסקנה כמעט בטוחה = must have.'),
      fill('I failed the test. I ___ have studied more.', 'נכשלתי במבחן. הייתי צריך/ה ללמוד יותר.', ['must', 'should', 'might'], 1, 'חרטה = should have.'),
      fill('She ___ have seen us. She was in Paris!', 'אין מצב שהיא ראתה אותנו. היא הייתה בפריז!', ["can't", 'must', 'should'], 0, "בטוח שלא = can't have."),
      choose('אולי הם שכחו.', ['They might forget.', 'They might have forgotten.', 'They might have forget.', 'They must forgot.'], 1),
      speak('I should have listened to you.', 'הייתי צריך/ה להקשיב לך.'),
    ]),

  topic('g-c1-wish', 'wish ו-if only', 'משאלות וחרטות',
    tip('I wish…', [
      ['משאלה על ההווה: wish + עבר:', 'I wish I lived closer.'],
      ['חרטה על העבר: wish + had + צורה שלישית:', 'I wish I had studied harder.'],
      ['תלונה על התנהגות של מישהו: wish + would:', 'I wish you would stop talking!'],
      ['If only = אותו דבר, אבל חזק יותר:', 'If only I had more time!'],
    ], [['I wish I could fly.', 'הלוואי שיכולתי לעוף.'], ["I wish I hadn't said that.", 'הלוואי שלא הייתי אומר/ת את זה.'], ['If only it would stop raining!', 'הלוואי שהגשם ייפסק!']]),
    [
      fill('I wish I ___ taller.', 'הלוואי שהייתי גבוה/ה יותר.', ['am', 'were', 'will be'], 1, 'משאלה על ההווה: wish + were.'),
      fill('I wish I ___ said that. It was rude.', 'הלוואי שלא הייתי אומר/ת את זה. זה היה גס.', ["didn't", "hadn't", "haven't"], 1, 'חרטה על העבר: wish + had (not) + צורה שלישית.'),
      fill('I wish you ___ stop interrupting me!', 'הלוואי שתפסיק/י להפריע לי!', ['will', 'would', 'are'], 1, 'תלונה על התנהגות: wish + would.'),
      choose('הלוואי שהיה לי יותר זמן.', ['I wish I have more time.', 'I wish I had more time.', 'I wish I will have more time.', 'I wish I having more time.'], 1),
    ]),

  topic('g-c1-inversion', 'היפוך לשם הדגשה', 'Never have I… · Not only…',
    tip('Inversion: היפוך הסדר בשביל הדגשה (בעיקר בכתיבה ובנאומים)', [
      ['אחרי מילה שלילית בתחילת המשפט, הופכים את הסדר כמו בשאלה:', 'Never have I seen such a beautiful city.'],
      ['Not only … but also:', 'Not only is she smart, but she is also kind.'],
      ['Rarely, Seldom, Hardly … when:', 'Hardly had we arrived when it started to rain.'],
    ], [['Never have I been so happy.', 'מעולם לא הייתי כל כך שמח/ה.'], ['Rarely do we see such talent.', 'רק לעתים רחוקות רואים כזה כישרון.'], ['Not only did he lie, but he also blamed me.', 'לא רק שהוא שיקר, הוא גם האשים אותי.']]),
    [
      fill('Never ___ I seen such a big crowd.', 'מעולם לא ראיתי קהל כל כך גדול.', ['have', 'did', 'had been'], 0, 'אחרי Never בהתחלה: have I (היפוך).'),
      fill('Not only ___ she sing, but she also dances.', 'לא רק שהיא שרה, היא גם רוקדת.', ['does', 'is', 'has'], 0, 'Not only + does + she + sing.'),
      choose('רק לעתים רחוקות אנחנו הולכים לקולנוע.', ['Rarely we go to the cinema.', 'Rarely do we go to the cinema.', 'Rarely go we to the cinema.', 'Rarely we do go to the cinema.'], 1),
      order('מעולם לא הייתי כל כך עייף/ה.', 'Never have I been so tired.', ['did']),
    ]),

  topic('g-c1-cleft', 'הדגשה: What I need is…', 'Cleft sentences',
    tip('משפטי הדגשה', [
      ['What … is/was: מדגישים את הדבר החשוב:', 'What I need is a holiday.'],
      ['It is/was … that/who: מדגישים מי או מה:', 'It was Sam who broke the window.'],
      ['All … is: "כל מה ש…":', 'All I want is some sleep.'],
    ], [['What I love about London is the parks.', 'מה שאני אוהב/ת בלונדון זה הפארקים.'], ['It was Grandma Ruth who taught me to cook.', 'זו הייתה סבתא רות שלימדה אותי לבשל.'], ['All I want is some sleep.', 'כל מה שאני רוצה זה קצת שינה.']]),
    [
      fill('___ I need is a long holiday.', 'מה שאני צריך/ה זה חופשה ארוכה.', ['What', 'That', 'Which'], 0, 'What … is: מדגיש את מה שצריך.'),
      fill('It was Sam ___ ate the cake!', 'זה היה סאם שאכל את העוגה!', ['who', 'what', 'which'], 0, 'It was + אדם + who.'),
      choose('כל מה שאני רוצה זה לישון.', ['All I want is to sleep.', 'All what I want is sleep.', 'What all I want is sleep.', 'All I want it is sleep.'], 0),
      speak('What I love about London is the parks.', 'מה שאני אוהב/ת בלונדון זה הפארקים.'),
    ]),
];
