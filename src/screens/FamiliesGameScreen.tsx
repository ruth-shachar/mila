import { useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AppText from '../components/AppText';
import Button from '../components/Button';
import GameHeader from '../components/GameHeader';
import GameOver from '../components/GameOver';
import ProgressBar from '../components/ProgressBar';
import Screen from '../components/Screen';
import { wordFamilies, type FamilyWord } from '../content/wordFamilies';
import { LEVELS, type Level } from '../content/types';
import { freshPool, remember } from '../services/freshness';
import { playSound } from '../services/sounds';
import { speakEnglish } from '../services/speech';
import { useLearner } from '../state/LearnerContext';
import { colors, englishText, radius, spacing } from '../theme/theme';

const ROUNDS = 8;

type Round = { sentence: string; answer: string; he: string; options: FamilyWord[] };

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// סבבים מהמשפחות של הרמה של הלומד/ת ומתחתיה (משפט אחד מכל משפחה, כדי שלא יחזור)
function newRounds(level: Level): Round[] {
  const max = LEVELS.indexOf(level);
  const pool = wordFamilies.filter((f) => LEVELS.indexOf(f.level) <= max && LEVELS.indexOf(f.level) >= max - 1);
  const families = shuffle(pool.length >= ROUNDS ? pool : wordFamilies.filter((f) => LEVELS.indexOf(f.level) <= Math.max(max, 1)));
  return families.slice(0, ROUNDS).map((f) => {
    // משפט שעוד לא היה במשחק לאחרונה (אם יש)
    const examples = freshPool('families', f.examples, (e) => e[0], 1);
    const [sentence, answer, he] = examples[Math.floor(Math.random() * examples.length)];
    remember('families', [sentence]);
    const right = f.words.find((w) => w.en === answer)!;
    const others = shuffle(f.words.filter((w) => w.en !== answer)).slice(0, 3);
    return { sentence, answer, he, options: shuffle([right, ...others]) };
  });
}

// משחק משפחות מילים: משפט עם חור, ובוחרים את הצורה הנכונה מאותה משפחה (happy / happiness / happily).
export default function FamiliesGameScreen() {
  const navigation = useNavigation();
  const learner = useLearner();
  const [stage, setStage] = useState<'ready' | 'playing' | 'done'>('ready');
  const [rounds, setRounds] = useState<Round[]>(() => newRounds(learner.level));
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [bestBefore, setBestBefore] = useState(learner.gameBests.families);
  const startedAt = useRef(0);

  function start() {
    setRounds(newRounds(learner.level));
    setIndex(0);
    setScore(0);
    setPicked(null);
    setBestBefore(learner.gameBests.families);
    startedAt.current = Date.now();
    setStage('playing');
  }

  const round = rounds[index];

  function choose(word: string) {
    if (picked) return;
    const right = word === round.answer;
    setPicked(word);
    playSound(right ? 'correct' : 'wrong');
    if (right) setScore(score + 1);
    speakEnglish(round.sentence.replace('___', round.answer));
  }

  function next() {
    if (index + 1 >= rounds.length) {
      const seconds = Math.round((Date.now() - startedAt.current) / 1000);
      learner.gameFinished('families', score, false, score * 3, seconds);
      playSound('finish');
      setStage('done');
      return;
    }
    setIndex(index + 1);
    setPicked(null);
  }

  if (stage === 'done') {
    return (
      <GameOver
        newRecord={score > (bestBefore ?? 0)}
        emoji="👪"
        title="סיימתם!"
        scoreText={`${score} מתוך ${rounds.length} נכון`}
        xp={score * 3}
        best={`${bestBefore ?? 0}/${ROUNDS}`}
        onAgain={start}
        onClose={() => navigation.goBack()}
      />
    );
  }

  if (stage === 'ready') {
    return (
      <Screen contentStyle={styles.centerScreen}>
        <GameHeader title="👪 משפחות מילים" />
        <AppText style={styles.big}>👪</AppText>
        <AppText style={styles.center}>
          לכל מילה יש משפחה: שם עצם, פועל, תואר ותואר הפועל. בכל משפט חסרה מילה. בחרו את בן המשפחה שמתאים למשפט.
        </AppText>
        <AppText variant="caption" color={colors.primary} style={[englishText, styles.center]}>happy · happiness · happily · unhappy</AppText>
        <AppText variant="subtitle" style={styles.center}>🏆 השיא שלכם: {learner.gameBests.families ?? 0}/{ROUNDS}</AppText>
        <Button title="מתחילים!" onPress={start} />
      </Screen>
    );
  }

  const [before, after] = round.sentence.split('___');
  const right = picked === round.answer;
  const answerWord = round.options.find((o) => o.en === round.answer)!;

  return (
    <Screen>
      <GameHeader title="👪 משפחות מילים" info={`${index + 1}/${rounds.length}`} />
      <ProgressBar progress={index / rounds.length} />
      <AppText variant="subtitle">⭐ {score}</AppText>

      <View style={styles.sentenceCard}>
        <AppText variant="title" style={[englishText, styles.sentence]}>
          {before}
          <AppText variant="title" color={picked ? (right ? colors.success : colors.accent) : colors.primary}>
            {picked ? round.answer : '_____'}
          </AppText>
          {after}
        </AppText>
        <AppText variant="caption" style={styles.center}>{round.he}</AppText>
      </View>

      <View style={styles.options}>
        {round.options.map((o) => {
          const isAnswer = picked && o.en === round.answer;
          const isWrongPick = picked === o.en && !right;
          return (
            <Pressable
              key={o.en}
              onPress={() => choose(o.en)}
              accessibilityRole="button"
              style={({ pressed }) => [styles.option, isAnswer && styles.optionRight, isWrongPick && styles.optionWrong, pressed && !picked && styles.pressed]}
            >
              <AppText variant="subtitle" style={englishText}>{o.en}</AppText>
              <AppText variant="caption">{o.pos}</AppText>
            </Pressable>
          );
        })}
      </View>

      {picked && (
        <View style={[styles.feedback, right ? styles.optionRight : styles.optionWrong]}>
          <AppText variant="subtitle">{right ? '✅ נכון!' : '❌ לא בדיוק'}</AppText>
          <AppText>
            צריך כאן {answerWord.pos} ({answerWord.he}):
          </AppText>
          <AppText color={colors.primary} style={englishText}>{answerWord.en}</AppText>
        </View>
      )}
      {picked && <Button title={index + 1 >= rounds.length ? 'לסיום' : 'הבא ←'} onPress={next} />}
    </Screen>
  );
}

const styles = StyleSheet.create({
  centerScreen: { justifyContent: 'center', gap: spacing.md },
  big: { fontSize: 56, lineHeight: 70, textAlign: 'center' },
  center: { textAlign: 'center' },
  sentenceCard: {
    gap: spacing.sm,
    padding: spacing.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderColor: colors.border,
  },
  sentence: { textAlign: 'center' },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  option: {
    flexGrow: 1,
    flexBasis: '45%',
    alignItems: 'center',
    gap: 2,
    padding: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 2,
    borderBottomWidth: 5,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  optionRight: { borderColor: colors.success, backgroundColor: colors.successSoft },
  optionWrong: { borderColor: colors.accent, backgroundColor: colors.accentSoft },
  pressed: { transform: [{ translateY: 3 }], borderBottomWidth: 2 },
  feedback: { gap: spacing.xs, padding: spacing.md, borderRadius: radius.lg, borderWidth: 2 },
});
