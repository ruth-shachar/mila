// מאפשר לייבא תמונות PNG בקוד (למשל את האייקון של Mila)
declare module '*.png' {
  import type { ImageSourcePropType } from 'react-native';
  const source: ImageSourcePropType;
  export default source;
}
