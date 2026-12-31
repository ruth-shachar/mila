import { useEffect, useRef, useState, type ComponentRef } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppText from '../components/AppText';
import SpeakButton from '../components/SpeakButton';
import TapText from '../components/TapText';
import { getCastMember } from '../content/cast';
import { getScenario } from '../content/scenarios';
import type { RootStackParamList } from '../navigation/types';
import { isRecognitionSupported, listenEnglish } from '../services/recognition';
import { speakLine, stopSpeaking } from '../services/speech';
import { isTutorConfigured, sendToTutor, TutorMessage } from '../services/tutor';
import { useLearner } from '../state/LearnerContext';
import { colors, englishText, fonts, radius, spacing } from '../theme/theme';

// הודעה בשיחה. אצל הלומד/ת: תיקון (אם היה). אצל הדמות: תרגום.
type ChatItem = {
  role: 'user' | 'assistant';
  content: string;
  translation?: string;
  corrected?: string;
  correction?: string;
};

// השרת מקבל עד 40 הודעות, אז השיחה נגמרת אחרי 19 הודעות של הלומד/ת
const MAX_USER_MESSAGES = 19;

// מסך השיחה עם AI
export default function ChatScreen() {
  const navigation = useNavigation();
  const learner = useLearner();
  const route = useRoute<RouteProp<RootStackParamList, 'Chat'>>();
  const scenario = getScenario(route.params.scenarioId);
  const member = getCastMember(scenario?.partner ?? 'Sam');

  const [items, setItems] = useState<ChatItem[]>(() =>
    scenario ? [{ role: 'assistant', content: scenario.opening.en, translation: scenario.opening.he }] : [],
  );
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [listening, setListening] = useState(false);
  const [shownTranslations, setShownTranslations] = useState<number[]>([]);
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);

  const configured = isTutorConfigured();
  const userCount = items.filter((i) => i.role === 'user').length;
  const finished = userCount >= MAX_USER_MESSAGES;

  // יציאה מהמסך: עוצרים הקראה
  useEffect(() => () => stopSpeaking(), []);

  if (!scenario) return null;

  async function send() {
    const message = text.trim();
    if (!message || sending || finished || !scenario) return;
    setText('');
    setError(null);
    const next: ChatItem[] = [...items, { role: 'user', content: message }];
    setItems(next);
    setSending(true);
    // לשרת שולחים בלי משפט הפתיחה (השרת כבר יודע אותו), ורק טקסט
    const history: TutorMessage[] = next.slice(1).map((i) => ({ role: i.role, content: i.content }));
    const result = await sendToTutor(scenario.id, learner.level, history);
    setSending(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    const { reply, translation, corrected, correction } = result.reply;
    // התיקון מוצמד להודעה של הלומד/ת, והתשובה נוספת אחריה
    const withCorrection = next.map((item, i) =>
      i === next.length - 1 && corrected ? { ...item, corrected, correction } : item,
    );
    setItems([...withCorrection, { role: 'assistant', content: reply, translation }]);
    speakLine(reply, { speaker: scenario?.partner ?? 'Sam', slow: false, onDone: () => {} });
    learner.earnXp(corrected ? 3 : 5);
  }

  // מקליטים משפט באנגלית, והוא נכנס לתיבת הכתיבה (אפשר לתקן לפני ששולחים)
  function listen() {
    stopSpeaking();
    setListening(true);
    listenEnglish({
      onResult: (alternatives) => setText(alternatives[0] ?? ''),
      onError: () => setError('לא שמענו. נסו שוב, או כתבו.'),
      onEnd: () => setListening(false),
    });
  }

  function toggleTranslation(i: number) {
    setShownTranslations((t) => (t.includes(i) ? t.filter((x) => x !== i) : [...t, i]));
  }

  return (
    <SafeAreaView style={styles.page} edges={['top', 'bottom']}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        {/* כותרת: הדמות והתרחיש */}
        <View style={styles.header}>
          <Pressable onPress={() => navigation.goBack()} accessibilityRole="button" accessibilityLabel="סגירה" hitSlop={12}>
            <AppText variant="subtitle" color={colors.textMuted}>✕</AppText>
          </Pressable>
          <View style={styles.headerAvatar}>
            <AppText style={styles.headerEmoji}>{member.emoji}</AppText>
          </View>
          <View style={styles.flex}>
            <AppText variant="subtitle">{member.name}</AppText>
            <AppText variant="caption">
              {scenario.emoji} {scenario.title} · רמה {learner.level}
            </AppText>
          </View>
        </View>

        {/* ההודעות */}
        <ScrollView
          ref={scroll}
          style={styles.flex}
          contentContainerStyle={styles.messages}
          onContentSizeChange={() => scroll.current?.scrollToEnd({ animated: true })}
          keyboardShouldPersistTaps="handled"
        >
          {items.map((item, i) =>
            item.role === 'assistant' ? (
              <View key={i} style={styles.themRow}>
                <AppText style={styles.smallAvatar}>{member.emoji}</AppText>
                <View style={[styles.bubble, styles.them]}>
                  <TapText text={item.content} />
                  <View style={styles.tools}>
                    <SpeakButton text={item.content} size={32} />
                    {item.translation && (
                      <Pressable onPress={() => toggleTranslation(i)} accessibilityRole="button" hitSlop={6}>
                        <AppText variant="caption" color={colors.primary}>
                          {shownTranslations.includes(i) ? 'הסתרת תרגום' : 'תרגום'}
                        </AppText>
                      </Pressable>
                    )}
                  </View>
                  {item.translation && shownTranslations.includes(i) && (
                    <AppText variant="caption">{item.translation}</AppText>
                  )}
                </View>
              </View>
            ) : (
              <View key={i} style={styles.meRow}>
                <View style={[styles.bubble, styles.me]}>
                  <AppText color={colors.onPrimary} style={englishText}>{item.content}</AppText>
                </View>
                {/* תיקון עדין, אם הייתה טעות */}
                {item.corrected && (
                  <View style={styles.correction}>
                    <AppText variant="caption" color={colors.text}>💡 {item.correction}</AppText>
                    <View style={styles.correctedRow}>
                      <AppText style={[englishText, styles.flex]}>✓ {item.corrected}</AppText>
                      <SpeakButton text={item.corrected} size={30} />
                    </View>
                  </View>
                )}
              </View>
            ),
          )}

          {sending && (
            <View style={styles.themRow}>
              <AppText style={styles.smallAvatar}>{member.emoji}</AppText>
              <View style={[styles.bubble, styles.them]}>
                <AppText color={colors.textMuted}>{member.name} {member.voice === 'f' ? 'כותבת' : 'כותב'}…</AppText>
              </View>
            </View>
          )}

          {error && (
            <View style={styles.errorBox}>
              <AppText color={colors.text}>⚠️ {error}</AppText>
            </View>
          )}

          {finished && (
            <View style={styles.errorBox}>
              <AppText color={colors.text}>🎉 שיחה מעולה! אפשר לסגור ולהתחיל שיחה חדשה.</AppText>
            </View>
          )}
        </ScrollView>

        {/* כתיבה */}
        {!configured ? (
          <View style={styles.notConnected}>
            <AppText variant="caption" color={colors.text}>
              🔌 השיחה עם AI עוד לא מחוברת לשרת. אחרי החיבור אפשר יהיה לכתוב ולדבר כאן.
            </AppText>
          </View>
        ) : (
          <View style={styles.inputRow}>
            {isRecognitionSupported() && (
              <Pressable
                onPress={listen}
                disabled={listening || sending || finished}
                accessibilityRole="button"
                accessibilityLabel="דיבור"
                style={[styles.roundButton, styles.micButton, listening && styles.listening]}
              >
                <AppText style={styles.buttonEmoji}>{listening ? '⏺️' : '🎤'}</AppText>
              </Pressable>
            )}
            <TextInput
              value={text}
              onChangeText={setText}
              placeholder="Write in English…"
              placeholderTextColor={colors.textMuted}
              style={styles.input}
              editable={!finished}
              maxLength={500}
              onSubmitEditing={send}
              returnKeyType="send"
              accessibilityLabel="הודעה באנגלית"
            />
            <Pressable
              onPress={send}
              disabled={!text.trim() || sending || finished}
              accessibilityRole="button"
              accessibilityLabel="שליחה"
              style={[styles.roundButton, (!text.trim() || sending) && styles.disabled]}
            >
              <AppText style={styles.buttonEmoji}>➤</AppText>
            </Pressable>
          </View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerAvatar: {
    width: 44,
    height: 44,
    borderRadius: radius.pill,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerEmoji: { fontSize: 26, lineHeight: 34 },
  messages: { gap: spacing.md, padding: spacing.md, width: '100%', maxWidth: 640, alignSelf: 'center' },
  // הדמות בצד אחד (משמאל בעברית), והלומד/ת בצד השני
  themRow: { flexDirection: 'row', alignItems: 'flex-end', gap: spacing.xs, alignSelf: 'flex-end', maxWidth: '88%' },
  meRow: { alignSelf: 'flex-start', maxWidth: '85%', gap: 4 },
  smallAvatar: { fontSize: 24, lineHeight: 32 },
  bubble: { padding: spacing.md, borderRadius: radius.lg, gap: spacing.xs },
  them: { backgroundColor: colors.surface, borderBottomLeftRadius: 4, flexShrink: 1 },
  me: { backgroundColor: colors.primary, borderBottomRightRadius: 4 },
  tools: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  correction: { gap: 4, padding: spacing.sm, borderRadius: radius.md, backgroundColor: colors.warmSoft },
  correctedRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  errorBox: { padding: spacing.md, borderRadius: radius.md, backgroundColor: colors.accentSoft },
  notConnected: { padding: spacing.md, backgroundColor: colors.yellowSoft },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.sm,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  input: {
    flex: 1,
    fontFamily: fonts.regular,
    fontSize: 16,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    backgroundColor: colors.background,
    color: colors.text,
    textAlign: 'left',
    writingDirection: 'ltr',
  },
  roundButton: {
    width: 44,
    height: 44,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  micButton: { backgroundColor: colors.accent },
  listening: { opacity: 0.6 },
  disabled: { opacity: 0.4 },
  buttonEmoji: { fontSize: 20, lineHeight: 26, color: colors.onPrimary },
});
