import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AppText from '../components/AppText';
import Button from '../components/Button';
import GameHeader from '../components/GameHeader';
import GameOver from '../components/GameOver';
import Screen from '../components/Screen';
import { gameWords } from '../services/practice';
import { playSound } from '../services/sounds';
import { speakEnglish } from '../services/speech';
import { useLearner } from '../state/LearnerContext';
import { colors, ltrRow, radius, spacing } from '../theme/theme';

const ROUNDS = 5;
const SCOOPS = 6; // כמה טעויות מותר לכל מילה
const LETTERS = 'abcdefghijklmnopqrstuvwxyz'.split('');
const secondsSince = (start: number) => Math.round((Date.now() - start) / 1000);

// גלידה נמסה: מנחשים אותיות של מילה באנגלית (עם רמז בעברית).
// כל טעות מורידה כדור גלידה. צריך לפתור לפני שהכול נמס!
export default function IceCreamGameScreen() {
  const navigation = useNavigation();
  const learner = useLearner();
  const [words, setWords] = useState(() => gameWords(learner.level, ROUNDS, 'scramble', 'icecream'));
  const [index, setIndex] = useState(0);
  const [guessed, setGuessed] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [startedAt, setStartedAt] = useState(() => Date.now());
  const [bestBefore, setBestBefore] = useState(learner.gameBests.icecream);

  const finished = index >= words.length;
  const word = words[index];
  const target = word ? word.en.toLowerCase() : '';
  const mistakes = guessed.filter((l) => !target.includes(l)).length;
  const scoopsLeft = SCOOPS - mistakes;
  const solved = !!word && target.split('').every((l) => guessed.includes(l));
  const lost = scoopsLeft <= 0;
  const roundOver = solved || lost;

  function guess(letter: string) {
    if (roundOver || guessed.includes(letter)) return;
    const next = [...guessed, letter];
    setGuessed(next);
    if (target.includes(letter)) {
      const nowSolved = target.split('').every((l) => next.includes(l));
      playSound(nowSolved ? 'finish' : 'correct');
      if (nowSolved) {
        setScore(score + 1);
        speakEnglish(word.en);
      }
    } else {
      playSound('wrong');
      if (SCOOPS - (mistakes + 1) <= 0) speakEnglish(word.en);
    }
  }

  function nextWord() {
    const nextIndex = index + 1;
    setIndex(nextIndex);
    setGuessed([]);
    if (nextIndex >= words.length) {
      learner.gameFinished('icecream', score, false, score * 6, secondsSince(startedAt));
    }
  }

  function restart() {
    setWords(gameWords(learner.level, ROUNDS, 'scramble', 'icecream'));
    setIndex(0);
    setGuessed([]);
    setScore(0);
    setStartedAt(Date.now());
    setBestBefore(learner.gameBests.icecream);
  }

  if (finished) {
    const best = bestBefore ?? 0;
    return (
      <GameOver
        newRecord={score > best}
        emoji="🍦"
        title="סיימתם!"
        scoreText={`פתרת ${score} מתוך ${words.length} מילים`}
        xp={score * 6}
        best={`${best}/${ROUNDS}`}
        onAgain={restart}
        onClose={() => navigation.goBack()}
      />
    );
  }

  return (
    <Screen>
      <GameHeader title="🍦 גלידה נמסה" info={`${index + 1}/${words.length} · ⭐ ${score}`} />

      {/* הגלידה: כדור לכל ניסיון שנשאר */}
      <View style={styles.cone} accessibilityLabel={`נשארו ${scoopsLeft} כדורים`}>
        <View style={styles.scoops}>
          {Array.from({ length: SCOOPS }, (_, i) => (
            <AppText key={i} style={[styles.scoop, i >= scoopsLeft && styles.melted]}>{i < scoopsLeft ? '🍨' : '💧'}</AppText>
          ))}
        </View>
        <AppText variant="caption">
          {lost ? 'אוי, הגלידה נמסה! 💧' : solved ? 'הצלתם את הגלידה! 🎉' : `נשארו ${scoopsLeft} כדורים`}
        </AppText>
      </View>

      <View style={styles.hint}>
        {word.emoji && <AppText style={styles.hintEmoji}>{word.emoji}</AppText>}
        <AppText variant="subtitle">רמז: {word.he}</AppText>
      </View>

      {/* המילה: אותיות שנוחשו גלויות, השאר קו */}
      <View style={styles.slots}>
        {target.split('').map((l, i) => (
          <View key={i} style={[styles.slot, roundOver && !guessed.includes(l) && styles.slotReveal]}>
            <AppText variant="title">{guessed.includes(l) || roundOver ? l : ''}</AppText>
          </View>
        ))}
      </View>

      {roundOver ? (
        <Button title={index + 1 === words.length ? 'לתוצאה' : 'המילה הבאה'} onPress={nextWord} />
      ) : (
        <View style={styles.keyboard}>
          {LETTERS.map((l) => {
            const used = guessed.includes(l);
            const good = used && target.includes(l);
            return (
              <Pressable
                key={l}
                onPress={() => guess(l)}
                disabled={used}
                accessibilityRole="button"
                accessibilityLabel={`האות ${l}`}
                style={[styles.key, used && (good ? styles.keyGood : styles.keyBad)]}
              >
                <AppText variant="subtitle" color={used ? colors.textMuted : colors.text}>{l}</AppText>
              </Pressable>
            );
          })}
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  cone: { alignItems: 'center', gap: 4 },
  scoops: { flexDirection: 'row', gap: 2 },
  scoop: { fontSize: 30, lineHeight: 40 },
  melted: { opacity: 0.5 },
  hint: { alignItems: 'center', gap: 2, padding: spacing.md, borderRadius: radius.lg, backgroundColor: colors.yellowSoft },
  hintEmoji: { fontSize: 40, lineHeight: 52 },
  slots: { flexDirection: ltrRow, justifyContent: 'center', gap: 6, flexWrap: 'wrap' },
  slot: {
    width: 38,
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 3,
    borderColor: colors.primary,
  },
  slotReveal: { backgroundColor: colors.accentSoft, borderRadius: radius.sm },
  // המקלדת משמאל לימין, כמו מקלדת אנגלית
  keyboard: { flexDirection: ltrRow, flexWrap: 'wrap', justifyContent: 'center', gap: 6 },
  key: {
    width: 42,
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.sm,
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderBottomWidth: 4,
    borderColor: colors.border,
  },
  keyGood: { backgroundColor: colors.successSoft, borderColor: colors.success },
  keyBad: { backgroundColor: colors.background, opacity: 0.5 },
});
