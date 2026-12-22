import type { Level } from './types';

// משפחות מילים: מילה אחת, והמילים שנבנות ממנה (שם עצם, פועל, תואר, תואר הפועל).
// examples: משפט עם ___, התשובה הנכונה, ותרגום לעברית. משמשים במשחק "משפחות מילים".

export type FamilyWord = { en: string; he: string; pos: 'שם עצם' | 'פועל' | 'תואר' | 'תואר הפועל' };
export type WordFamily = { level: Level; words: FamilyWord[]; examples: [string, string, string][] };

const n = (en: string, he: string): FamilyWord => ({ en, he, pos: 'שם עצם' });
const v = (en: string, he: string): FamilyWord => ({ en, he, pos: 'פועל' });
const a = (en: string, he: string): FamilyWord => ({ en, he, pos: 'תואר' });
const ad = (en: string, he: string): FamilyWord => ({ en, he, pos: 'תואר הפועל' });

export const wordFamilies: WordFamily[] = [
  {
    level: 'A1',
    words: [a('happy', 'שמח'), a('unhappy', 'עצוב, לא מרוצה'), n('happiness', 'אושר'), ad('happily', 'בשמחה')],
    examples: [
      ['Noa is very ___ today.', 'happy', 'נועה מאוד שמחה היום.'],
      ['Money can’t buy ___.', 'happiness', 'כסף לא יכול לקנות אושר.'],
      ['The children played ___ in the garden.', 'happily', 'הילדים שיחקו בשמחה בגינה.'],
      ['Sam was ___ because he lost his phone.', 'unhappy', 'סאם היה עצוב כי הוא איבד את הטלפון.'],
    ],
  },
  {
    level: 'A1',
    words: [v('play', 'לשחק'), n('player', 'שחקן'), a('playful', 'שובב'), n('playground', 'גן שעשועים')],
    examples: [
      ['Leo is a very ___ cat.', 'playful', 'ליאו חתול שובב מאוד.'],
      ['He is the best ___ in the team.', 'player', 'הוא השחקן הכי טוב בקבוצה.'],
      ['Let’s ___ football after school.', 'play', 'בואו נשחק כדורגל אחרי בית הספר.'],
      ['The kids are at the ___.', 'playground', 'הילדים בגן השעשועים.'],
    ],
  },
  {
    level: 'A1',
    words: [v('teach', 'ללמד'), n('teacher', 'מורה'), n('teaching', 'הוראה')],
    examples: [
      ['My ___ is very nice.', 'teacher', 'המורה שלי מאוד נחמד/ה.'],
      ['Can you ___ me to swim?', 'teach', 'אתה יכול ללמד אותי לשחות?'],
      ['She loves ___ young children.', 'teaching', 'היא אוהבת ללמד ילדים קטנים.'],
    ],
  },
  {
    level: 'A1',
    words: [a('kind', 'נחמד, טוב לב'), n('kindness', 'טוב לב'), ad('kindly', 'באדיבות'), a('unkind', 'לא נחמד')],
    examples: [
      ['Grandma Ruth is very ___.', 'kind', 'סבתא רות מאוד טובת לב.'],
      ['Thank you for your ___.', 'kindness', 'תודה על טוב הלב שלך.'],
      ['It was ___ to laugh at him.', 'unkind', 'זה לא היה נחמד לצחוק עליו.'],
      ['She ___ helped me with my bags.', 'kindly', 'היא עזרה לי באדיבות עם התיקים.'],
    ],
  },
  {
    level: 'A2',
    words: [a('quick', 'מהיר'), ad('quickly', 'מהר'), n('quickness', 'מהירות')],
    examples: [
      ['Please come ___! The bus is here.', 'quickly', 'בואו מהר, בבקשה! האוטובוס כאן.'],
      ['Can I ask a ___ question?', 'quick', 'אפשר לשאול שאלה קצרה?'],
    ],
  },
  {
    level: 'A2',
    words: [a('careful', 'זהיר'), a('careless', 'רשלני'), ad('carefully', 'בזהירות'), n('care', 'זהירות, אכפתיות')],
    examples: [
      ['Be ___! The floor is wet.', 'careful', 'היו זהירים! הרצפה רטובה.'],
      ['Read the question ___.', 'carefully', 'קראו את השאלה בזהירות.'],
      ['He made a ___ mistake.', 'careless', 'הוא עשה טעות של חוסר תשומת לב.'],
      ['Take ___ of yourself.', 'care', 'תשמרו על עצמכם.'],
    ],
  },
  {
    level: 'A2',
    words: [v('help', 'לעזור'), a('helpful', 'מועיל, עוזר'), a('helpless', 'חסר אונים'), n('helper', 'עוזר')],
    examples: [
      ['Thanks, that was really ___.', 'helpful', 'תודה, זה ממש עזר.'],
      ['Can you ___ me, please?', 'help', 'אתם יכולים לעזור לי, בבקשה?'],
      ['The baby bird was ___.', 'helpless', 'הגוזל היה חסר אונים.'],
    ],
  },
  {
    level: 'A2',
    words: [v('sing', 'לשיר'), n('singer', 'זמר'), n('song', 'שיר'), n('singing', 'שירה')],
    examples: [
      ['She is a famous ___.', 'singer', 'היא זמרת מפורסמת.'],
      ['This is my favourite ___.', 'song', 'זה השיר האהוב עליי.'],
      ['Let’s ___ happy birthday!', 'sing', 'בואו נשיר יום הולדת שמח!'],
    ],
  },
  {
    level: 'A2',
    words: [a('dangerous', 'מסוכן'), n('danger', 'סכנה'), ad('dangerously', 'באופן מסוכן')],
    examples: [
      ['It’s ___ to swim here.', 'dangerous', 'מסוכן לשחות פה.'],
      ['The animals are in ___.', 'danger', 'החיות בסכנה.'],
      ['He drives ___ fast.', 'dangerously', 'הוא נוהג מהר בצורה מסוכנת.'],
    ],
  },
  {
    level: 'B1',
    words: [v('decide', 'להחליט'), n('decision', 'החלטה'), a('decisive', 'החלטי'), a('undecided', 'מתלבט')],
    examples: [
      ['It was a difficult ___.', 'decision', 'זו הייתה החלטה קשה.'],
      ['I can’t ___ what to wear.', 'decide', 'אני לא מצליחה להחליט מה ללבוש.'],
      ['I’m still ___ about the job.', 'undecided', 'אני עדיין מתלבט לגבי העבודה.'],
      ['A good manager is ___.', 'decisive', 'מנהל טוב הוא החלטי.'],
    ],
  },
  {
    level: 'B1',
    words: [v('employ', 'להעסיק'), n('employer', 'מעסיק'), n('employee', 'עובד'), n('employment', 'תעסוקה'), a('unemployed', 'מובטל')],
    examples: [
      ['Noa was Kate’s best ___.', 'employee', 'נועה הייתה העובדת הכי טובה של קייט.'],
      ['He has been ___ for six months.', 'unemployed', 'הוא מובטל כבר שישה חודשים.'],
      ['My ___ gave me a day off.', 'employer', 'המעסיק שלי נתן לי יום חופש.'],
    ],
  },
  {
    level: 'B1',
    words: [v('agree', 'להסכים'), n('agreement', 'הסכם, הסכמה'), v('disagree', 'לא להסכים'), a('agreeable', 'נעים, מסכים')],
    examples: [
      ['I ___ with you completely.', 'agree', 'אני מסכים איתך לגמרי.'],
      ['They signed an ___.', 'agreement', 'הם חתמו על הסכם.'],
      ['Sorry, but I ___.', 'disagree', 'סליחה, אבל אני לא מסכימה.'],
    ],
  },
  {
    level: 'B1',
    words: [a('comfortable', 'נוח'), a('uncomfortable', 'לא נוח'), n('comfort', 'נוחות, נחמה'), ad('comfortably', 'בנוחות')],
    examples: [
      ['This sofa is really ___.', 'comfortable', 'הספה הזו ממש נוחה.'],
      ['I felt ___ at the party.', 'uncomfortable', 'הרגשתי לא בנוח במסיבה.'],
      ['Are you sitting ___?', 'comfortably', 'אתם יושבים בנוח?'],
    ],
  },
  {
    level: 'B1',
    words: [v('succeed', 'להצליח'), n('success', 'הצלחה'), a('successful', 'מצליח'), ad('successfully', 'בהצלחה')],
    examples: [
      ['The party was a big ___.', 'success', 'המסיבה הייתה הצלחה גדולה.'],
      ['She is a ___ writer.', 'successful', 'היא סופרת מצליחה.'],
      ['If you work hard, you will ___.', 'succeed', 'אם תעבדו קשה, תצליחו.'],
      ['He ___ passed the exam.', 'successfully', 'הוא עבר את המבחן בהצלחה.'],
    ],
  },
  {
    level: 'B2',
    words: [a('responsible', 'אחראי'), n('responsibility', 'אחריות'), a('irresponsible', 'חסר אחריות'), ad('responsibly', 'באחריות')],
    examples: [
      ['Who is ___ for this mess?', 'responsible', 'מי אחראי לבלגן הזה?'],
      ['It’s your ___ to lock the door.', 'responsibility', 'זו האחריות שלך לנעול את הדלת.'],
      ['Leaving the baby alone was ___.', 'irresponsible', 'להשאיר את התינוק לבד היה חסר אחריות.'],
    ],
  },
  {
    level: 'B2',
    words: [v('develop', 'לפתח'), n('development', 'פיתוח, התפתחות'), n('developer', 'מפתח, יזם'), a('developed', 'מפותח')],
    examples: [
      ['The ___ wants to build flats here.', 'developer', 'היזם רוצה לבנות כאן דירות.'],
      ['Children need time to ___.', 'develop', 'ילדים צריכים זמן להתפתח.'],
      ['There has been a new ___ in the case.', 'development', 'הייתה התפתחות חדשה בפרשה.'],
    ],
  },
  {
    level: 'B2',
    words: [a('possible', 'אפשרי'), a('impossible', 'בלתי אפשרי'), n('possibility', 'אפשרות'), ad('possibly', 'אולי, ייתכן')],
    examples: [
      ['Nothing is ___!', 'impossible', 'שום דבר לא בלתי אפשרי!'],
      ['Is there any ___ of rain?', 'possibility', 'יש סיכוי לגשם?'],
      ['It’s ___ the best café in London.', 'possibly', 'ייתכן שזה בית הקפה הכי טוב בלונדון.'],
    ],
  },
  {
    level: 'B2',
    words: [v('appear', 'להופיע'), v('disappear', 'להיעלם'), n('appearance', 'מראה, הופעה'), a('apparent', 'ברור, נראה')],
    examples: [
      ['My keys seem to ___ every morning!', 'disappear', 'המפתחות שלי נעלמים כל בוקר!'],
      ['Don’t judge people by their ___.', 'appearance', 'אל תשפטו אנשים לפי המראה שלהם.'],
      ['It soon became ___ that he was lying.', 'apparent', 'עד מהרה התברר שהוא משקר.'],
    ],
  },
  {
    level: 'C1',
    words: [v('persuade', 'לשכנע'), n('persuasion', 'שכנוע'), a('persuasive', 'משכנע'), ad('persuasively', 'באופן משכנע')],
    examples: [
      ['Her speech was very ___.', 'persuasive', 'הנאום שלה היה משכנע מאוד.'],
      ['It took a lot of ___ to get him to come.', 'persuasion', 'נדרש הרבה שכנוע כדי שיבוא.'],
      ['Can you ___ Sam to join us?', 'persuade', 'תוכלו לשכנע את סאם להצטרף אלינו?'],
    ],
  },
  {
    level: 'C1',
    words: [a('significant', 'משמעותי'), n('significance', 'משמעות, חשיבות'), ad('significantly', 'באופן משמעותי'), a('insignificant', 'שולי, חסר חשיבות')],
    examples: [
      ['Prices have risen ___.', 'significantly', 'המחירים עלו באופן משמעותי.'],
      ['Few people understood the ___ of the decision.', 'significance', 'מעטים הבינו את חשיבות ההחלטה.'],
      ['It seemed like an ___ detail.', 'insignificant', 'זה נראה כמו פרט שולי.'],
    ],
  },
  {
    level: 'C1',
    words: [v('accept', 'לקבל'), a('acceptable', 'מקובל, סביר'), a('unacceptable', 'לא מקובל'), n('acceptance', 'קבלה, השלמה')],
    examples: [
      ['This behaviour is completely ___.', 'unacceptable', 'ההתנהגות הזו לגמרי לא מקובלת.'],
      ['I’m happy to ___ your offer.', 'accept', 'אני שמח לקבל את ההצעה שלכם.'],
      ['Is this price ___ to you?', 'acceptable', 'המחיר הזה מקובל עליכם?'],
    ],
  },
];

