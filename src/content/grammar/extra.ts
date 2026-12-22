import type { Level, LessonContent } from '../types';
import { choose, fill, listen, order, speak, tip, topic, which, write } from './helpers';

// נושאי דקדוק נוספים לכל רמה: כתיבה נכונה (אותיות גדולות, פיסוק, סדר מילים)
// ועוד נושאים שימושיים. הם מתווספים אחרי הנושאים הקיימים של כל רמה.
export const extraGrammar: Record<Level, LessonContent[]> = {
  A1: [
    topic('g-a1-capitals', 'אותיות גדולות', 'Capital letters',
      tip('מתי כותבים אות גדולה?', [
        ['בעברית אין אותיות גדולות, אבל באנגלית הן חשובות. תמיד בתחילת משפט:', 'My name is Noa.'],
        ['המילה "אני" נכתבת תמיד באות גדולה, גם באמצע משפט:', 'Sam and I are friends.'],
        ['שמות של אנשים, ערים וארצות:', 'Noa lives in London, not in Israel.'],
        ['ימים בשבוע וחודשים:', 'on Monday · in July'],
        ['שפות ולאומים:', 'I speak Hebrew and English.'],
        ['אבל עונות השנה ומקצועות כמו מורה או רופא נכתבים באות קטנה:', 'in summer · a teacher'],
      ], [['I live in Tel Aviv.', 'אני גר/ה בתל אביב.'], ['My birthday is in May.', 'יום ההולדת שלי במאי.'], ['Grandma Ruth speaks French.', 'סבתא רות מדברת צרפתית.']]),
      [
        which('אני אוהב/ת שוקולד.', ['i like chocolate.', 'I like chocolate.', 'I Like Chocolate.'], 1),
        which('נועה ואני חברות.', ['Noa and i are friends.', 'noa and I are friends.', 'Noa and I are friends.'], 2),
        which('הוא גר בלונדון.', ['He lives in London.', 'He lives in london.', 'he lives in London.'], 0),
        fill('See you on ___!', 'נתראה ביום שני!', ['monday', 'Monday', 'MONDAY'], 1, 'ימים בשבוע תמיד באות גדולה.'),
        which('אנחנו מדברים עברית.', ['We speak hebrew.', 'We Speak Hebrew.', 'We speak Hebrew.'], 2),
        fill('My favourite season is ___.', 'העונה האהובה עליי היא קיץ.', ['summer', 'Summer', 'SUMMER'], 0, 'עונות השנה נכתבות באות קטנה.'),
        which('יום ההולדת שלי ביולי.', ['My birthday is in july.', 'My birthday is in July.', 'my birthday is in July.'], 1),
        fill('My mum is a ___.', 'אמא שלי רופאה.', ['Doctor', 'doctor', 'DOCTOR'], 1, 'מקצועות נכתבים באות קטנה.'),
        write('אני גר/ה בלונדון.', 'I live in London.', 'אות גדולה: תחילת משפט, I ושם העיר'),
        write('נתראה ביום שישי!', 'See you on Friday!'),
      ]),

    topic('g-a1-punctuation', 'סימני פיסוק', 'Full stop, question mark',
      tip('איך מסיימים משפט באנגלית', [
        ['משפט רגיל נגמר בנקודה:', 'I am tired.'],
        ['שאלה נגמרת בסימן שאלה:', 'Where do you live?'],
        ['כשמתרגשים או מופתעים, סימן קריאה:', 'What a beautiful day!'],
        ['ברשימה שמים פסיק בין הדברים, ולפני האחרון כותבים and:', 'I like tea, coffee and juice.'],
        ['בקיצור, הגרש מחליף את האותיות שנעלמו:', "I am → I'm · do not → don't"],
      ], [['How are you?', 'מה שלומך?'], ["I'm fine, thanks.", 'אני בסדר, תודה.'], ['Wow, that is amazing!', 'וואו, זה מדהים!']]),
      [
        which('איפה התחנה?', ['Where is the station.', 'Where is the station?', 'Where is the station,'], 1),
        which('אני סטודנט/ית.', ['I am a student?', 'I am a student.', 'I am a student,'], 1),
        which('יש לי חתול, כלב ודג.', ['I have a cat a dog and a fish.', 'I have a cat, a dog, and, a fish.', 'I have a cat, a dog and a fish.'], 2),
        fill("I ___ like coffee.", 'אני לא אוהב/ת קפה.', ["dont", "don't", "do'nt"], 1, 'הגרש בא במקום האות o שנעלמה: do not → don’t.'),
        fill("___ happy today.", 'אני שמח/ה היום.', ["Im", "I'm", "Im'"], 1, 'הגרש בא במקום האות a שנעלמה: I am → I’m.'),
        which('איזה יום מקסים!', ['What a lovely day!', 'What a lovely day?', 'what a lovely day!'], 0),
        which('את/ה אוהב/ת פיצה?', ['Do you like pizza.', 'do you like pizza?', 'Do you like pizza?'], 2),
        write('מה שלומך?', 'How are you?'),
        write('אני לא אוהב/ת חלב.', ["I don't like milk.", 'I do not like milk.']),
      ]),

    topic('g-a1-word-order', 'סדר המילים במשפט', 'a red car · I eat pizza',
      tip('סדר המילים באנגלית קבוע יותר מבעברית', [
        ['תואר בא לפני שם העצם, הפוך מעברית:', 'a red car (מכונית אדומה)'],
        ['קודם מי עושה, אחר כך הפעולה, ואז מה:', 'Noa reads a book.'],
        ['זמן ומקום באים בדרך כלל בסוף המשפט:', 'I play football in the park on Fridays.'],
        ['מילים כמו always, usually ו-never באות לפני הפועל:', 'I always drink tea.'],
      ], [['She has a big dog.', 'יש לה כלב גדול.'], ['We eat dinner at home.', 'אנחנו אוכלים ארוחת ערב בבית.'], ['Sam never drinks coffee.', 'סאם אף פעם לא שותה קפה.']]),
      [
        choose('בית גדול', ['a house big', 'a big house', 'big a house'], 1),
        choose('יש לי חתול שחור.', ['I have a cat black.', 'I have a black cat.', 'I a black cat have.'], 1),
        order('אני תמיד שותה מים.', 'I always drink water.', ['drinks']),
        order('נועה קוראת ספר בגינה.', 'Noa reads a book in the garden.'),
        choose('הוא אף פעם לא אוכל בשר.', ['He eats never meat.', 'Never he eats meat.', 'He never eats meat.'], 2),
        fill('She has a ___.', 'יש לה תיק חדש.', ['bag new', 'new bag', 'news bag'], 1, 'התואר (new) בא לפני שם העצם (bag).'),
        write('יש לי מכונית אדומה.', 'I have a red car.'),
      ]),

    topic('g-a1-there-is', 'there is, there are', 'יש (משהו במקום)',
      tip('איך אומרים "יש" באנגלית', [
        ['כשיש משהו אחד במקום, אומרים there is:', 'There is a cat on the sofa.'],
        ['כשיש כמה דברים, אומרים there are:', 'There are two cats in the garden.'],
        ['שאלה: הופכים את הסדר:', 'Is there a bank near here?'],
        ['שלילה מוסיפים not, ולפני רבים אומרים any:', "There aren't any eggs."],
        ['שימו לב: כשמדובר בבעלות, "יש לי" זה בכלל have:', 'I have a cat.'],
      ], [['There is a park near my house.', 'יש פארק ליד הבית שלי.'], ['There are many shops here.', 'יש פה הרבה חנויות.'], ['Is there any milk?', 'יש חלב?']]),
      [
        fill('There ___ a bank on this street.', 'יש בנק ברחוב הזה.', ['is', 'are', 'have'], 0, 'בנק אחד, אז there is.'),
        fill('There ___ three bedrooms in the flat.', 'יש שלושה חדרי שינה בדירה.', ['is', 'are', 'has'], 1, 'שלושה חדרים, כלומר רבים, אז there are.'),
        fill('___ there a café near here?', 'יש פה בית קפה קרוב?', ['Is', 'Are', 'Do'], 0, 'שאלה על דבר אחד: Is there.'),
        choose('יש לי שני אחים.', ['There are two brothers.', 'I have two brothers.', 'There is two brothers.'], 1),
        fill("There aren't ___ eggs in the fridge.", 'אין ביצים במקרר.', ['some', 'any', 'a'], 1, 'בשלילה עם רבים אומרים any.'),
        order('יש ספר על השולחן.', 'There is a book on the table.', ['are']),
        listen('There are two shops near the station.', ['There are two shops near the station.', 'There is a shop near the station.', 'There are two shops near the school.'], 0),
        write('יש חתול בגינה.', 'There is a cat in the garden.'),
      ]),

    topic('g-a1-can', 'can, can’t', 'יכול/ה, לא יכול/ה',
      tip('can: יכולת ובקשות', [
        ['המילה can זהה לכל הגופים, בלי s:', 'I can swim. · She can swim.'],
        ['אחרי can הפועל בצורתו הבסיסית, בלי to:', 'He can play the guitar.'],
        ["שלילה: can't (או cannot):", "Leo can't open the door."],
        ['שאלה: מתחילים ב-Can, וכך גם מבקשים בנימוס:', 'Can I have some water?'],
      ], [['I can speak English.', 'אני יודע/ת לדבר אנגלית.'], ["Grandma can't hear you.", 'סבתא לא שומעת אותך.'], ['Can you help me?', 'את/ה יכול/ה לעזור לי?']]),
      [
        fill('Sam ___ ride a bike.', 'סאם יודע לרכוב על אופניים.', ['can', 'cans', 'can to'], 0, 'המילה can לא משתנה, גם עם he.'),
        fill('I can ___ the piano.', 'אני יודע/ת לנגן בפסנתר.', ['play', 'to play', 'plays'], 0, 'אחרי can בא הפועל בלי to ובלי s.'),
        choose('אני לא יכול/ה לבוא היום.', ["I don't can come today.", "I can't come today.", "I can't to come today."], 1),
        fill('___ I sit here?', 'אפשר לשבת כאן?', ['Do', 'Can', 'Am'], 1, 'בקשה מנומסת מתחילה ב-Can.'),
        order('את/ה יכול/ה לעזור לי?', 'Can you help me?', ['to']),
        speak('Can I have a glass of water, please?', 'אפשר לקבל כוס מים, בבקשה?'),
        write('אני לא יכול/ה לשחות.', ["I can't swim.", 'I cannot swim.']),
      ]),

    topic('g-a1-possessive', "my, your ו-'s", 'של מי זה?',
      tip('איך אומרים "שלי", "שלו" ו"של נועה"', [
        ['באנגלית מילת השייכות באה לפני הדבר:', 'my bag (התיק שלי)'],
        ['המילים לפי הגוף: my · your · his · her · our · their:', 'This is her phone.'],
        ['עם שם של אדם מוסיפים גרש ו-s:', "Noa's mum · Sam's dog"],
        ['שימו לב לא להתבלבל: his = שלו, her = שלה.', 'Sam loves his cat.'],
      ], [["This is my brother's room.", 'זה החדר של אח שלי.'], ['Is this your coat?', 'זה המעיל שלך?'], ['Their house is big.', 'הבית שלהם גדול.']]),
      [
        fill('Noa loves ___ grandma.', 'נועה אוהבת את סבתא שלה.', ['his', 'her', 'their'], 1, 'נועה היא בת, אז her.'),
        fill('Sam is washing ___ car.', 'סאם שוטף את המכונית שלו.', ['his', 'her', 'its'], 0, 'סאם הוא בן, אז his.'),
        choose('הכלב של סאם', ['the dog of Sam', "Sam's dog", "Sams' dog"], 1),
        fill('We love ___ new flat.', 'אנחנו אוהבים את הדירה החדשה שלנו.', ['our', 'their', 'we'], 0, 'שלנו = our.'),
        which('זה הטלפון של אמא שלי.', ["This is my mums phone.", "This is my mum's phone.", "This is my mum phone's."], 1),
        order('המעיל שלהם על הכיסא.', 'Their coat is on the chair.', ['They']),
        write('זה הכלב של נועה.', ["This is Noa's dog.", "That is Noa's dog.", "It is Noa's dog."]),
      ]),
  ],

  A2: [
    topic('g-a2-in-on-at', 'in, on, at לזמן', 'at 5 · on Monday · in July',
      tip('שלוש מילים לזמן', [
        ['משתמשים ב-at לשעה מדויקת ולרגעים:', 'at 7 o’clock · at night'],
        ['משתמשים ב-on לימים ולתאריכים:', 'on Monday · on 3 May'],
        ['משתמשים ב-in לחודשים, לשנים, לעונות ולחלקי היום:', 'in July · in 2026 · in the morning'],
        ['שימו לב: in the morning, אבל at night:', 'I work in the evening, not at night.'],
      ], [['The film starts at eight.', 'הסרט מתחיל בשמונה.'], ['See you on Friday!', 'נתראה ביום שישי!'], ['I was born in 2010.', 'נולדתי ב-2010.']]),
      [
        fill('The lesson starts ___ 9 o’clock.', 'השיעור מתחיל בתשע.', ['in', 'on', 'at'], 2, 'שעה מדויקת = at.'),
        fill('My birthday is ___ June.', 'יום ההולדת שלי ביוני.', ['in', 'on', 'at'], 0, 'חודש = in.'),
        fill('We have a test ___ Tuesday.', 'יש לנו מבחן ביום שלישי.', ['in', 'on', 'at'], 1, 'יום בשבוע = on.'),
        fill('I can’t sleep ___ night.', 'אני לא מצליח/ה לישון בלילה.', ['in', 'on', 'at'], 2, 'אומרים at night (יוצא דופן).'),
        fill('It’s very cold here ___ winter.', 'קר פה מאוד בחורף.', ['in', 'on', 'at'], 0, 'עונה = in.'),
        choose('נתראה בבוקר.', ['See you at the morning.', 'See you in the morning.', 'See you on the morning.'], 1),
        order('המסיבה ביום שבת בשמונה.', 'The party is on Saturday at eight.', ['in']),
        write('נולדתי ביולי.', 'I was born in July.'),
      ]),

    topic('g-a2-adverbs', 'תואר הפועל: quickly, well', 'איך עושים משהו',
      tip('מתארים איך עושים פעולה', [
        ['תואר (quick) מתאר דבר. כדי לתאר פעולה מוסיפים ly:', 'quick → quickly · slow → slowly'],
        ['מילה שנגמרת ב-y מקבלת ily:', 'happy → happily · easy → easily'],
        ['יוצאי דופן: good הופך ל-well, ו-fast ו-hard לא משתנים:', 'She sings well. · He works hard.'],
        ['תואר הפועל בא בדרך כלל אחרי הפועל או בסוף המשפט:', 'Please speak slowly.'],
      ], [['Leo runs quickly.', 'ליאו רץ מהר.'], ['Noa speaks English well.', 'נועה מדברת אנגלית טוב.'], ['Drive carefully!', 'סעו בזהירות!']]),
      [
        fill('Please speak ___.', 'דברו לאט, בבקשה.', ['slow', 'slowly', 'slowy'], 1, 'מתארים איך מדברים, אז slowly.'),
        fill('Sam plays football very ___.', 'סאם משחק כדורגל טוב מאוד.', ['good', 'well', 'goodly'], 1, 'המילה good הופכת ל-well כשמתארים פעולה.'),
        fill('She is a ___ driver.', 'היא נהגת זהירה.', ['careful', 'carefully', 'carefuly'], 0, 'כאן מתארים את הנהגת (שם עצם), אז careful.'),
        fill('The children played ___.', 'הילדים שיחקו בשמחה.', ['happyly', 'happily', 'happy'], 1, 'המילה happy נגמרת ב-y, אז ily.'),
        fill('He works very ___.', 'הוא עובד קשה מאוד.', ['hard', 'hardly', 'harder'], 0, 'המילה hard לא משתנה. זהירות: hardly פירושה "כמעט לא"!'),
        choose('היא שרה יפה.', ['She sings beautiful.', 'She sings beautifully.', 'She beautifully sings.'], 1),
        write('דברו לאט, בבקשה.', ['Please speak slowly.', 'Speak slowly, please.']),
      ]),
  ],

  B1: [
    topic('g-b1-gerund-inf', 'doing או to do?', 'enjoy cooking · want to cook',
      tip('איזו צורה בא אחרי הפועל?', [
        ['אחרי enjoy, finish, mind ו-avoid באה צורת ing:', 'I enjoy cooking.'],
        ['אחרי want, need, decide, hope ו-plan באה צורת to:', 'I want to learn Spanish.'],
        ['אחרי מילת יחס (like about, of, at) תמיד ing:', 'She is good at drawing.'],
        ['כשהפעולה היא נושא המשפט, ing:', 'Swimming is good for you.'],
      ], [['Do you mind waiting?', 'אכפת לך לחכות?'], ['We decided to stay home.', 'החלטנו להישאר בבית.'], ["I'm thinking about moving.", 'אני חושב/ת על מעבר דירה.']]),
      [
        fill('I enjoy ___ in the sea.', 'אני נהנה/ית לשחות בים.', ['swim', 'to swim', 'swimming'], 2, 'אחרי enjoy באה צורת ing.'),
        fill('She wants ___ a doctor.', 'היא רוצה להיות רופאה.', ['being', 'to be', 'be'], 1, 'אחרי want באה צורת to.'),
        fill('Itai is good at ___ jokes.', 'איתי טוב בלספר בדיחות.', ['telling', 'to tell', 'tell'], 0, 'אחרי מילת יחס (at) באה צורת ing.'),
        fill('We decided ___ a taxi.', 'החלטנו לקחת מונית.', ['taking', 'to take', 'take'], 1, 'אחרי decide באה צורת to.'),
        fill('Have you finished ___ your homework?', 'סיימת להכין שיעורים?', ['doing', 'to do', 'do'], 0, 'אחרי finish באה צורת ing.'),
        choose('לקרוא זה הדבר האהוב עליי.', ['Read is my favourite thing.', 'Reading is my favourite thing.', 'To reading is my favourite thing.'], 1),
        speak("I'm looking forward to seeing you.", 'אני מחכה לראות אותך.'),
        write('אני נהנה/ית לקרוא.', ['I enjoy reading.', 'I enjoy reading books.']),
      ]),

    topic('g-b1-linking', 'because, so, but, although', 'מילות קישור',
      tip('איך מחברים רעיונות', [
        ['המילה because מסבירה למה:', 'I stayed home because I was ill.'],
        ['המילה so מספרת מה קרה בעקבות זה:', 'I was ill, so I stayed home.'],
        ['המילה but מראה ניגוד:', 'It was cold, but we went out.'],
        ['המילה although פירושה למרות ש, והיא באה לפני הסיבה המפתיעה:', 'Although it was cold, we went out.'],
        ['שימו לב: לא כותבים although ו-but באותו משפט.', 'Although it rained, we played.'],
      ], [['I’m tired because I worked late.', 'אני עייף/ה כי עבדתי עד מאוחר.'], ['It was late, so we took a taxi.', 'היה מאוחר, אז לקחנו מונית.'], ['Although he is rich, he is not happy.', 'למרות שהוא עשיר, הוא לא מאושר.']]),
      [
        fill('I missed the bus, ___ I was late.', 'פספסתי את האוטובוס, אז איחרתי.', ['because', 'so', 'although'], 1, 'האיחור הוא התוצאה, אז so.'),
        fill('I was late ___ I missed the bus.', 'איחרתי כי פספסתי את האוטובוס.', ['because', 'so', 'but'], 0, 'הפספוס הוא הסיבה, אז because.'),
        fill('___ it was raining, they played outside.', 'למרות שירד גשם, הם שיחקו בחוץ.', ['Because', 'So', 'Although'], 2, 'ניגוד מפתיע בתחילת משפט: Although.'),
        fill('The food was good, ___ it was expensive.', 'האוכל היה טוב, אבל יקר.', ['but', 'so', 'because'], 0, 'ניגוד בין שני חלקים: but.'),
        which('למרות שהוא עייף, הוא הלך לעבודה.', ['Although he was tired, but he went to work.', 'Although he was tired, he went to work.', 'Although he was tired so he went to work.'], 1),
        order('היה קר, אז לבשתי מעיל.', 'It was cold, so I wore a coat.', ['because']),
        write('נשארתי בבית כי הייתי חולה.', ['I stayed home because I was ill.', 'I stayed at home because I was ill.', 'I stayed home because I was sick.', 'I stayed at home because I was sick.']),
      ]),
  ],

  B2: [
    topic('g-b2-contrast', 'however, despite, therefore', 'קישור ברמה גבוהה',
      tip('מילות קישור לכתיבה רשמית', [
        ['המילה however פירושה אולם, והיא מתחילה משפט חדש עם פסיק אחריו:', 'The plan was good. However, it failed.'],
        ['המילה despite פירושה למרות, ואחריה בא שם עצם או ing ולא משפט שלם:', 'Despite the rain, we went out.'],
        ['המילה therefore פירושה לכן, בסגנון רשמי:', 'Prices rose. Therefore, sales fell.'],
        ['הביטוי in spite of זהה ל-despite:', 'In spite of being tired, she kept working.'],
      ], [['Despite his age, he runs every day.', 'למרות גילו, הוא רץ כל יום.'], ['It was late. However, nobody left.', 'היה מאוחר. אולם, אף אחד לא הלך.'], ['He was ill. Therefore, he stayed home.', 'הוא היה חולה. לכן, הוא נשאר בבית.']]),
      [
        fill('___ the traffic, we arrived on time.', 'למרות הפקקים, הגענו בזמן.', ['Although', 'Despite', 'However'], 1, 'אחרי despite בא שם עצם (the traffic).'),
        fill('The hotel was lovely. ___, the food was awful.', 'המלון היה מקסים. אולם, האוכל היה נורא.', ['However', 'Despite', 'Although'], 0, 'ניגוד בין שני משפטים נפרדים: However עם פסיק.'),
        fill('Despite ___ tired, she finished the race.', 'למרות שהייתה עייפה, היא סיימה את המרוץ.', ['she was', 'being', 'be'], 1, 'אחרי despite לא בא משפט שלם, אלא ing.'),
        fill('The roads were icy. ___, the school closed.', 'הכבישים היו קפואים. לכן, בית הספר נסגר.', ['However', 'Therefore', 'Despite'], 1, 'תוצאה בסגנון רשמי: Therefore.'),
        which('למרות הגשם, הם המשיכו.', ['Despite of the rain, they continued.', 'Despite the rain, they continued.', 'Despite it rained, they continued.'], 1),
        order('למרות שהיה עייף, הוא המשיך לעבוד.', 'In spite of being tired, he kept working.', ['was']),
        write('למרות הגשם, הלכנו לים.', ['Despite the rain, we went to the beach.', 'In spite of the rain, we went to the beach.']),
      ]),

    topic('g-b2-articles-plus', 'מתי לא כותבים the', 'Zero article',
      tip('the או בלי כלום?', [
        ['כשמדברים על משהו באופן כללי, בלי the:', 'I love music. · Dogs are loyal.'],
        ['כשמדברים על משהו מסוים, עם the:', 'The music at the party was great.'],
        ['בלי the לפני רוב שמות הארצות, הערים והשפות:', 'She lives in France and speaks French.'],
        ['אבל עם the לפני נהרות, ימים, ומדינות בצורת רבים או איחוד:', 'the Thames · the USA · the Netherlands'],
        ['ביטויים קבועים בלי the:', 'go to school · at work · by bus'],
      ], [['Life is short.', 'החיים קצרים.'], ['The life of a doctor is busy.', 'החיים של רופא עמוסים.'], ['We went to bed late.', 'הלכנו לישון מאוחר.']]),
      [
        fill('I don’t like ___ coffee.', 'אני לא אוהב/ת קפה (באופן כללי).', ['the', '-', 'a'], 1, 'קפה באופן כללי, אז בלי the.'),
        fill('___ coffee in this café is amazing.', 'הקפה בבית הקפה הזה מדהים.', ['The', '-', 'A'], 0, 'קפה מסוים (בבית הקפה הזה), אז the.'),
        fill('Priya grew up in ___ India.', 'פריה גדלה בהודו.', ['the', '-', 'an'], 1, 'רוב שמות הארצות בלי the.'),
        fill('They flew to ___ USA last year.', 'הם טסו לארה"ב בשנה שעברה.', ['the', '-', 'a'], 0, 'USA היא איחוד של מדינות, אז the.'),
        choose('הוא נוסע לעבודה באוטובוס.', ['He goes to the work by the bus.', 'He goes to work by bus.', 'He goes to work by a bus.'], 1),
        which('הכסף לא קונה אושר.', ['The money doesn’t buy the happiness.', 'Money doesn’t buy happiness.', 'A money doesn’t buy happiness.'], 1),
        write('אני אוהב/ת מוזיקה.', 'I love music.', 'מוזיקה באופן כללי'),
      ]),
  ],

  C1: [
    topic('g-c1-participle', 'משפטי בינוני: Having finished…', 'Participle clauses',
      tip('לקצר שני משפטים לאחד', [
        ['כשלשני החלקים אותו נושא, אפשר לקצר עם ing:', 'Walking home, I saw Martin.'],
        ['כדי להראות שמשהו קרה קודם, having + צורה שלישית:', 'Having finished the report, she went home.'],
        ['צורה שלישית לבדה מחליפה משפט סביל:', 'Written in 1990, the book is still popular.'],
        ['זהירות: הנושא חייב להיות זהה בשני החלקים!', 'Walking home, I saw a fox. (אני הלכתי)'],
      ], [['Feeling tired, Kate went to bed early.', 'קייט הרגישה עייפה והלכה לישון מוקדם.'], ['Having read the email, he called me.', 'אחרי שקרא את המייל, הוא התקשר אליי.'], ['Built in 1800, the house needs repairs.', 'הבית, שנבנה ב-1800, צריך שיפוצים.']]),
      [
        fill('___ the news, she started crying.', 'כששמעה את החדשות, היא התחילה לבכות.', ['Heard', 'Hearing', 'Having hear'], 1, 'שני דברים באותו זמן ואותו נושא: ing.'),
        fill('___ his homework, Itai went out to play.', 'אחרי שסיים את השיעורים, איתי יצא לשחק.', ['Finishing', 'Having finished', 'Finished'], 1, 'קודם סיים ואז יצא: having + צורה שלישית.'),
        fill('___ in Italy, these shoes are expensive.', 'הנעליים האלה, שיוצרו באיטליה, יקרות.', ['Making', 'Made', 'Having make'], 1, 'הנעליים יוצרו (סביל), אז צורה שלישית לבדה.'),
        which('כשנכנסתי לחדר, ראיתי את כולם.', ['Entering the room, everyone looked at me.', 'Entering the room, I saw everyone.', 'Entered the room, I saw everyone.'], 1),
        fill('Not ___ what to say, he stayed silent.', 'מכיוון שלא ידע מה לומר, הוא שתק.', ['knowing', 'known', 'to know'], 0, 'שלילה: not לפני צורת ing.'),
        speak('Having said that, I still think you are right.', 'למרות מה שאמרתי, אני עדיין חושב/ת שאת/ה צודק/ת.'),
        write('אחרי שסיימה את הדוח, היא הלכה הביתה.', ['Having finished the report, she went home.'], 'התחילו ב-Having'),
      ]),
  ],
};
