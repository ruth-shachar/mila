import { Pressable, StyleSheet } from 'react-native';
import AppText from './AppText';
import { speakEnglish } from '../services/speech';
import { colors, radius } from '../theme/theme';

type Props = {
  text: string; // מה להשמיע (באנגלית)
  slow?: boolean; // השמעה איטית
  size?: number; // גודל הכפתור
};

// כפתור רמקול: לחיצה משמיעה את הטקסט באנגלית.
export default function SpeakButton({ text, slow = false, size = 48 }: Props) {
  return (
    <Pressable
      onPress={() => speakEnglish(text, slow)}
      accessibilityRole="button"
      accessibilityLabel={slow ? 'השמעה איטית' : 'השמעה'}
      hitSlop={8}
      style={({ pressed }) => [
        styles.button,
        { width: size, height: size },
        slow && styles.slow,
        pressed && styles.pressed,
      ]}
    >
      {/* 🐢 = איטי, 🔊 = רגיל. lineHeight גדול מהגופן כדי שהאימוג'י לא ייחתך */}
      <AppText style={{ fontSize: size * 0.45, lineHeight: size * 0.6 }}>{slow ? '🐢' : '🔊'}</AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  slow: { backgroundColor: colors.primarySoft },
  pressed: { opacity: 0.7 },
});
