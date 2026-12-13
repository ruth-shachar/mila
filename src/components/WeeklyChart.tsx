import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import AppText from './AppText';
import { colors, fonts, spacing } from '../theme/theme';

const DAY_LETTERS = ['א׳', 'ב׳', 'ג׳', 'ד׳', 'ה׳', 'ו׳', 'ש׳'];
const DAY_NAMES = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'];
const MAX_BAR_HEIGHT = 100;

type Props = {
  minutes: number[]; // 7 מספרים, מיום ראשון עד שבת
};

// גרף עמודות של דקות למידה בשבוע.
// לוחצים על עמודה כדי לראות כמה דקות היו באותו יום. בהתחלה מסומן היום.
export default function WeeklyChart({ minutes }: Props) {
  const today = new Date().getDay(); // 0 = ראשון ... 6 = שבת
  const [selected, setSelected] = useState(today);

  // העמודה הגבוהה ביותר תגיע לגובה המלא, והשאר יחסית אליה
  const max = Math.max(...minutes, 1);

  return (
    <View style={styles.wrap}>
      {/* השורה העליונה מציגה את היום שנבחר */}
      <AppText variant="caption">
        יום {DAY_NAMES[selected]} · {minutes[selected]} דקות
      </AppText>

      <View style={styles.chart}>
        {minutes.map((value, i) => {
          const isSelected = i === selected;
          const height = value === 0 ? 0 : Math.max((value / max) * MAX_BAR_HEIGHT, 4);
          return (
            <Pressable
              key={i}
              onPress={() => setSelected(i)}
              style={styles.column}
              accessibilityRole="button"
              accessibilityLabel={`יום ${DAY_NAMES[i]}: ${value} דקות`}
              accessibilityState={{ selected: isSelected }}
            >
              {/* המספר מופיע רק מעל העמודה שנבחרה */}
              <AppText variant="caption" style={[styles.value, !isSelected && styles.hidden]}>
                {value}
              </AppText>
              <View style={styles.barArea}>
                {value === 0 ? (
                  <View style={styles.zero} />
                ) : (
                  <View style={[styles.bar, { height }, !isSelected && styles.barDim]} />
                )}
              </View>
              <AppText
                variant="caption"
                color={isSelected ? colors.text : colors.textMuted}
                style={[styles.day, isSelected && styles.dayBold]}
              >
                {DAY_LETTERS[i]}
              </AppText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.sm },
  chart: { flexDirection: 'row', alignItems: 'flex-end', gap: 2 },
  column: { flex: 1, alignItems: 'center', gap: 4 },
  barArea: {
    height: MAX_BAR_HEIGHT,
    justifyContent: 'flex-end',
    alignItems: 'center',
    alignSelf: 'stretch',
    borderBottomWidth: 1,
    borderBottomColor: colors.border, // קו הבסיס
  },
  // עמודה: רוחב עד 24, פינות מעוגלות רק למעלה
  bar: {
    width: 24,
    maxWidth: '70%',
    backgroundColor: colors.chart,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
  },
  barDim: { opacity: 0.55 },
  zero: { height: 2, width: 12, backgroundColor: colors.border },
  value: { color: colors.text, fontFamily: fonts.medium, textAlign: 'center' },
  hidden: { opacity: 0 },
  day: { textAlign: 'center' },
  dayBold: { fontFamily: fonts.bold },
});
