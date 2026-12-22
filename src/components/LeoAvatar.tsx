import { StyleSheet, View } from 'react-native';
import AppText from './AppText';
import type { LeoSlot } from '../services/leo';

type Props = { size: number; worn: Partial<Record<LeoSlot, string>> };

// ליאו עם האביזרים שלו: החתול באמצע, וכל פריט במקום שלו (ראש, פנים, צוואר, יד).
export default function LeoAvatar({ size, worn }: Props) {
  const item = (emoji: string | undefined, scale: number, style: object) =>
    emoji ? (
      <AppText style={[styles.item, { fontSize: size * scale, lineHeight: size * scale * 1.25 }, style]}>{emoji}</AppText>
    ) : null;

  return (
    <View style={{ width: size * 1.5, height: size * 1.5 }} accessibilityLabel="ליאו">
      <AppText style={[styles.cat, { fontSize: size, lineHeight: size * 1.3, top: size * 0.25 }]}>🐱</AppText>
      {item(worn.head, 0.55, { top: -size * 0.12 })}
      {item(worn.face, 0.42, { top: size * 0.48 })}
      {item(worn.neck, 0.4, { top: size * 1.0 })}
      {item(worn.hand, 0.45, { top: size * 0.85, left: size * 1.0, right: undefined })}
    </View>
  );
}

const styles = StyleSheet.create({
  cat: { position: 'absolute', left: 0, right: 0, textAlign: 'center' },
  item: { position: 'absolute', left: 0, right: 0, textAlign: 'center' },
});
