import type { LessonContent, Level } from './types';

// ספריית סיפורים: סיפורים קצרים לפי רמה. קוראים (או מקשיבים), לוחצים על מילים לתרגום,
// ועונים על שאלות הבנה. כל סיפור הוא "שיעור" עם תרגיל סיפור אחד, ונפתח במסך השיעור.
type StoryDef = {
  id: string;
  level: Level;
  emoji: string;
  title: string; // באנגלית
  heTitle: string; // בעברית, לרשימה
  text: string;
  translation: string;
  questions: [string, string[], number][];
};

const STORIES: StoryDef[] = [
  // ---------- A1 ----------
  {
    id: 'story-leo-box', level: 'A1', emoji: '📦', title: "Leo's new bed", heTitle: 'המיטה החדשה של ליאו',
    text: "Grandma Ruth buys a new bed for Leo. It is soft and blue. It is very nice. But Leo does not like the bed. He likes the box! Every day, he sleeps in the box. Grandma Ruth laughs. \"Cats are funny,\" she says.",
    translation: 'סבתא רות קונה מיטה חדשה לליאו. היא רכה וכחולה. היא מאוד יפה. אבל ליאו לא אוהב את המיטה. הוא אוהב את הקופסה! כל יום הוא ישן בקופסה. סבתא רות צוחקת. "חתולים מצחיקים," היא אומרת.',
    questions: [['מה הצבע של המיטה?', ['אדום', 'כחול', 'ירוק'], 1], ['איפה ליאו ישן?', ['במיטה', 'בקופסה', 'על הספה'], 1], ['מה סבתא רות עושה?', ['כועסת', 'צוחקת', 'בוכה'], 1]],
  },
  {
    id: 'story-sam-breakfast', level: 'A1', emoji: '🥞', title: "Sam's big breakfast", heTitle: 'ארוחת הבוקר הגדולה של סאם',
    text: "Sam is always hungry. In the morning he eats two eggs, three pieces of bread and a banana. He drinks a big glass of milk. Then he goes to school. At ten o'clock he is hungry again! His friends laugh: \"Sam, you have a stomach like a horse!\"",
    translation: 'סאם תמיד רעב. בבוקר הוא אוכל שתי ביצים, שלוש פרוסות לחם ובננה. הוא שותה כוס חלב גדולה. אחר כך הוא הולך לבית הספר. בשעה עשר הוא שוב רעב! החברים שלו צוחקים: "סאם, יש לך בטן של סוס!"',
    questions: [['כמה ביצים סאם אוכל?', ['אחת', 'שתיים', 'שלוש'], 1], ['מה סאם שותה?', ['מים', 'חלב', 'תה'], 1], ['מתי סאם שוב רעב?', ['בשעה עשר', 'בצהריים', 'בערב'], 0]],
  },
  {
    id: 'story-noa-rain', level: 'A1', emoji: '☔', title: 'Rain, rain, rain', heTitle: 'גשם, גשם, גשם',
    text: "In Israel, Noa wears shorts and sandals. In London, it rains a lot. Today it is cold and grey. Noa looks out of the window. \"Where is the sun?\" she asks. Mum gives her a coat, a hat and an umbrella. \"Welcome to London!\" says Mum.",
    translation: 'בישראל, נועה לובשת מכנסיים קצרים וסנדלים. בלונדון, יורד הרבה גשם. היום קר ואפור. נועה מסתכלת מהחלון. "איפה השמש?" היא שואלת. אמא נותנת לה מעיל, כובע ומטרייה. "ברוכה הבאה ללונדון!" אומרת אמא.',
    questions: [['מה נועה לובשת בישראל?', ['מעיל', 'מכנסיים קצרים וסנדלים', 'כובע'], 1], ['איך מזג האוויר היום?', ['חם ושמשי', 'קר ואפור', 'יש שלג'], 1], ['מה אמא נותנת לנועה?', ['מעיל, כובע ומטרייה', 'משקפי שמש', 'גלידה'], 0]],
  },
  // ---------- A2 ----------
  {
    id: 'story-lost-phone', level: 'A2', emoji: '📱', title: 'The lost phone', heTitle: 'הטלפון שנעלם',
    text: "On Monday morning, Noa couldn't find her phone. She looked in her bag, under her bed and in the kitchen. Nothing! She was late for school, so she left without it. After school, Sam called her house. \"Noa, is this your phone? I found it in the park yesterday.\" Noa was so happy. She thanked Sam and bought him an ice cream.",
    translation: 'ביום שני בבוקר נועה לא מצאה את הטלפון שלה. היא חיפשה בתיק, מתחת למיטה ובמטבח. כלום! היא איחרה לבית הספר, אז היא יצאה בלעדיו. אחרי בית הספר סאם התקשר לבית שלה. "נועה, זה הטלפון שלך? מצאתי אותו בפארק אתמול." נועה הייתה כל כך שמחה. היא הודתה לסאם וקנתה לו גלידה.',
    questions: [['איפה נועה חיפשה את הטלפון?', ['בתיק, מתחת למיטה ובמטבח', 'בבית הספר', 'בפארק'], 0], ['איפה סאם מצא את הטלפון?', ['בבית הספר', 'בפארק', 'באוטובוס'], 1], ['מה נועה קנתה לסאם?', ['ספר', 'גלידה', 'טלפון'], 1]],
  },
  {
    id: 'story-first-snow', level: 'A2', emoji: '❄️', title: 'The first snow', heTitle: 'השלג הראשון',
    text: "In December it snowed in London for the first time. Noa had never seen snow before. She ran outside in her pyjamas! Sam laughed and threw a snowball at her. They built a big snowman in the garden and gave it Grandma Ruth's old hat. Leo watched from the window. He didn't want to go out. Snow is too cold for cats.",
    translation: 'בדצמבר ירד שלג בלונדון בפעם הראשונה. נועה אף פעם לא ראתה שלג קודם. היא רצה החוצה בפיג׳מה! סאם צחק וזרק עליה כדור שלג. הם בנו איש שלג גדול בגינה ונתנו לו את הכובע הישן של סבתא רות. ליאו צפה מהחלון. הוא לא רצה לצאת. שלג קר מדי בשביל חתולים.',
    questions: [['מתי ירד שלג?', ['בדצמבר', 'ביולי', 'במרץ'], 0], ['מה נועה לבשה כשרצה החוצה?', ['מעיל', 'פיג׳מה', 'שמלה'], 1], ['למה ליאו לא יצא?', ['הוא ישן', 'השלג קר מדי', 'הוא היה רעב'], 1]],
  },
  {
    id: 'story-wrong-bus', level: 'A2', emoji: '🚌', title: 'The wrong bus', heTitle: 'האוטובוס הלא נכון',
    text: "Last Saturday Noa wanted to visit the Science Museum. She took the number 14 bus, but it went the wrong way! Soon she was in a part of London she didn't know. She was a bit scared. She asked a woman for help. The woman was very kind and showed her the right bus. In the end, Noa arrived at the museum one hour late, but she had a great day.",
    translation: 'בשבת שעברה נועה רצתה לבקר במוזיאון המדע. היא עלתה על קו 14, אבל הוא נסע בכיוון הלא נכון! מהר מאוד היא הייתה בחלק של לונדון שהיא לא הכירה. היא קצת פחדה. היא ביקשה עזרה מאישה. האישה הייתה מאוד נחמדה והראתה לה את האוטובוס הנכון. בסוף נועה הגיעה למוזיאון באיחור של שעה, אבל היה לה יום נהדר.',
    questions: [['לאן נועה רצתה ללכת?', ['לפארק', 'למוזיאון המדע', 'לשוק'], 1], ['מי עזר לנועה?', ['סאם', 'אישה נחמדה', 'נהג האוטובוס'], 1], ['באיזה איחור היא הגיעה?', ['חצי שעה', 'שעה', 'שעתיים'], 1]],
  },
  // ---------- B1 ----------
  {
    id: 'story-grandma-letter', level: 'B1', emoji: '💌', title: "Grandma's old letters", heTitle: 'המכתבים הישנים של סבתא',
    text: "While Noa was helping Grandma Ruth clean the attic, she found a box of old letters. \"Who wrote these?\" she asked. Grandma smiled. \"Your grandfather. We met when I was nineteen, but he had to work in Canada for two years. We wrote to each other every week.\" Noa was amazed. \"Didn't you have phones?\" Grandma laughed. \"We had phones, dear, but calls were very expensive. And I think letters are more romantic.\"",
    translation: 'בזמן שנועה עזרה לסבתא רות לנקות את עליית הגג, היא מצאה קופסה עם מכתבים ישנים. "מי כתב את אלה?" היא שאלה. סבתא חייכה. "סבא שלך. נפגשנו כשהייתי בת תשע-עשרה, אבל הוא היה צריך לעבוד בקנדה שנתיים. כתבנו זה לזה כל שבוע." נועה הייתה מופתעת. "לא היו לכם טלפונים?" סבתא צחקה. "היו לנו טלפונים, יקירתי, אבל שיחות היו מאוד יקרות. וחוץ מזה, אני חושבת שמכתבים רומנטיים יותר."',
    questions: [['איפה נועה מצאה את המכתבים?', ['בעליית הגג', 'במטבח', 'בגינה'], 0], ['למה הם כתבו מכתבים?', ['לא היו טלפונים בכלל', 'שיחות היו יקרות מאוד', 'הם לא אהבו לדבר'], 1], ['כמה זמן הסבא עבד בקנדה?', ['שנה', 'שנתיים', 'חמש שנים'], 1]],
  },
  {
    id: 'story-job-fair', level: 'B1', emoji: '🎪', title: 'The school fair', heTitle: 'יריד בית הספר',
    text: "Every year, Noa's school organises a fair to raise money for charity. This year, Noa and Sam decided to run a stall selling Israeli food. Noa's mum taught them how to make hummus and pitta. On the day of the fair, there was a long queue at their stall. People who had never tasted hummus kept coming back for more. By the end of the day, they had raised £350, more than any other stall. Sam said it was the best day of the year, mainly because he could eat the leftovers.",
    translation: 'כל שנה בית הספר של נועה מארגן יריד כדי לגייס כסף לצדקה. השנה נועה וסאם החליטו להפעיל דוכן שמוכר אוכל ישראלי. אמא של נועה לימדה אותם להכין חומוס ופיתות. ביום היריד היה תור ארוך בדוכן שלהם. אנשים שאף פעם לא טעמו חומוס חזרו שוב ושוב. עד סוף היום הם גייסו 350 פאונד, יותר מכל דוכן אחר. סאם אמר שזה היה היום הכי טוב בשנה, בעיקר כי הוא יכל לאכול את השאריות.',
    questions: [['למה בית הספר מארגן את היריד?', ['כדי לגייס כסף לצדקה', 'כדי לבחור תלמיד מצטיין', 'כדי למכור ספרים'], 0], ['מי לימד אותם להכין חומוס?', ['סבתא רות', 'אמא של נועה', 'המורה'], 1], ['למה סאם אהב את היום?', ['הוא ניצח בתחרות', 'הוא יכל לאכול את השאריות', 'הוא קיבל פרס'], 1]],
  },
  {
    id: 'story-power-cut', level: 'B1', emoji: '🕯️', title: 'The power cut', heTitle: 'הפסקת החשמל',
    text: "Last winter there was a power cut on Noa's street. It happened at seven in the evening, just as everyone was cooking dinner. At first people were annoyed, but then something unusual happened. Neighbours who had never spoken to each other came out with candles. Grandma Ruth made tea on her old gas stove and invited everyone in. They told stories and laughed until the lights came back three hours later. \"We should have a power cut more often,\" said Sam.",
    translation: 'בחורף שעבר הייתה הפסקת חשמל ברחוב של נועה. זה קרה בשבע בערב, בדיוק כשכולם בישלו ארוחת ערב. בהתחלה אנשים כעסו, אבל אז קרה משהו לא רגיל. שכנים שמעולם לא דיברו זה עם זה יצאו עם נרות. סבתא רות הכינה תה על כיריים הגז הישנות שלה והזמינה את כולם פנימה. הם סיפרו סיפורים וצחקו עד שהאור חזר שלוש שעות אחר כך. "צריכות להיות יותר הפסקות חשמל," אמר סאם.',
    questions: [['מתי קרתה הפסקת החשמל?', ['בבוקר', 'בשבע בערב', 'בחצות'], 1], ['מה סבתא רות עשתה?', ['הלכה לישון', 'הכינה תה והזמינה את השכנים', 'התקשרה לחברת החשמל'], 1], ['כמה זמן לא היה חשמל?', ['שעה', 'שלוש שעות', 'יום שלם'], 1]],
  },
  // ---------- B2 ----------
  {
    id: 'story-decision', level: 'B2', emoji: '🎓', title: 'A difficult decision', heTitle: 'החלטה קשה',
    text: "When Noa was offered a place at a university in Edinburgh, she was thrilled, but also torn. If she accepted, she would have to leave London, her friends and the café where she had worked for two years. Sam tried to hide how disappointed he was. \"If I were you, I'd go,\" he said eventually. \"You'd regret it otherwise.\" Grandma Ruth agreed: \"The best opportunities are rarely the comfortable ones.\" Noa spent a sleepless night weighing it up, and by morning she had made up her mind.",
    translation: 'כשנועה קיבלה הצעה ללמוד באוניברסיטה באדינבורו, היא התרגשה מאוד, אבל גם הייתה קרועה. אם היא תסכים, היא תצטרך לעזוב את לונדון, את החברים ואת בית הקפה שבו עבדה שנתיים. סאם ניסה להסתיר כמה הוא מאוכזב. "אם הייתי במקומך, הייתי נוסע," הוא אמר לבסוף. "אחרת היית מצטערת." סבתא רות הסכימה: "ההזדמנויות הכי טובות הן לעתים רחוקות הנוחות." נועה העבירה לילה בלי שינה בשקילת הדברים, ועד הבוקר היא כבר החליטה.',
    questions: [['איפה נמצאת האוניברסיטה?', ['בלונדון', 'באדינבורו', 'בתל אביב'], 1], ['מה סאם יעץ לנועה?', ['להישאר בלונדון', 'לנסוע', 'לחכות שנה'], 1], ['מה פירוש "made up her mind"?', ['שינתה את דעתה', 'החליטה', 'שכחה'], 1]],
  },
  {
    id: 'story-review', level: 'B2', emoji: '⭐', title: 'The one-star review', heTitle: 'הביקורת של כוכב אחד',
    text: "One morning, Kate discovered that someone had left a one-star review of the café online, claiming the coffee was cold and the staff were rude. Noa was upset, because she had been working that day. Instead of arguing, Kate wrote a polite reply, apologising and inviting the customer back for a free coffee. A week later, the same customer came in. He admitted that he had been in a terrible mood that day. Before leaving, he changed his review to five stars.",
    translation: 'בוקר אחד קייט גילתה שמישהו השאיר ביקורת של כוכב אחד על בית הקפה באינטרנט, וטען שהקפה היה קר והצוות היה גס רוח. נועה הייתה נסערת, כי היא עבדה באותו יום. במקום להתווכח, קייט כתבה תשובה מנומסת, התנצלה והזמינה את הלקוח לחזור לקפה חינם. שבוע אחר כך אותו לקוח הגיע. הוא הודה שהיה במצב רוח נורא באותו יום. לפני שעזב, הוא שינה את הביקורת לחמישה כוכבים.',
    questions: [['על מה הלקוח התלונן?', ['על המחירים', 'על קפה קר וצוות גס', 'על הרעש'], 1], ['איך קייט הגיבה?', ['כתבה תשובה מנומסת והזמינה אותו לחזור', 'מחקה את הביקורת', 'התווכחה איתו'], 0], ['למה הלקוח כתב את הביקורת?', ['הוא היה במצב רוח נורא', 'הקפה באמת היה קר', 'מישהו ביקש ממנו'], 0]],
  },
  // ---------- C1 ----------
  {
    id: 'story-first-article', level: 'C1', emoji: '📰', title: 'The first article', heTitle: 'הכתבה הראשונה',
    text: "Years later, Noa found herself working as a junior reporter at a London newspaper. Her first assignment seemed deceptively simple: a piece about her own neighbourhood. Yet the more people she interviewed, the more she realised how little she had truly noticed. The quiet man at the corner shop, it turned out, had been a celebrated pianist in his youth. Not until she sat down to write did Noa understand what Grandma Ruth had meant all those years ago: everyone has a story, if only you bother to ask.",
    translation: 'שנים אחר כך נועה מצאה את עצמה עובדת ככתבת זוטרה בעיתון בלונדון. המשימה הראשונה שלה נראתה פשוטה באופן מטעה: כתבה על השכונה שלה. אבל ככל שראיינה יותר אנשים, היא הבינה כמה מעט באמת שמה לב. האיש השקט מהמכולת בפינה, כך התברר, היה פסנתרן מפורסם בצעירותו. רק כשהתיישבה לכתוב, נועה הבינה למה סבתא רות התכוונה לפני כל השנים האלה: לכל אחד יש סיפור, אם רק טורחים לשאול.',
    questions: [['מה הייתה המשימה הראשונה של נועה?', ['כתבה על השכונה שלה', 'ראיון עם פוליטיקאי', 'ביקורת מסעדה'], 0], ['מי היה האיש מהמכולת בצעירותו?', ['שחקן כדורגל', 'פסנתרן מפורסם', 'עיתונאי'], 1], ['מה המשמעות של "deceptively simple"?', ['פשוט באמת', 'נראה פשוט אבל לא היה', 'מסובך מאוד ומשעמם'], 1]],
  },
];

export const storyLessons: LessonContent[] = STORIES.map((s) => ({
  id: s.id,
  title: s.heTitle,
  subtitle: s.title,
  exercises: [
    {
      type: 'story',
      id: `${s.id}-e1`,
      prompt: 'קראו או הקשיבו, ולחצו על מילה כדי לראות תרגום',
      title: s.title,
      text: s.text,
      translation: s.translation,
      questions: s.questions.map(([question, options, correctIndex]) => ({ question, options, correctIndex })),
    },
  ],
}));

export const storyList = STORIES.map((s) => ({ id: s.id, level: s.level, emoji: s.emoji, title: s.title, heTitle: s.heTitle }));
