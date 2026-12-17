import type { BankTopic } from './types';

// בנק המילים והמשפטים של רמה C1 (מתקדם מאוד)
export const c1Topics: BankTopic[] = [
  {
    id: 'c1-idioms',
    level: 'C1',
    title: 'ביטויים',
    words: [
      ['a piece of cake', 'קלי קלות'],
      ['break the ice', 'לשבור את הקרח'],
      ['on the fence', 'מתלבט/ת, לא החלטי'],
      ['hit the books', 'לשבת ללמוד ברצינות'],
      ['under the weather', 'לא מרגיש/ה טוב'],
      ['a blessing in disguise', 'מזל בתחפושת (רע שיצא לטובה)'],
      ['once in a blue moon', 'פעם ביובל'],
      ['the last straw', 'הקש ששבר את גב הגמל'],
    ],
    sentences: [
      ['The exam was [a piece of cake]!', 'המבחן היה קלי קלות!'],
      ['Sam told a joke to [break the ice].', 'סאם סיפר בדיחה כדי לשבור את הקרח.'],
      ["I'm still [on the fence] about the job offer.", 'אני עדיין מתלבט/ת לגבי הצעת העבודה.'],
      ['I need to [hit the books] before the test.', 'אני צריך/ה לשבת ללמוד ברצינות לפני המבחן.'],
      ["I'm feeling a bit [under the weather] today.", 'אני לא ממש מרגיש/ה טוב היום.'],
      ['We only eat out [once in a blue moon].', 'אנחנו אוכלים בחוץ רק פעם ביובל.'],
    ],
  },
  {
    id: 'c1-formal',
    level: 'C1',
    title: 'שפה רשמית',
    words: [
      ['consequently', 'כתוצאה מכך'],
      ['nevertheless', 'אף על פי כן'],
      ['furthermore', 'יתרה מזאת'],
      ['whereas', 'ואילו'],
      ['significant', 'משמעותי'],
      ['approximately', 'בערך (רשמי)'],
      ['regarding', 'בנוגע ל-'],
      ['sufficient', 'מספיק (רשמי)'],
    ],
    sentences: [
      ['The train was delayed; [consequently], we missed the meeting.', 'הרכבת התעכבה; כתוצאה מכך, פספסנו את הפגישה.'],
      ['It was raining. [Nevertheless], we went for a walk.', 'ירד גשם. אף על פי כן, יצאנו לטיול.'],
      ['I am writing [regarding] your recent order.', 'אני כותב/ת בנוגע להזמנה האחרונה שלך.'],
      ['There has been a [significant] increase in prices.', 'חלה עלייה משמעותית במחירים.'],
      ['The trip takes [approximately] three hours.', 'הנסיעה לוקחת בערך שלוש שעות.'],
      ['Noa loves summer, [whereas] Sam prefers winter.', 'נועה אוהבת קיץ, ואילו סאם מעדיף חורף.'],
    ],
  },
];
