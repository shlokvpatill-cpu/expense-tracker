// Builds the web version (the iPhone Home Screen app): npm run web  ->  dist/web
// dist/web is what gets published on GitHub Pages (the gh-pages branch).
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const root = path.join(__dirname, '..');
const out = path.join(root, 'dist', 'web');
const pkg = require(path.join(root, 'package.json'));

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, 'vendor'), { recursive: true });
const copy = (from, to = from) => fs.copyFileSync(path.join(root, from), path.join(out, to));

// The page asks for its files with a stamp made from their contents (app.js?v=1a2b3c4d), and every file carries the
// same stamp: phones keep files for a while, and this way they never mix the files of two versions (see sw.js).
const own = ['styles.css', 'sync.js', 'excel.js', 'visuals.js', 'app.js'];
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const stamp = ['index.html', ...own].reduce((h, f) => h.update(read(f)), crypto.createHash('sha1')).digest('hex').slice(0, 8);
let page = read('index.html');
for (const f of own) {
  if (!page.includes(`"${f}"`)) throw new Error('index.html does not load ' + f);
  page = page.replace(`"${f}"`, `"${f}?v=${stamp}"`);
  fs.writeFileSync(path.join(out, f), `/* ${pkg.version} - ${stamp} */\n` + read(f));
}
fs.writeFileSync(path.join(out, 'index.html'), page);
copy('vendor/exceljs.min.js');
copy('vendor/exceljs-LICENSE.txt');
for (const f of ['apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'maskable-512.png', 'favicon.svg']) copy('branding/final/' + f, f);

fs.writeFileSync(path.join(out, 'manifest.webmanifest'), JSON.stringify({
  name: 'N.D. Patil Canteen',
  short_name: 'Canteen',
  description: 'Accounts and expenses for N.D. Patil Canteen',
  start_url: './',
  scope: './',
  display: 'standalone',
  orientation: 'portrait',
  theme_color: '#b8c4de',
  background_color: '#b8c4de',
  icons: [
    { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
    { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
    { src: 'maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
  ]
}, null, 2));

// the offline copy is named after the version and the files' contents, so every change is picked up
const files = [];
(function walk(dir) {
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) walk(p); else files.push(path.relative(out, p).replace(/\\/g, '/'));
  }
})(out);
const hash = crypto.createHash('sha1');
for (const f of files.sort()) hash.update(f).update(fs.readFileSync(path.join(out, f)));
const cache = `canteen-${pkg.version}-${hash.digest('hex').slice(0, 8)}`;
const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8')
  .replace("'__CACHE__'", JSON.stringify(cache))
  .replace("'__STAMP__'", JSON.stringify(stamp))
  .replace("'__FILES__'", JSON.stringify(['./', ...files.filter(f => f !== 'vendor/exceljs-LICENSE.txt').map(f => own.includes(f) ? `${f}?v=${stamp}` : f)]));
fs.writeFileSync(path.join(out, 'sw.js'), sw);
fs.writeFileSync(path.join(out, '.nojekyll'), '');
console.log(`web app ready: ${path.relative(root, out)} (${files.length + 1} files, offline copy ${cache})`);
