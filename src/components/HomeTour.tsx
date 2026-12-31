import { useState } from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import AppText from './AppText';
import Button from './Button';
import { colors, radius, spacing } from '../theme/theme';

// סיור היכרות קצר: מופיע פעם אחת, בכניסה הראשונה למסך הבית.
const STEPS = [
  { emoji: '👋', title: 'ברוכים הבאים ל-Mila!', text: 'בכל יום מחכה לכם כאן תוכנית קצרה: שיעור חדש, חזרה ותרגול. כמה דקות ביום עושות את ההבדל.' },
  { emoji: '▶️', title: 'ממשיכים מאיפה שעצרתם', text: 'הכרטיס הגדול "ממשיכים" מוביל תמיד לשיעור הבא שלכם. ליאו ישאיר לכם שם גם הודעה כל יום 🐱' },
  { emoji: '🧩', title: 'עוד המון דרכים ללמוד', text: 'באריחים הצבעוניים: משחקים, שיחון לחיים, סיפורים, מעבדת הגייה, המילים שלכם ודקדוק.' },
  { emoji: '🗺️', title: 'הסרגל למטה', text: 'מסלול = כל היחידות והמבחנים. דקדוק = כל הנושאים. חזרה = מה שעומד להישכח. פרופיל = ההתקדמות, ההישגים והתעודות.' },
];

export default function HomeTour({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0);
  const current = STEPS[step];
  const last = step === STEPS.length - 1;

  return (
    <Modal transparent animationType="fade" onRequestClose={onDone}>
      <View style={styles.backdrop}>
        <View style={styles.card} accessibilityViewIsModal>
          <AppText style={styles.emoji}>{current.emoji}</AppText>
          <AppText variant="title" color={colors.primary} style={styles.center}>{current.title}</AppText>
          <AppText style={styles.center}>{current.text}</AppText>

          {/* נקודות התקדמות */}
          <View style={styles.dots}>
            {STEPS.map((_, i) => (
              <View key={i} style={[styles.dot, i === step && styles.dotOn]} />
            ))}
          </View>

          <Button title={last ? 'מתחילים! 🚀' : 'הבא'} onPress={() => (last ? onDone() : setStep(step + 1))} />
          {!last && (
            <Pressable onPress={onDone} accessibilityRole="button" hitSlop={8}>
              <AppText variant="caption" style={styles.center}>דילוג על הסיור</AppText>
            </Pressable>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(15, 23, 42, 0.55)', alignItems: 'center', justifyContent: 'center', padding: spacing.lg },
  card: { width: '100%', maxWidth: 420, gap: spacing.md, padding: spacing.lg, borderRadius: radius.lg, backgroundColor: colors.surface },
  emoji: { fontSize: 56, lineHeight: 70, textAlign: 'center' },
  center: { textAlign: 'center' },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 6 },
  dot: { width: 8, height: 8, borderRadius: radius.pill, backgroundColor: colors.border },
  dotOn: { width: 22, backgroundColor: colors.primary },
});
