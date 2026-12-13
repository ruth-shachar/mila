import { I18nManager, Platform } from 'react-native';
import { reloadAppAsync } from 'expo';

// מגדיר את האפליקציה לכיוון ימין-לשמאל (עברית).
// קוראים לפונקציה פעם אחת, בתחילת האפליקציה.
export function setupRTL() {
  if (Platform.OS === 'web') {
    // בדפדפן: מסמנים לדף שהוא בעברית ומימין לשמאל
    document.documentElement.dir = 'rtl';
    document.documentElement.lang = 'he';
    return;
  }

  // בטלפון: הכיוון נקבע רק כשהאפליקציה עולה,
  // לכן בפעם הראשונה מגדירים אותו וטוענים מחדש פעם אחת.
  if (!I18nManager.isRTL) {
    I18nManager.allowRTL(true);
    I18nManager.forceRTL(true);
    reloadAppAsync();
  }
}
