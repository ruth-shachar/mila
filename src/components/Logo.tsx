import { Image, StyleSheet, View } from 'react-native';
import AppText from './AppText';
import icon from '../../assets/icon.png';
import { colors, fonts, radius } from '../theme/theme';

type Props = {
  size?: number; // גובה האייקון
  textColor?: string;
};

// הלוגו של Mila: האייקון (בועת דיבור) והשם, ביחד.
export default function Logo({ size = 40, textColor = colors.primary }: Props) {
  return (
    <View style={styles.row} accessibilityRole="header" accessibilityLabel="Mila">
      <Image source={icon} style={{ width: size, height: size, borderRadius: radius.md * (size / 48) }} />
      <AppText style={[styles.text, { fontSize: size * 0.85, lineHeight: size * 1.1, color: textColor }]}>Mila</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  text: { fontFamily: fonts.bold },
});