// סיומות ותחיליות: מה הן עושות למילה
export const affixRules: { title: string; rules: [string, string, string][] }[] = [
  {
    title: '🧱 הופכות לשם עצם',
    rules: [
      ['-ness', 'תכונה או מצב', 'happy → happiness'],
      ['-ment', 'פעולה או תוצאה', 'agree → agreement'],
      ['-tion / -sion', 'פעולה או תהליך', 'decide → decision'],
      ['-er / -or', 'מי שעושה את הפעולה', 'teach → teacher'],
      ['-ity', 'תכונה', 'possible → possibility'],
    ],
  },
  {
    title: '🎨 הופכות לתואר',
    rules: [
      ['-ful', 'מלא ב..., עם', 'care → careful'],
      ['-less', 'בלי, חסר', 'care → careless'],
      ['-able / -ible', 'אפשר ל...', 'comfort → comfortable'],
      ['-ous', 'בעל תכונה', 'danger → dangerous'],
      ['-ive', 'נוטה ל...', 'persuade → persuasive'],
    ],
  },
  {
    title: '🏃 הופכת לתואר הפועל (איך?)',
    rules: [
      ['-ly', 'מוסיפים לתואר', 'quick → quickly'],
      ['-ily', 'כשהתואר נגמר בצליל y', 'happy → happily'],
    ],
  },
  {
    title: '🔄 הופכות את המשמעות (לא...)',
    rules: [
      ['un-', 'לא', 'happy → unhappy'],
      ['dis-', 'לא, ההפך', 'agree → disagree'],
      ['im- / in-', 'לא (im לפני p ו-m)', 'possible → impossible'],
      ['ir-', 'לא (לפני r)', 'responsible → irresponsible'],
    ],
  },
];
