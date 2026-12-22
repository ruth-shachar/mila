// בונה את גרסת האתר ומעלה אותה לענף gh-pages ב-GitHub.
// הרצה: npm run deploy   (אחרי זה האתר זמין ב- https://ruth-shachar.github.io/mila/)
const { execSync } = require('child_process');

const env = { ...process.env, MILA_PAGES: '1' };
const run = (cmd) => execSync(cmd, { stdio: 'inherit', env });

run('npx expo export -p web --clear');
// --nojekyll: בלי זה GitHub מתעלם מתיקיות שמתחילות ב-_ (כמו _expo) והאתר נשבר
run('npx gh-pages -d dist --nojekyll -m "Deploy web version"');
