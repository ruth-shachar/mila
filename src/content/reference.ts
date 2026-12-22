import type { Level } from './types';

// דפי עזר: טבלאות קצרות שאפשר לפתוח בכל רגע.

// פעלים חריגים: [צורה בסיסית, עבר, צורה שלישית, תרגום]
export const irregularVerbs: [string, string, string, string][] = [
  ['be', 'was / were', 'been', 'להיות'],
  ['become', 'became', 'become', 'להפוך ל־'],
  ['begin', 'began', 'begun', 'להתחיל'],
  ['break', 'broke', 'broken', 'לשבור'],
  ['bring', 'brought', 'brought', 'להביא'],
  ['build', 'built', 'built', 'לבנות'],
  ['buy', 'bought', 'bought', 'לקנות'],
  ['catch', 'caught', 'caught', 'לתפוס'],
  ['choose', 'chose', 'chosen', 'לבחור'],
  ['come', 'came', 'come', 'לבוא'],
  ['cost', 'cost', 'cost', 'לעלות (מחיר)'],
  ['cut', 'cut', 'cut', 'לחתוך'],
  ['do', 'did', 'done', 'לעשות'],
  ['draw', 'drew', 'drawn', 'לצייר'],
  ['drink', 'drank', 'drunk', 'לשתות'],
  ['drive', 'drove', 'driven', 'לנהוג'],
  ['eat', 'ate', 'eaten', 'לאכול'],
  ['fall', 'fell', 'fallen', 'ליפול'],
  ['feel', 'felt', 'felt', 'להרגיש'],
  ['find', 'found', 'found', 'למצוא'],
  ['fly', 'flew', 'flown', 'לעוף, לטוס'],
  ['forget', 'forgot', 'forgotten', 'לשכוח'],
  ['get', 'got', 'got', 'לקבל, להשיג'],
  ['give', 'gave', 'given', 'לתת'],
  ['go', 'went', 'gone', 'ללכת, לנסוע'],
  ['grow', 'grew', 'grown', 'לגדול'],
  ['have', 'had', 'had', 'שיש ל־'],
  ['hear', 'heard', 'heard', 'לשמוע'],
  ['hide', 'hid', 'hidden', 'להסתתר'],
  ['hold', 'held', 'held', 'להחזיק'],
  ['keep', 'kept', 'kept', 'לשמור'],
  ['know', 'knew', 'known', 'לדעת, להכיר'],
  ['leave', 'left', 'left', 'לעזוב'],
  ['lend', 'lent', 'lent', 'להשאיל'],
  ['let', 'let', 'let', 'לתת, להרשות'],
  ['lose', 'lost', 'lost', 'לאבד, להפסיד'],
  ['make', 'made', 'made', 'להכין, לעשות'],
  ['meet', 'met', 'met', 'לפגוש'],
  ['pay', 'paid', 'paid', 'לשלם'],
  ['put', 'put', 'put', 'לשים'],
  ['read', 'read', 'read', 'לקרוא'],
  ['ride', 'rode', 'ridden', 'לרכוב'],
  ['ring', 'rang', 'rung', 'לצלצל'],
  ['run', 'ran', 'run', 'לרוץ'],
  ['say', 'said', 'said', 'לומר'],
  ['see', 'saw', 'seen', 'לראות'],
  ['sell', 'sold', 'sold', 'למכור'],
  ['send', 'sent', 'sent', 'לשלוח'],
  ['sing', 'sang', 'sung', 'לשיר'],
  ['sit', 'sat', 'sat', 'לשבת'],
  ['sleep', 'slept', 'slept', 'לישון'],
  ['speak', 'spoke', 'spoken', 'לדבר'],
  ['spend', 'spent', 'spent', 'לבזבז, לבלות'],
  ['stand', 'stood', 'stood', 'לעמוד'],
  ['steal', 'stole', 'stolen', 'לגנוב'],
  ['swim', 'swam', 'swum', 'לשחות'],
  ['take', 'took', 'taken', 'לקחת'],
  ['teach', 'taught', 'taught', 'ללמד'],
  ['tell', 'told', 'told', 'לספר'],
  ['think', 'thought', 'thought', 'לחשוב'],
  ['throw', 'threw', 'thrown', 'לזרוק'],
  ['understand', 'understood', 'understood', 'להבין'],
  ['wake', 'woke', 'woken', 'להתעורר'],
  ['wear', 'wore', 'worn', 'ללבוש'],
  ['win', 'won', 'won', 'לנצח'],
  ['write', 'wrote', 'written', 'לכתוב'],
];

