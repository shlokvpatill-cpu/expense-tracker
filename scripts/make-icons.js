// Draws every icon of the app from one place: Windows, iPhone, Android, web and the launch screens.
// Run with: npx electron scripts/make-icons.js
// The logo is the restaurant's own fish (branding/restaurant): cream on kokum red, never recoloured or flipped.
const { app, BrowserWindow, nativeImage } = require('electron');
const fs = require('fs'), path = require('path'), zlib = require('zlib');

const root = path.join(__dirname, '..');
const res = path.join(root, 'android', 'app', 'src', 'main', 'res');
const iosAssets = path.join(root, 'ios', 'App', 'App', 'Assets.xcassets');
const web = path.join(root, 'branding', 'final');
const KOKUM = '#8E1B3A', CREAM = '#FFF4E3';

/* ---------- the fish: 246 wide, 178 tall, the plate's centre at 89,89 ---------- */
const LEN = 245.99, TALL = 178;
const f = v => +v.toFixed(3);
const ring = (cx, cy, r) => `M${f(cx - r)} ${f(cy)}A${f(r)} ${f(r)} 0 0 1 ${f(cx + r)} ${f(cy)}A${f(r)} ${f(r)} 0 0 1 ${f(cx - r)} ${f(cy)}Z`;
const BODY = 'M154.18 28.40L190.98 67.99L245.99 12.98A144.01 144.01 0 0 0 245.99 165.02L190.98 110.01L154.18 149.60A89 89 0 1 1 154.18 28.40Z';
// symbol-white.svg: the official drawing, for 64 px and up
const FULL = BODY + ring(89, 89, 76.02) + ring(89, 89, 55.01) + ring(59.965, 76.02, 8.025)
  + 'M90.77 45.76A89 89 0 0 1 90.77 132.24H82.75A89 89 0 0 0 82.75 45.76Z'
  + 'M108.44 59.96L121.43 67.99L108.44 76.02ZM108.44 80.97L121.43 89.00L108.44 97.03ZM108.44 101.98L121.43 110.01L108.44 118.04ZM124.41 70.47L137.39 78.49L124.41 86.52ZM124.41 91.48L137.39 99.51L124.41 107.53Z';
// symbol-small.svg: thicker rim, no scales
const SMALL = BODY + ring(89, 89, 67.99) + ring(89, 89, 47) + ring(64.19, 76.02, 11) + 'M92.06 52.05A89 89 0 0 1 92.06 125.95H80.06A89 89 0 0 0 80.06 52.05Z';
/* the smallest icons have a drawing each, with the edges of the plate on whole pixels: R plate, x/y its corner,
   rim, gap, the eye (radius, centre) and the gill, all in pixels */
const PIXELS = {
  16: { R: 5, x: 1, y: 3, rim: 1, gap: 1, eye: [.62, 4.5, 7.5] },
  20: { R: 6, x: 2, y: 4, rim: 1, gap: 1, eye: [.7, 6.5, 9.5] },
  24: { R: 7.5, x: 2, y: 4, rim: 1.6, gap: 1.4, eye: [1.1, 7.4, 10.4] },
  32: { R: 10, x: 2, y: 6, rim: 2, gap: 2, eye: [1.25, 9, 14.5], gill: 1.1 }
};
function fitted(px) {
  const { R, x, y, rim, gap, eye: [er, ex, ey], gill } = PIXELS[px], k = R / 89, disc = (R - rim - gap) / k;
  let d = BODY + ring(89, 89, (R - rim) / k) + ring(89, 89, disc) + ring((ex - x) / k, (ey - y) / k, er / k);
  if (gill) {
    const h = disc * .786, sag = 89 - Math.sqrt(89 * 89 - h * h), c = 89 + disc * .236 - sag, t = gill / k;
    d += `M${f(c)} ${f(89 - h)}A89 89 0 0 1 ${f(c)} ${f(89 + h)}H${f(c - t)}A89 89 0 0 0 ${f(c - t)} ${f(89 - h)}Z`;
  }
  return { d, k, x, y };
}
/* the fish in the middle of a w × h picture, `share` of the picture's shorter side wide */
const middle = (d, w, h, share) => { const k = Math.min(w, h) * share / LEN; return { d, k, x: (w - LEN * k) / 2, y: (h - TALL * k) / 2 }; };
/* one icon: shape = tile (rounded square), round, square (the phone cuts its own shape) or none (no background) */
function picture(shape, w, h = w, share = .74) {
  const fish = shape === 'tile' && PIXELS[w] ? fitted(w) : shape === 'tile' && w < 64 ? middle(SMALL, w, h, .8) : middle(Math.min(w, h) * share < 46 ? SMALL : FULL, w, h, share);
  return { shape, w, h, ...fish };
}
const svg = ({ shape, w, h, d, k, x, y }) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">`
  + (shape === 'tile' ? `<rect width="${w}" height="${h}" rx="${f(w * .226)}" fill="${KOKUM}"/>` : '')
  + `<path fill="${CREAM}" fill-rule="evenodd" transform="translate(${f(x)} ${f(y)}) scale(${+k.toFixed(5)})" d="${d}"/></svg>\n`;

