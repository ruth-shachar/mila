import { StyleSheet } from 'react-native';
import AppText from './AppText';
import Button from './Button';
import Confetti from './Confetti';
import Screen from './Screen';
import { colors, spacing } from '../theme/theme';

type Props = {
  newRecord: boolean;
  emoji: string;
  title: string; // למשל "סיימת!"
  scoreText: string; // למשל "7 מתוך 8"
  xp: number;
  best?: string; // השיא הקודם, כשלא נשבר
  onAgain: () => void;
  onClose: () => void;
};

// מסך סוף משחק אחיד: תוצאה, נקודות, שיא, ו"עוד פעם"
export default function GameOver({ newRecord, emoji, title, scoreText, xp, best, onAgain, onClose }: Props) {
  return (
    <Screen contentStyle={styles.center}>
      <AppText style={styles.big}>{newRecord ? '🏆' : emoji}</AppText>
      <AppText variant="title" color={colors.primary} style={styles.text}>
        {newRecord ? 'שיא חדש!' : title}
      </AppText>
      <AppText variant="subtitle" style={styles.text}>{scoreText}</AppText>
      <AppText style={styles.text}>⭐ +{xp} נקודות</AppText>
      {!newRecord && best && <AppText variant="caption" style={styles.text}>השיא שלכם: {best}</AppText>}
      <Button title="עוד פעם! 🔁" onPress={onAgain} />
      <Button title="סגירה" variant="secondary" onPress={onClose} />
      {xp > 0 && <Confetti />}
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { justifyContent: 'center', gap: spacing.md },
  big: { fontSize: 64, lineHeight: 80, textAlign: 'center' },
  text: { textAlign: 'center' },
});
