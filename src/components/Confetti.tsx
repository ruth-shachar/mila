import { useEffect, useState } from 'react';
import { Animated, Dimensions, Platform, StyleSheet, View } from 'react-native';

// חגיגה בסוף שיעור: אימוג'ים שנופלים מלמעלה ומסתובבים. לא חוסם לחיצות.
const PIECES = ['🎉', '⭐', '✨', '🎊', '💛', '🌟'];
const COUNT = 26;
const useNativeDriver = Platform.OS !== 'web';

type Piece = { emoji: string; x: number; delay: number; duration: number; spin: number; size: number };

// משתמשים שביקשו במערכת "פחות תנועה" (prefers-reduced-motion): בלי חגיגה נופלת
function prefersReducedMotion(): boolean {
  if (Platform.OS !== 'web' || typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default function Confetti() {
  const [reduced] = useState(prefersReducedMotion);
  // המיקומים האקראיים נקבעים פעם אחת כשהחגיגה מופיעה
  const [pieces] = useState<Piece[]>(() => {
    const width = Math.min(Dimensions.get('window').width, 560);
    return Array.from({ length: COUNT }, (_, i) => ({
      emoji: PIECES[i % PIECES.length],
      x: Math.random() * (width - 30),
      delay: Math.random() * 600,
      duration: 1800 + Math.random() * 1200,
      spin: (Math.random() - 0.5) * 720,
      size: 18 + Math.random() * 16,
    }));
  });
  const [progress] = useState(() => pieces.map(() => new Animated.Value(0)));

  useEffect(() => {
    if (reduced) return;
    Animated.parallel(
      progress.map((value, i) =>
        Animated.timing(value, { toValue: 1, duration: pieces[i].duration, delay: pieces[i].delay, useNativeDriver }),
      ),
    ).start();
  }, [progress, pieces, reduced]);

  const height = Dimensions.get('window').height;
  if (reduced) return null;

  return (
    <View pointerEvents="none" style={styles.layer}>
      {pieces.map((piece, i) => (
        <Animated.Text
          key={i}
          style={{
            position: 'absolute',
            left: piece.x,
            top: -40,
            fontSize: piece.size,
            opacity: progress[i].interpolate({ inputRange: [0, 0.8, 1], outputRange: [1, 1, 0] }),
            transform: [
              { translateY: progress[i].interpolate({ inputRange: [0, 1], outputRange: [0, height * 0.9] }) },
              { rotate: progress[i].interpolate({ inputRange: [0, 1], outputRange: ['0deg', `${piece.spin}deg`] }) },
            ],
          }}
        >
          {piece.emoji}
        </Animated.Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  layer: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, overflow: 'hidden' },
});