const page = `<html><body><canvas id="c"></canvas><script>
function draw(p) {
  const c = document.getElementById('c'); c.width = p.w; c.height = p.h;
  const g = c.getContext('2d'); g.clearRect(0, 0, p.w, p.h);
  g.fillStyle = '${KOKUM}';
  if (p.shape === 'square') g.fillRect(0, 0, p.w, p.h);
  if (p.shape === 'tile') { g.beginPath(); g.roundRect(0, 0, p.w, p.h, p.w * .226); g.fill(); }
  if (p.shape === 'round') { g.beginPath(); g.arc(p.w / 2, p.h / 2, p.w / 2, 0, Math.PI * 2); g.fill(); }
  g.translate(p.x, p.y); g.scale(p.k, p.k);
  g.fillStyle = '${CREAM}'; g.fill(new Path2D(p.d), 'evenodd');
  return c.toDataURL('image/png');
}</script></body></html>`;

/* ---------- files ---------- */
// Apple refuses app icons with a transparency layer, and a canvas always has one: re-save as a plain RGB PNG
function rgbPng(img) {
  const { width: w, height: h } = img.getSize();
  const bgra = img.toBitmap();
  const raw = Buffer.alloc((w * 3 + 1) * h);
  for (let y = 0; y < h; y++) {
    raw[y * (w * 3 + 1)] = 0;
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4, o = y * (w * 3 + 1) + 1 + x * 3;
      raw[o] = bgra[i + 2]; raw[o + 1] = bgra[i + 1]; raw[o + 2] = bgra[i];
    }
  }
  const crcTable = [...Array(256)].map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
  const crc = b => { let c = 0xffffffff; for (const x of b) c = crcTable[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
  const chunk = (type, data) => {
    const t = Buffer.concat([Buffer.from(type), data]);
    const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
    const c = Buffer.alloc(4); c.writeUInt32BE(crc(t));
    return Buffer.concat([len, t, c]);
  };
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 2; // 8-bit RGB
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}
// a Windows icon file: a short list of sizes, then the pictures themselves
function ico(list) {
  const head = Buffer.alloc(6 + 16 * list.length);
  head.writeUInt16LE(1, 2); head.writeUInt16LE(list.length, 4);
  let at = head.length;
  list.forEach(([px, png], i) => {
    const o = 6 + 16 * i;
    head[o] = head[o + 1] = px < 256 ? px : 0; head.writeUInt16LE(1, o + 4); head.writeUInt16LE(32, o + 6);
    head.writeUInt32LE(png.length, o + 8); head.writeUInt32LE(at, o + 12); at += png.length;
  });
  return Buffer.concat([head, ...list.map(l => l[1])]);
}

app.whenReady().then(async () => {
  const win = new BrowserWindow({ show: false });
  await win.loadURL('data:text/html;charset=utf-8,' + encodeURIComponent(page));
  const png = async p => Buffer.from((await win.webContents.executeJavaScript(`draw(${JSON.stringify(p)})`)).split(',')[1], 'base64');
  let n = 0;
  const save = (file, data) => { fs.writeFileSync(file, data); n++; };

  // Windows: a picture for every size the taskbar, title bar and desktop use, at every display scale
  const sizes = [];
  for (const px of [16, 20, 24, 30, 32, 36, 40, 48, 60, 64, 72, 80, 96, 128, 256]) sizes.push([px, await png(picture('tile', px))]);
  save(path.join(root, 'icon.ico'), ico(sizes));

  // the web app (iPhone Home Screen, browser tab) and drawings to reuse
  fs.mkdirSync(web, { recursive: true });
  save(path.join(web, 'app-icon.svg'), svg(picture('tile', 256)));
  save(path.join(web, 'app-icon-small.svg'), svg({ ...middle(SMALL, 256, 256, .8), shape: 'tile', w: 256, h: 256 }));
  save(path.join(web, 'favicon.svg'), svg(picture('tile', 16)));
  save(path.join(web, 'icon-192.png'), await png(picture('tile', 192)));
  save(path.join(web, 'icon-512.png'), await png(picture('tile', 512)));
  save(path.join(web, 'maskable-512.png'), await png(picture('square', 512, 512, .62)));
  save(path.join(web, 'apple-touch-icon.png'), rgbPng(nativeImage.createFromBuffer(await png(picture('square', 180)))));

  // Android: redraw each picture that is there, at the size it has
  for (const dir of fs.readdirSync(res)) {
    for (const [file, shape, share] of [['ic_launcher.png', 'tile', .74], ['ic_launcher_round.png', 'round', .7], ['ic_launcher_foreground.png', 'none', .5], ['splash.png', 'square', .4]]) {
      const p = path.join(res, dir, file);
      if (!fs.existsSync(p)) continue;
      const { width, height } = nativeImage.createFromPath(p).getSize();
      save(p, await png(picture(shape, width, height, share)));   // adaptive icons keep only the middle of the foreground visible
    }
  }
  save(path.join(res, 'values', 'ic_launcher_background.xml'),
    `<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">${KOKUM}</color>\n</resources>\n`);

  // iPhone: one app icon and the launch screen picture (if the iOS project has been added)
  if (fs.existsSync(iosAssets)) {
    // sizes are fixed by Apple (reading them from the file is unreliable: Electron halves "@2x" files)
    for (const [file, px, share] of [['AppIcon.appiconset/AppIcon-512@2x.png', 1024, .74], ['Splash.imageset/splash-2732x2732.png', 2732, .2],
      ['Splash.imageset/splash-2732x2732-1.png', 2732, .2], ['Splash.imageset/splash-2732x2732-2.png', 2732, .2]]) {
      const p = path.join(iosAssets, file);
      if (fs.existsSync(p)) save(p, rgbPng(nativeImage.createFromBuffer(await png(picture('square', px, px, share)))));
    }
  }
  console.log('drew', n, 'files');
  app.quit();
}).catch(e => { console.error(e); app.exit(1); });
