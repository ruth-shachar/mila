import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AppText from '../components/AppText';
import Button from '../components/Button';
import ChoiceOption, { ChoiceState } from '../components/ChoiceOption';
import GameHeader from '../components/GameHeader';
import GameOver from '../components/GameOver';
import Screen from '../components/Screen';
import TapText from '../components/TapText';
import { units } from '../content';
import { castIntro, getCastMember, storySummary } from '../content/cast';
import ResponsiveGrid from '../components/ResponsiveGrid';
import { freshPool, remember } from '../services/freshness';
import { playSound } from '../services/sounds';
import { speakLine } from '../services/speech';
import { useLearner } from '../state/LearnerContext';
import { colors, radius, spacing } from '../theme/theme';

const ROUNDS = 8;
const MAIN_CAST = ['Noa', 'Sam', 'Grandma Ruth', 'Kate', 'Priya', 'Martin', 'Mum', 'Itai'];
const secondsSince = (start: number) => Math.round((Date.now() - start) / 1000);

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

type Round = { text: string; translation: string; speaker: string; options: string[] };

// משפטים מהסרטונים, של הדמויות הראשיות (בלי "Meow!" וכאלה קצרים מדי).
// קודם משיעורים שהלומד/ת כבר עשה/תה (כדי שיזכרו), ואם אין מספיק, משלימים מכל השאר.
function newRounds(completed: string[]): Round[] {
  const linesOf = (done: boolean) =>
    units
      .flatMap((u) => u.lessons)
      .filter((l) => completed.includes(l.id) === done)
      .flatMap((l) => l.exercises.flatMap((e) => (e.type === 'video' ? e.lines : [])))
      .filter((l) => MAIN_CAST.includes(l.speaker) && l.text.split(' ').length >= 4);
  // קודם משפטים מסרטונים שכבר ראו, ומתוכם קודם כאלה שעוד לא היו במשחק לאחרונה
  const lines = freshPool('whosaid', [...shuffle(linesOf(true)), ...shuffle(linesOf(false))], (l) => l.text, ROUNDS).slice(0, ROUNDS);
  remember('whosaid', lines.map((l) => l.text));
  return lines
    .map((l) => ({
      text: l.text,
      translation: l.translation,
      speaker: l.speaker,
      options: shuffle([l.speaker, ...shuffle(MAIN_CAST.filter((c) => c !== l.speaker)).slice(0, 3)]),
    }));
}

// מי אמר את זה? משפט מהסרטונים, ומנחשים איזו דמות אמרה אותו.
export default function WhoSaidGameScreen() {
  const navigation = useNavigation();
  const learner = useLearner();
  const [stage, setStage] = useState<'intro' | 'playing'>('intro');
  const [rounds, setRounds] = useState<Round[]>(() => newRounds(learner.completedLessonIds));
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [startedAt, setStartedAt] = useState(() => Date.now());
  const [bestBefore, setBestBefore] = useState(learner.gameBests.whosaid);

  const finished = index >= rounds.length;
  const round = rounds[index];

  function choose(i: number) {
    if (picked !== null || !round) return;
    setPicked(i);
    const right = round.options[i] === round.speaker;
    playSound(right ? 'correct' : 'wrong');
    if (right) setScore(score + 1);
    // שומעים את המשפט בקול של הדמות האמיתית
    speakLine(round.text, { speaker: round.speaker, slow: false, onDone: () => {} });
  }

  function next() {
    const nextIndex = index + 1;
    setIndex(nextIndex);
    setPicked(null);
    if (nextIndex >= rounds.length) {
      playSound('finish');
      learner.gameFinished('whosaid', score, false, score * 3, secondsSince(startedAt));
    }
  }

  function restart() {
    setRounds(newRounds(learner.completedLessonIds));
    setIndex(0);
    setPicked(null);
    setScore(0);
    setStartedAt(Date.now());
    setBestBefore(learner.gameBests.whosaid);
  }

  if (finished) {
    const best = bestBefore ?? 0;
    return (
      <GameOver
        newRecord={score > best}
        emoji="🎬"
        title="סיימתם!"
        scoreText={`זיהית ${score} מתוך ${rounds.length} דמויות`}
        xp={score * 3}
        best={`${best}/${ROUNDS}`}
        onAgain={restart}
        onClose={() => navigation.goBack()}
      />
    );
  }

  // ---------- הכירו את הדמויות (לפני המשחק) ----------
  if (stage === 'intro') {
    return (
      <Screen>
        <GameHeader title="🎬 מי אמר את זה?" />
        <AppText variant="title" color={colors.primary}>הכירו את הדמויות</AppText>
        <View style={styles.summary}>
          <AppText variant="subtitle">📖 הסיפור בקצרה</AppText>
          <AppText>{storySummary}</AppText>
        </View>
        <ResponsiveGrid>
          {castIntro.map((c) => {
            const member = getCastMember(c.key);
            return (
              <View key={c.key} style={styles.person}>
                <View style={styles.avatar}>
                  <AppText style={styles.avatarEmoji}>{member.emoji}</AppText>
                </View>
                <View style={styles.flex}>
                  <AppText variant="subtitle">{member.name}</AppText>
                  <AppText variant="caption" color={colors.text}>{c.about}</AppText>
                  <AppText variant="caption" color={colors.primary}>📍 {c.where}</AppText>
                </View>
              </View>
            );
          })}
        </ResponsiveGrid>
        <AppText variant="caption">
          במשחק יופיעו משפטים מהסרטונים, קודם משיעורים שכבר עשיתם. נחשו מי אמר כל משפט!
        </AppText>
        <Button title="הכרתי, מתחילים! 🎬" onPress={() => setStage('playing')} />
      </Screen>
    );
  }

  function stateOf(i: number): ChoiceState {
    if (picked === null) return 'idle';
    if (round.options[i] === round.speaker) return 'correct';
    if (i === picked) return 'wrong';
    return 'faded';
  }

  return (
    <Screen>
      <GameHeader title="🎬 מי אמר את זה?" info={`${index + 1}/${rounds.length} · ⭐ ${score}`} />

      <View style={styles.quote}>
        <AppText style={styles.mark}>“</AppText>
        <TapText text={round.text} variant="subtitle" />
        {picked !== null && <AppText variant="caption">{round.translation}</AppText>}
      </View>

      <View style={styles.options}>
        {round.options.map((speaker, i) => {
          const member = getCastMember(speaker);
          return (
            <ChoiceOption
              key={speaker}
              label={`${member.emoji} ${member.name}`}
              state={stateOf(i)}
              disabled={picked !== null}
              onPress={() => choose(i)}
            />
          );
        })}
      </View>

      {picked !== null && <Button title={index + 1 === rounds.length ? 'לתוצאה' : 'המשך'} onPress={next} />}
    </Screen>
  );
}

const styles = StyleSheet.create({
  quote: { gap: spacing.xs, padding: spacing.lg, borderRadius: radius.lg, backgroundColor: colors.surface, borderWidth: 2, borderColor: colors.primarySoft },
  mark: { fontSize: 48, lineHeight: 48, color: colors.primary },
  options: { gap: spacing.sm },
  flex: { flex: 1, gap: 2 },
  summary: { gap: spacing.xs, padding: spacing.md, borderRadius: radius.lg, backgroundColor: colors.yellowSoft },
  person: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.md, borderRadius: radius.lg, backgroundColor: colors.surface },
  avatar: { width: 56, height: 56, borderRadius: radius.pill, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' },
  avatarEmoji: { fontSize: 32, lineHeight: 42 },
});
