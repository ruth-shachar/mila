import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AppText from '../components/AppText';
import Screen from '../components/Screen';
import { getCastMember } from '../content/cast';
import { scenarios } from '../content/scenarios';
import { levelBelow } from '../content/types';
import { isTutorConfigured } from '../services/tutor';
import { useLearner } from '../state/LearnerContext';
import { AI_CHAT_ENABLED } from '../config/features';
import { colors, radius, spacing } from '../theme/theme';

// בחירת שיחה עם AI: כל תרחיש = דמות ומצב. הדמות מדברת ברמה שלך ומתקנת טעויות בעדינות.
export default function TalkScreen() {
  const navigation = useNavigation();
  const learner = useLearner();
  // השיחה נפתחת רק כשהפיצ'ר מופעל וגם השרת מחובר. אחרת: לחיצה מראה הודעה, בלי לפתוח צ'אט ריק
  const chatOpen = AI_CHAT_ENABLED && isTutorConfigured();
  const [soonNote, setSoonNote] = useState(false);

  return (
    <Screen>
      <Pressable onPress={() => navigation.goBack()} accessibilityRole="button" accessibilityLabel="סגירה" hitSlop={12}>
        <AppText variant="subtitle" color={colors.textMuted}>✕</AppText>
      </Pressable>
      <AppText variant="title" color={colors.primary}>💬 שיחה עם AI</AppText>
      <AppText>
        מדברים באנגלית עם הדמויות של Mila, בכתב או בקול. הן מדברות ברמה {learner.level}, ומתקנות טעויות בעדינות
        ובעברית.
      </AppText>

      {!chatOpen && (
        <View style={[styles.notice, soonNote && styles.noticeStrong]}>
          <AppText variant="subtitle">🔜 השיחה עם AI תיפתח בקרוב</AppText>
          <AppText variant="caption" color={colors.text}>
            אנחנו עוד מחברים את השיחה החכמה. בינתיים אפשר להכיר את הדמויות ואת התרחישים שיחכו לכם כאן.
          </AppText>
        </View>
      )}

      <View style={styles.list}>
        {scenarios.map((s) => {
          const member = getCastMember(s.partner);
          const hard = levelBelow(learner.level, s.minLevel);
          return (
            <Pressable
              key={s.id}
              onPress={() => (chatOpen ? navigation.navigate('Chat', { scenarioId: s.id }) : setSoonNote(true))}
              accessibilityRole="button"
              accessibilityState={{ disabled: !chatOpen }}
              accessibilityHint={chatOpen ? undefined : 'השיחה עם AI תיפתח בקרוב'}
              style={({ pressed }) => [styles.card, !chatOpen && styles.cardDisabled, pressed && chatOpen && styles.pressed]}
            >
              <View style={styles.avatar}>
                <AppText style={styles.avatarEmoji}>{member.emoji}</AppText>
              </View>
              <View style={styles.flex}>
                <AppText variant="subtitle">
                  {s.emoji} {s.title}
                </AppText>
                <AppText variant="caption">
                  {member.name} · {s.description}
                </AppText>
                {hard && <AppText variant="caption" color={colors.primary}>מומלץ מרמה {s.minLevel} (אפשר לנסות!)</AppText>}
              </View>
              <AppText variant="subtitle" color={chatOpen ? colors.primary : colors.textMuted}>{chatOpen ? '←' : '🔒'}</AppText>
            </Pressable>
          );
        })}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, gap: 2 },
  notice: { gap: spacing.xs, padding: spacing.md, borderRadius: radius.md, backgroundColor: colors.yellowSoft },
  // לחצו על תרחיש סגור: ההודעה מודגשת, כדי שיראו למה לא נפתח
  noticeStrong: { borderWidth: 2, borderColor: colors.accent },
  // סגור: רקע קרם ומסגרת מקווקוות במקום שקיפות (הטקסט נשאר קריא)
  cardDisabled: { backgroundColor: colors.background, borderWidth: 1, borderColor: colors.border, borderStyle: 'dashed' },
  list: { gap: spacing.sm },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
  },
  pressed: { opacity: 0.85 },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: radius.pill,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarEmoji: { fontSize: 32, lineHeight: 42 },
});
