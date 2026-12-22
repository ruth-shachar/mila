import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View, type TextInputProps } from 'react-native';
import AppText from './AppText';
import { colors, fonts, radius, spacing, textStart } from '../theme/theme';

type Props = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  error?: string | null; // הודעת שגיאה מתחת לשדה
  secure?: boolean; // שדה סיסמה (עם כפתור הצגה/הסתרה)
  ltr?: boolean; // טקסט משמאל לימין (מייל, סיסמה)
} & Pick<TextInputProps, 'placeholder' | 'keyboardType' | 'autoComplete' | 'autoCapitalize' | 'onSubmitEditing' | 'returnKeyType'>;

// צבע טקסט לשגיאה: כתום כהה, קריא על רקע בהיר (האלמוג הרגיל בהיר מדי לטקסט)
const ERROR_TEXT = colors.errorText;

// שדה טקסט עם כותרת, מצב מודגש כשכותבים בו, והודעת שגיאה.
export default function TextField({ label, value, onChangeText, error, secure = false, ltr = false, ...rest }: Props) {
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(true);

  return (
    <View style={styles.wrap}>
      <AppText variant="caption" color={colors.text}>{label}</AppText>
      <View style={[styles.box, focused && styles.boxFocused, !!error && styles.boxError]}>
        <TextInput
          value={value}
          onChangeText={onChangeText}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          secureTextEntry={secure && hidden}
          placeholderTextColor={colors.textMuted}
          style={[styles.input, { textAlign: ltr ? 'left' : textStart, writingDirection: ltr ? 'ltr' : 'rtl' }]}
          accessibilityLabel={label}
          {...rest}
        />
        {secure && (
          <Pressable
            onPress={() => setHidden(!hidden)}
            accessibilityRole="button"
            accessibilityLabel={hidden ? 'הצגת הסיסמה' : 'הסתרת הסיסמה'}
            hitSlop={8}
          >
            <AppText variant="caption" color={colors.primary}>{hidden ? 'הצגה' : 'הסתרה'}</AppText>
          </Pressable>
        )}
      </View>
      {!!error && (
        <AppText variant="caption" color={ERROR_TEXT} accessibilityLiveRegion="polite">
          {error}
        </AppText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 4 },
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    borderWidth: 2,
    borderColor: colors.border,
    backgroundColor: colors.background,
  },
  boxFocused: { borderColor: colors.primary, backgroundColor: colors.surface },
  boxError: { borderColor: colors.accent },
  input: {
    flex: 1,
    fontFamily: fonts.regular,
    fontSize: 17,
    paddingVertical: spacing.md,
    color: colors.text,
  },
});