// הזמנים: שם, שם בעברית, מבנה, דוגמה ותרגום, ומתי משתמשים
export type TenseInfo = { name: string; he: string; level: Level; form: string; example: string; exampleHe: string; when: string };
export const tenses: TenseInfo[] = [
  { name: 'Present Simple', he: 'הווה פשוט', level: 'A1', form: 'I work · she works', example: 'I drink coffee every morning.', exampleHe: 'אני שותה קפה כל בוקר.', when: 'הרגלים ודברים שתמיד נכונים' },
  { name: 'Present Continuous', he: 'הווה מתמשך', level: 'A2', form: 'I am working', example: 'Noa is reading now.', exampleHe: 'נועה קוראת עכשיו.', when: 'מה שקורה ממש עכשיו' },
  { name: 'Past Simple', he: 'עבר פשוט', level: 'A2', form: 'I worked · I went', example: 'We visited London last year.', exampleHe: 'ביקרנו בלונדון בשנה שעברה.', when: 'משהו שהתחיל ונגמר בעבר, עם זמן ידוע' },
  { name: 'Past Continuous', he: 'עבר מתמשך', level: 'B1', form: 'I was working', example: 'I was cooking when you called.', exampleHe: 'בישלתי כשהתקשרת.', when: 'משהו שהיה באמצע כשמשהו אחר קרה' },
  { name: 'Future: will', he: 'עתיד עם will', level: 'B1', form: 'I will work', example: "I'm cold. I'll close the window.", exampleHe: 'קר לי. אסגור את החלון.', when: 'החלטה ברגע, הבטחה או ניחוש' },
  { name: 'Future: going to', he: 'עתיד עם going to', level: 'A2', form: 'I am going to work', example: "We're going to visit Grandma.", exampleHe: 'אנחנו הולכים לבקר את סבתא.', when: 'תוכנית שכבר החלטנו עליה' },
  { name: 'Present Perfect', he: 'הווה מושלם', level: 'B1', form: 'I have worked · she has seen', example: 'I have never been to Paris.', exampleHe: 'אף פעם לא הייתי בפריז.', when: 'ניסיון בחיים, או עבר שקשור לעכשיו (בלי זמן מדויק)' },
  { name: 'Past Perfect', he: 'עבר מושלם', level: 'B2', form: 'I had worked', example: 'The film had started when we arrived.', exampleHe: 'הסרט כבר התחיל כשהגענו.', when: 'משהו שקרה לפני משהו אחר בעבר' },
  { name: 'Present Perfect Continuous', he: 'הווה מושלם מתמשך', level: 'B2', form: 'I have been working', example: 'She has been waiting for an hour.', exampleHe: 'היא מחכה כבר שעה.', when: 'משהו שהתחיל בעבר ועדיין נמשך' },
];

// מילות קישור: [אנגלית, עברית, דוגמה]
export const linkingWords: { group: string; words: [string, string, string][] }[] = [
  { group: '➕ הוספה', words: [['and', 'ו־', 'I like tea and coffee.'], ['also', 'גם', 'She also speaks French.'], ['moreover', 'יתרה מזאת (רשמי)', 'Moreover, it is cheap.']] },
  { group: '↔️ ניגוד', words: [['but', 'אבל', 'It was cold, but sunny.'], ['although', 'למרות ש', 'Although it rained, we went out.'], ['however', 'אולם', 'However, nobody came.'], ['despite', 'למרות (+ שם עצם)', 'Despite the rain, we went out.']] },
  { group: '❓ סיבה', words: [['because', 'כי', 'I stayed home because I was ill.'], ['because of', 'בגלל (+ שם עצם)', 'We were late because of the traffic.'], ['since', 'מכיוון ש', 'Since you are here, let’s start.']] },
  { group: '➡️ תוצאה', words: [['so', 'אז, לכן', 'I was tired, so I went to bed.'], ['therefore', 'לכן (רשמי)', 'Therefore, we must act now.'], ['as a result', 'כתוצאה מכך', 'As a result, prices went up.']] },
  { group: '⏱️ זמן וסדר', words: [['first', 'קודם כל', 'First, open the box.'], ['then', 'אחר כך', 'Then, add the milk.'], ['finally', 'לבסוף', 'Finally, enjoy!'], ['while', 'בזמן ש', 'I listen to music while I cook.']] },
];

// מילות יחס: [אנגלית, עברית, דוגמה]
export const prepositions: { group: string; words: [string, string, string][] }[] = [
  { group: '🕐 זמן', words: [['at', 'בשעה, ברגע', 'at 8 o’clock · at night'], ['on', 'ביום, בתאריך', 'on Monday · on 3 May'], ['in', 'בחודש, בשנה, בעונה', 'in July · in 2026 · in the morning']] },
  { group: '📍 מקום', words: [['in', 'בתוך', 'in the box · in London'], ['on', 'על (נוגע)', 'on the table'], ['at', 'ב־ (נקודה, מקום)', 'at the station · at home'], ['under', 'מתחת ל־', 'under the bed'], ['next to', 'ליד', 'next to the bank'], ['between', 'בין', 'between the café and the shop'], ['in front of', 'מול, לפני', 'in front of the school'], ['behind', 'מאחורי', 'behind the door']] },
];

// כללי כתיבה: אותיות גדולות וסימני פיסוק
export const writingRules: { title: string; rules: [string, string][] }[] = [
  {
    title: '🔠 אות גדולה',
    rules: [
      ['בתחילת כל משפט', 'My name is Noa.'],
      ['המילה "אני", תמיד', 'Sam and I are friends.'],
      ['שמות של אנשים, ערים וארצות', 'Noa · London · Israel'],
      ['ימים וחודשים', 'Monday · July'],
      ['שפות ולאומים', 'Hebrew · English · Israeli'],
      ['אבל לא עונות השנה ומקצועות', 'summer · a teacher'],
    ],
  },
  {
    title: '❗ סימני פיסוק',
    rules: [
      ['נקודה בסוף משפט רגיל', 'I am tired.'],
      ['סימן שאלה בסוף שאלה', 'Where do you live?'],
      ['סימן קריאה להתרגשות', 'What a great day!'],
      ['פסיקים ברשימה, ולפני האחרון and', 'tea, coffee and juice'],
      ['גרש בקיצורים', "I'm · don't · can't"],
      ['גרש ו-s לשייכות', "Noa's bag"],
    ],
  },
];
