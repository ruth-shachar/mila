// בונה את גרסת האתר ומעלה אותה לענף gh-pages ב-GitHub.
// הרצה: npm run deploy   (אחרי זה האתר זמין ב- https://ruth-shachar.github.io/mila/)
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const env = { ...process.env, MILA_PAGES: '1' };
const run = (cmd) => execSync(cmd, { stdio: 'inherit', env });

run('npx expo export -p web --clear');

// הגופנים נשמרים בתיקייה בשם node_modules, וכלי ההעלאה מדלג על תיקיות בשם הזה.
// לכן משנים את השם ל-vendor ומעדכנים את הקישורים בקוד.
const dist = path.join(__dirname, '..', 'dist');
const from = path.join(dist, 'assets', 'node_modules');
if (fs.existsSync(from)) {
  // העתקה ולא שינוי שם: ב-Windows שינוי שם של תיקייה נחסם לפעמים
  fs.cpSync(from, path.join(dist, 'assets', 'vendor'), { recursive: true });
  fs.rmSync(from, { recursive: true, force: true });
  const jsDir = path.join(dist, '_expo', 'static', 'js', 'web');
  const indexPath = path.join(dist, 'index.html');
  let html = fs.readFileSync(indexPath, 'utf8');
  const stamp = Date.now().toString(36);
  for (const file of fs.readdirSync(jsDir).filter((f) => f.endsWith('.js'))) {
    const full = path.join(jsDir, file);
    const code = fs.readFileSync(full, 'utf8').split('/assets/node_modules/').join('/assets/vendor/');
    // שם חדש לקובץ, כדי שדפדפנים לא יציגו גרסה ישנה מהזיכרון
    const renamed = file.replace(/\.js$/, `-${stamp}.js`);
    fs.writeFileSync(path.join(jsDir, renamed), code);
    fs.rmSync(full);
    html = html.split(file).join(renamed);
  }
  fs.writeFileSync(indexPath, html);
}

// --nojekyll: בלי זה GitHub מתעלם מתיקיות שמתחילות ב-_ (כמו _expo) והאתר נשבר
// --dotfiles: כדי שקבצים ישנים שמתחילים בנקודה יימחקו מהענף
run('npx gh-pages -d dist --nojekyll --dotfiles -m "Deploy web version"');
