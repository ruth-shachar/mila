// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  {
    // supabase = קוד שרת (Deno), נבדק בנפרד
    ignores: ['dist/*', 'supabase/*'],
  },
  {
    // scripts רצים ב-Node, ושם __dirname מוגדר
    files: ['scripts/**/*.js'],
    languageOptions: {
      globals: {
        __dirname: 'readonly',
      },
    },
  },
]);