// מוסיף את הכתובת /mila רק כשבונים את האתר ל-GitHub Pages (npm run deploy).
// בפיתוח רגיל (npx expo start) הכול נשאר כמו קודם.
module.exports = ({ config }) =>
  process.env.MILA_PAGES ? { ...config, experiments: { ...config.experiments, baseUrl: '/mila' } } : config;
