/* 2.1.0 - d6707229 */
/* Icons, charts and motion for the whole app (see DESIGN.md).
   Loaded before app.js; it uses app.js helpers (money, esc, niceStep…) only once a page is drawn. */

/* ================================================================
   ICONS – one set: 24px grid, 1.6 line, round ends
   ================================================================ */

const ICONS = {
  // pages
  dashboard: '<rect x="4" y="4" width="6.500" height="8.500" rx="1.700"/><rect x="13.500" y="4" width="6.500" height="5" rx="1.700"/><rect x="13.500" y="11.500" width="6.500" height="8.500" rx="1.700"/><rect x="4" y="15" width="6.500" height="5" rx="1.700"/>',
  daily: '<rect x="4" y="5" width="16" height="15" rx="2.500"/><path d="M8 3v4M16 3v4M4 10h16M9 15l2.200 2.200 4.300-4.200"/>',
  expenses: '<path d="M5.500 3.500h13v17l-2.200-1.500-2.100 1.500-2.200-1.500-2.200 1.500-2.100-1.500-2.200 1.500zM9 8.500h6M9 12.500h4"/>',
  vendors: '<path d="M5.300 17H4a1 1 0 0 1-1-1V7.500a1 1 0 0 1 1-1h8.800V17H9.400M12.800 10h4l4.200 3.700V17h-2M14.900 17h-2.100"/><circle cx="7.300" cy="17.200" r="2"/><circle cx="17" cy="17.200" r="2"/>',
  helpers: '<circle cx="9.500" cy="8" r="3.500"/><path d="M3 20c.3-3.600 3-5.700 6.500-5.700s6.200 2.100 6.500 5.700M15.800 4.900a3.500 3.500 0 0 1 0 6.300M18 14.900c1.800.8 2.900 2.600 3.100 5.100"/>',
  owners: '<rect x="3.500" y="7.500" width="17" height="12" rx="2.200"/><path d="M9 7.500V6a1.500 1.500 0 0 1 1.500-1.500h3A1.500 1.500 0 0 1 15 6v1.500M3.500 12.500c5.500 2.200 11.500 2.200 17 0M12 13v2"/>',
  fund: '<path d="M12 3.500l7 2.600v5.300c0 4.300-2.900 7.500-7 9.100-4.100-1.600-7-4.800-7-9.100V6.100zM9 11.800l2.200 2.200 3.900-4"/>',
  credit: '<rect x="5.500" y="3.500" width="13.500" height="17" rx="1.800"/><path d="M3.500 8H7M3.500 12H7M3.500 16H7M11 8.500h4.500M11 12h4.500"/>',
  items: '<path d="M4 5.500A1.500 1.500 0 0 1 5.500 4h5.700a1.500 1.500 0 0 1 1.100.4l7.300 7.400a1.500 1.500 0 0 1 0 2.100l-5.700 5.700a1.500 1.500 0 0 1-2.100 0L4.400 12.300a1.500 1.500 0 0 1-.4-1.100z"/><circle cx="8.300" cy="8.300" r="1.200"/>',
  bills: '<path d="M3.500 7A1.500 1.500 0 0 1 5 5.500h4.300l2 2.300H19a1.500 1.500 0 0 1 1.500 1.500V17a1.500 1.500 0 0 1-1.500 1.500H5A1.500 1.500 0 0 1 3.500 17z"/>',
  reports: '<path d="M4 4.500V18a1.500 1.500 0 0 0 1.500 1.500H20M7.500 14.500l3.600-4.300 3 2.600 5.400-6.300M16 6.500h3.500V10"/>',
  settings: '<path d="M4 7h8.500M17.500 7H20M4 17h2.500M11.500 17H20"/><circle cx="15" cy="7" r="2.500"/><circle cx="9" cy="17" r="2.500"/>',
  // actions
  more: '<circle cx="5.500" cy="12" r="1.200"/><circle cx="12" cy="12" r="1.200"/><circle cx="18.500" cy="12" r="1.200"/>',
  help: '<circle cx="12" cy="12" r="8.500"/><path d="M9.700 9.500a2.400 2.400 0 1 1 3.400 2.200c-.8.4-1.100.8-1.100 1.700M12 16.300v.1"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  x: '<path d="M6.500 6.500l11 11M17.500 6.500l-11 11"/>',
  check: '<path d="M5 12.500l4.500 4.500L19 7.500"/>',
  left: '<path d="M14.500 5.500L8 12l6.500 6.500"/>',
  right: '<path d="M9.500 5.500L16 12l-6.500 6.500"/>',
  up: '<path d="M6 14.500l6-6 6 6"/>',
  down: '<path d="M6 9.500l6 6 6-6"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  menu: '<path d="M4.500 7.500h15M4.500 12h15M4.500 16.500h15"/>',
  clip: '<path d="M19.500 11.500l-7.800 7.800a4.600 4.600 0 0 1-6.500-6.500l8.200-8.200a3.100 3.100 0 0 1 4.400 4.400l-8.200 8.200a1.600 1.600 0 0 1-2.200-2.200l7.500-7.500"/>',
  camera: '<path d="M4 8.500A1.500 1.500 0 0 1 5.500 7h2.300l1.400-2.200h5.600L16.200 7h2.300A1.500 1.500 0 0 1 20 8.500v9a1.500 1.500 0 0 1-1.500 1.500h-13A1.500 1.500 0 0 1 4 17.500z"/><circle cx="12" cy="13" r="3.400"/>',
  image: '<rect x="3.500" y="4.500" width="17" height="15" rx="2.200"/><circle cx="8.700" cy="9.700" r="1.600"/><path d="M4 17l4.700-4.500 3.300 3 3.500-3.800 5 5"/>',
  file: '<path d="M6.500 3.500H14L18.500 8v11a1.500 1.500 0 0 1-1.500 1.500H6.500A1.500 1.500 0 0 1 5 19V5a1.500 1.500 0 0 1 1.500-1.500zM14 3.500V8h4.500M8.500 12.500H15M8.500 16H13"/>',
  copy: '<rect x="8.500" y="8.500" width="11.500" height="11.500" rx="2"/><path d="M5.500 15.500H5A1.500 1.500 0 0 1 3.500 14V5A1.500 1.500 0 0 1 5 3.500h9A1.500 1.500 0 0 1 15.500 5v.5"/>',
  print: '<path d="M7 8.500v-5h10v5M7 16.500H5A1.500 1.500 0 0 1 3.500 15v-5A1.500 1.500 0 0 1 5 8.500h14a1.500 1.500 0 0 1 1.500 1.500v5a1.500 1.500 0 0 1-1.500 1.500h-2M7 13.500h10v7H7z"/>',
  move: '<path d="M4 8.500h14.500M15 5l3.500 3.500L15 12M20 15.500H5.500M9 12l-3.500 3.500L9 19"/>',
  again: '<path d="M4 12a8 8 0 1 0 2.500-5.800M4 4.500v4.200h4.200M12 8v4.300l3 1.800"/>',
  sun: '<circle cx="12" cy="12" r="3.800"/><path d="M12 3.500v1.800M12 18.700v1.800M3.500 12h1.800M18.700 12h1.800M6 6l1.300 1.300M16.700 16.700L18 18M18 6l-1.300 1.300M7.300 16.700L6 18"/>',
  moon: '<path d="M19.500 14.200A8 8 0 0 1 9.800 4.500a8 8 0 1 0 9.700 9.700z"/>',
  monitor: '<rect x="3.500" y="4.500" width="17" height="11.500" rx="1.800"/><path d="M12 16v3.500M8.500 19.500h7"/>',
  phone: '<rect x="7" y="3.500" width="10" height="17" rx="2.200"/><path d="M11 17.500h2"/>',
  cloud: '<path d="M7.200 18.500a4.400 4.400 0 0 1-.4-8.800 5.800 5.800 0 0 1 11.200 1.300 3.800 3.800 0 0 1-.7 7.500z"/>',
  // kinds of money
  cash: '<rect x="3" y="6.500" width="18" height="11" rx="2.200"/><circle cx="12" cy="12" r="2.600"/><path d="M6.300 9.700v.01M17.700 14.300v.01"/>',
  percent: '<path d="M17.500 6.500l-11 11"/><circle cx="7.800" cy="7.800" r="2.300"/><circle cx="16.200" cy="16.200" r="2.300"/>',
  wrench: '<path d="M14.200 6.300a4.300 4.300 0 0 1 5.300-1l-2.900 2.900.3 1.900 1.900.3 2.900-2.900a4.300 4.300 0 0 1-5.800 5.300l-7.300 7.300a2 2 0 0 1-2.900-2.900l7.300-7.300a4.300 4.300 0 0 1 1.200-3.600z" transform="translate(-1.300 -.2)"/>',
  clock: '<circle cx="12" cy="12" r="8.300"/><path d="M12 7.300V12l3.200 2"/>',
  in: '<path d="M12 4v10.500M7.500 10.500L12 15l4.500-4.500M5 19.500h14"/>',
  out: '<path d="M12 15V4.500M7.500 8.500L12 4l4.500 4.500M5 19.500h14"/>',
  info: '<circle cx="12" cy="12" r="8.300"/><path d="M12 11.200v4.600M12 8.200v.01"/>',
  bell: '<path d="M6.500 10a5.500 5.500 0 0 1 11 0c0 4.500 1.800 6 1.800 6H4.700s1.800-1.500 1.800-6zM10 19a2.200 2.200 0 0 0 4 0"/>',
  trash: '<path d="M4.500 7h15M9.500 7V5.200a1.200 1.200 0 0 1 1.200-1.200h2.600a1.200 1.200 0 0 1 1.200 1.200V7M6.500 7l.7 11.200a1.500 1.500 0 0 0 1.500 1.300h6.600a1.500 1.500 0 0 0 1.500-1.300L17.500 7M10.200 11v4.500M13.800 11v4.500"/>',
  sheet: '<rect x="4" y="4.500" width="16" height="15" rx="2.200"/><path d="M4 9.500h16M4 14.500h16M10 9.500v10"/>'
};
const icon = (name, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ''}</svg>`;

/* ================================================================
   COLOURS – each page and each kind of money has one (see .h-… in styles.css)
   ================================================================ */

const HUE = { dashboard: 'indigo', daily: 'blue', expenses: 'coral', vendors: 'orange', helpers: 'sky', owners: 'violet', fund: 'amber', credit: 'pink', items: 'teal', bills: 'slate', reports: 'green', settings: 'slate' };
// the side menu: each page's icon has the page's own name
document.querySelectorAll('#nav a').forEach(a => { const p = a.getAttribute('href').slice(1); a.insertAdjacentHTML('afterbegin', icon(p, 'h-' + HUE[p])); });
document.getElementById('menuBtn').innerHTML = icon('more') + '<span>More</span>';
document.querySelectorAll('#tabbar a').forEach(a => { a.innerHTML = icon(a.hash.slice(1)) + `<span>${a.textContent}</span>`; });

/* a picture on a soft tint of its colour */
const mark = (pic, hue) => `<span class="mark h-${hue}" aria-hidden="true">${icon(pic)}</span>`;
/* the small picture next to a figure: found by what the figure is called */
const MARKS = [
  [/left to be paid/i, 'clock', 'coral'], [/^total taken|^taken in|received/i, 'out', 'orange'],
  [/margin/i, 'percent', 'indigo'], [/^put in ·/i, 'in', 'green'], [/^taken out/i, 'out', 'orange'], [/fund/i, 'fund', 'amber'],
  [/profit|left (in|after)|month end/i, 'reports', 'green'], [/owner/i, 'owners', 'violet'], [/collected$|paid/i, 'check', 'green'],
  [/pending|left to pay|to collect/i, 'clock', 'coral'], [/customers/i, 'helpers', 'pink'], [/credit/i, 'credit', 'pink'], [/repair/i, 'wrench', 'slate'],
  [/licen[cs]e/i, 'file', 'amber'], [/vendor|bills/i, 'vendors', 'orange'], [/expense|cost/i, 'expenses', 'coral'], [/business|sales/i, 'cash', 'blue']
];
function markFor(label) {
  const m = MARKS.find(([words]) => words.test(label));
  return m ? mark(m[1], m[2]) : '';
}

/* a person's or a vendor's initials, in a colour that stays theirs (by their place in the list) */
const FACES = ['violet', 'sky', 'orange', 'teal', 'pink', 'blue', 'amber', 'green', 'indigo'];
function face(list, id, small = '') {
  const i = list.findIndex(x => x.id === id);
  if (i < 0) return '';
  const w = list[i].name.trim().split(/\s+/);
  return `<span class="face ${small} h-${FACES[i % FACES.length]}" aria-hidden="true">${esc(((w[0] || '')[0] || '') + (w.length > 1 ? w[w.length - 1][0] : '')).toUpperCase()}</span>`;
}

const who = (pic, text) => `<div class="who">${pic}<span>${text}</span></div>`;

/* the dot in front of an expense category, in the colour it has in the pie (parts), or in the pies in general */
function catDots(parts) {
  const rank = parts ? null : spendRank();
  return name => {
    const p = parts && parts.find(x => x.name === name), i = rank ? rank.indexOf(name) : -1;
    return `<i class="d" style="--k:${p ? p.color : i >= 0 && i < 5 ? `var(--c${i + 1})` : 'var(--c0)'}"></i>`;
  };
}
/* a share (0…1) with a small bar; the bar of the biggest one is full */
const meter = (part, most) => `<span class="meter" style="--p:${most ? Math.round(part / most * 100) : 0}%">${Math.round(part * 100)}%</span>`;
/* the colours of file tiles on the Bills page, by category */
const THUMBS = ['blue', 'amber', 'teal', 'pink', 'violet', 'orange', 'sky', 'green'];

/* where the money went, as one bar: costs, owners, emergency fund and what is left */
function flowBar(f, key) {
  const costs = f.expenses + f.bonus + f.salary, whole = Math.max(f.business, costs + f.withdrawn + f.toFund);
  const parts = [['costs', 'Costs', costs], ['owners', 'Owners', f.withdrawn], ['fund', 'Emergency fund', f.toFund], ['left', 'Left', Math.max(0, f.left)]].filter(p => p[2] > 0);
  const say = whole ? parts.map(([, l, v]) => `${l} ${money(v)}`).join(', ') : 'Nothing entered yet';
  return `<div class="flow" data-flow="${key}" role="img" aria-label="${say}">${whole ? parts.map(([k, , v]) => `<i class="k-${k}" data-part="${k}" style="flex-grow:${(v / whole).toFixed(4)}"></i>`).join('') : ''}</div>`;
}

/* ================================================================
   MOTION – things move only when their value or place has changed.
   Nothing plays again just because the page was redrawn after a save.
   ================================================================ */

const Motion = (() => {
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  const on = () => !calm.matches && document.visibilityState === 'visible';
  const EASE = 'cubic-bezier(.2, .8, .2, 1)';
  const out = p => 1 - Math.pow(1 - p, 3.4); // quick start, soft landing
  const GLIDE = 500; // figures, line and pie change together, in the same time

  /* runs step(0…1) for ms; always ends on step(1), even if the window is hidden half way */
  function tween(ms, step, done) {
    let raf = 0, over = false, t0 = null;
    const end = () => { if (over) return; over = true; cancelAnimationFrame(raf); step(1); if (done) done(); };
    if (!on()) { end(); return end; }
    const tick = now => {
      if (over) return;
      if (t0 == null) t0 = now;
      const p = (now - t0) / ms;
      if (p >= 1) { end(); return; }
      step(out(p));
      raf = requestAnimationFrame(tick);
    };
    step(0);
    raf = requestAnimationFrame(tick);
    setTimeout(end, ms + 300);
    return end;
  }

  /* ---- numbers: roll from the figure last shown to the new one ---- */
  const shown = new Map();
  const readNum = t => { const n = parseFloat(t.replace(/[^0-9.\-]/g, '')); return isNaN(n) ? null : n; };
  function numbers(root, scope) {
    root.querySelectorAll('[data-roll]').forEach(el => {
      const key = scope + '|' + el.dataset.roll, text = el.textContent.trim(), html = el.innerHTML, to = readNum(text), from = shown.get(key);
      shown.set(key, to);
      if (from == null || to == null || from === to) return;
      if (!on()) return;
      // like a counter: only the digits that changed roll, upwards when the figure grows. The old digit is
      // drawn by the style sheet, so the text itself is the new figure from the first moment
      const old = (Math.abs(from).toLocaleString('en-IN', { maximumFractionDigits: 2 }).match(/\d/g) || []).reverse();
      const spots = [], walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      for (let t; (t = walk.nextNode());) for (let i = 0; i < t.data.length; i++) if (/\d/.test(t.data[i])) spots.push([t, i]);
      let moved = 0;
      spots.reverse().forEach(([t, i], at) => {
        if (old[at] === t.data[i]) return;
        const d = document.createElement('span'), n = document.createElement('i');
        d.className = 'dg ' + (to > from ? 'up' : 'down'); d.dataset.o = old[at] || ''; d.style.setProperty('--wait', Math.min(moved++, 6) * 28 + 'ms');
        n.textContent = t.data[i]; d.append(n);
        t.splitText(i + 1); t.splitText(i).replaceWith(d);
      });
      setTimeout(() => { if (el.isConnected) el.innerHTML = html; }, 720);
    });
  }

  /* ---- the money bar: each part grows or shrinks from where it was ---- */
  const flowed = new Map();
  function flows(root) {
    root.querySelectorAll('.flow').forEach(bar => {
      const now = new Map([...bar.children].map(i => [i.dataset.part, +i.style.flexGrow])), was = flowed.get(bar.dataset.flow);
      flowed.set(bar.dataset.flow, now);
      if (!on() || (was && was.size === now.size && [...now].every(([k, v]) => Math.abs((was.get(k) || 0) - v) < .001))) return;
      for (const i of bar.children) i.animate([{ flexGrow: was ? was.get(i.dataset.part) || 0 : 0 }, { flexGrow: i.style.flexGrow }], { duration: was ? GLIDE : 850, easing: EASE });
    });
  }

  /* ---- before / after a page is redrawn ---- */
  let known = null; // ids of every entry at the last redraw
  const idsNow = () => { const s = new Set(); for (const k of LIST_KEYS) for (const x of S[k] || []) if (x.id) s.add(x.id); return s; };
  // where a row stands inside its own list
  const inList = () => { const tops = new Map(); return el => { const p = el.parentElement; if (!tops.has(p)) tops.set(p, p.getBoundingClientRect().top - p.scrollTop); return el.getBoundingClientRect().top - tops.get(p); }; };
  const onScreen = r => r.bottom > -80 && r.top < innerHeight + 80;
  const tabsIn = () => [...document.querySelectorAll('.main .tabs')];

  function before() {
    if (!on()) return null;
    const place = inList(), rows = new Map();
    document.querySelectorAll('#view [data-k]').forEach(el => rows.set(el.dataset.k, place(el)));
    return {
      rows,
      tabs: tabsIn().map(t => { const b = t.querySelector('.on'); return b && { x: b.offsetLeft, w: b.offsetWidth }; }),
      done: new Set([...document.querySelectorAll('#view .step.done')].map(s => s.dataset.step)),
      lights: new Map([...document.querySelectorAll('#view [data-light]')].map(c => [c.dataset.light, c.className]))
    };
  }

  function after(was, opened) {
    const ids = idsNow(), added = new Set(), removed = known ? [...known].some(id => !ids.has(id)) : false;
    if (known) for (const id of ids) if (!known.has(id)) added.add(id);
    known = ids;
    nav();
    const view = document.getElementById('view');
    if (!on() || !was) { thumbs(null); return; }

    if (opened) {
      // the cards of a page that was just opened settle in one after another (only those on screen, and
      // readable from the first moment, so the screen never goes blank)
      let n = 0;
      for (const el of view.querySelectorAll('.stat, .bar, .steps, .section-head, .card, .quick button')) {
        const r = el.getBoundingClientRect();
        if (r.top > innerHeight || !r.height || el.parentElement.closest('.card')) continue;
        el.animate([{ opacity: .3, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 340, delay: Math.min(n++, 9) * 26, easing: EASE, fill: 'backwards' });
      }
      thumbs(null);
      return;
    }
    thumbs(was.tabs);
    // today's card: the old light fades into the new one when the day turns to profit or loss
    view.querySelectorAll('[data-light]').forEach(c => {
      const old = was.lights.get(c.dataset.light);
      if (!old || old === c.className) return;
      const o = document.createElement('i');
      o.className = 'was lit ' + (old.match(/\b(good|bad|none)\b/) || [''])[0];
      c.prepend(o);
      o.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 900, easing: 'ease-in-out' }).onfinish = () => o.remove();
    });

    // a new entry is tinted for a moment so the eye finds it, and the rows around it make room
    const rows = [...view.querySelectorAll('[data-k]')], keys = rows.map(r => r.dataset.k);
    const sameSet = keys.length === was.rows.size && keys.every(k => was.rows.has(k));
    const place = inList();
    if (added.size || removed || sameSet) for (const el of rows) {
      const k = el.dataset.k;
      if (added.has(k)) { if (added.size <= 12) el.classList.add('fresh'); continue; }
      if (!was.rows.has(k)) continue;
      const dy = was.rows.get(k) - place(el);
      if (Math.abs(dy) > 1 && Math.abs(dy) < 600 && onScreen(el.getBoundingClientRect())) el.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], { duration: 260, easing: EASE });
    }
    // a step of the day that has just been filled in
    view.querySelectorAll('.step.done').forEach(s => { if (!was.done.has(s.dataset.step)) s.classList.add('just'); });
  }

  /* the marker behind the open page slides to the next one */
  function nav() {
    const box = document.getElementById('nav'), a = box.querySelector('a.active');
    let pill = box.querySelector('.nav-pill');
    if (!a) return;
    const first = !pill, moved = box.dataset.at !== a.hash;
    box.dataset.at = a.hash;
    if (moved && !first && on()) a.querySelector('.ic').animate([{ transform: 'scale(.78)' }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.3, 1.7, .5, 1)' });
    if (first) { pill = document.createElement('i'); pill.className = 'nav-pill'; box.prepend(pill); pill.style.transition = 'none'; }
    pill.style.transform = `translateY(${a.offsetTop}px)`;
    pill.style.height = a.offsetHeight + 'px';
    if (first) { void pill.offsetHeight; pill.style.transition = ''; }
  }

  /* the chosen option of a switch (Weekly | Monthly | …) slides too */
  function thumbs(was) {
    tabsIn().forEach((t, i) => {
      const b = t.querySelector('.on');
      if (!b) return;
      const thumb = document.createElement('i');
      thumb.className = 'thumb';
      thumb.style.left = b.offsetLeft + 'px'; thumb.style.width = b.offsetWidth + 'px';
      t.prepend(thumb);
      const w = was && was[i];
      if (w && (w.x !== b.offsetLeft)) thumb.animate([{ left: w.x + 'px', width: w.w + 'px' }, { left: b.offsetLeft + 'px', width: b.offsetWidth + 'px' }], { duration: 260, easing: EASE });
    });
  }

  /* a popup that is closing: it is out of the way at once (typing and shortcuts go to the page),
     and only its picture fades away */
  function leave(bg) {
    if (!bg || !on() || bg.querySelector('iframe')) return; // a PDF would load again while fading
    const m = bg.querySelector('.sheet'), top = m.scrollTop;
    bg.className = 'modal-bg leaving';
    m.classList.remove('modal'); // .modal means "a popup is open" everywhere else
    for (const at of ['role', 'aria-modal', 'aria-labelledby']) m.removeAttribute(at);
    m.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
    m.querySelectorAll('[data-act], [data-submit]').forEach(el => { el.removeAttribute('data-act'); el.removeAttribute('data-submit'); });
    bg.inert = true; bg.setAttribute('aria-hidden', 'true');
    document.body.append(bg);
    m.scrollTop = top;
    setTimeout(() => bg.remove(), 230);
  }
  function dismiss(toast) {
    if (!toast.isConnected) return;
    if (!on()) { toast.remove(); return; }
    toast.classList.replace('toast', 'toast-out');
    toast.removeAttribute('role'); toast.removeAttribute('aria-live');
    toast.inert = true;
    setTimeout(() => toast.remove(), 170);
  }

  /* light ↔ dark: one soft cross-fade instead of a flash */
  function crossfade(change) {
    if (on() && document.startViewTransition) document.startViewTransition(change); else change();
  }

  window.addEventListener('resize', () => { if (typeof S !== 'undefined' && S) { nav(); document.querySelectorAll('.main .tabs').forEach(t => { const i = t.querySelector('.thumb'), b = t.querySelector('.on'); if (i && b) { i.style.left = b.offsetLeft + 'px'; i.style.width = b.offsetWidth + 'px'; } }); } });
  return { on, tween, before, after, numbers, flows, leave, dismiss, crossfade, GLIDE };
})();

/* ================================================================
   CHARTS – a line graph and a pie, drawn as SVG at their real size
   ================================================================ */

const Viz = (() => {
  const specs = new Map();   // charts on the page now
  const last = new Map();    // how each chart looked last time, so it can glide to its new shape
  const sizes = 'ResizeObserver' in window ? new ResizeObserver(list => list.forEach(e => { const s = specs.get(e.target.dataset.viz); if (s && s.w && Math.abs(e.target.clientWidth - s.w) > 1) drawLine(e.target, s, false); })) : null;
  // a chart further down the page waits until it is scrolled to
  const seen = 'IntersectionObserver' in window ? new IntersectionObserver(list => list.forEach(e => {
    if (!e.isIntersecting) return;
    seen.unobserve(e.target);
    e.target.classList.remove('wait');
    const s = specs.get(e.target.dataset.viz);
    if (s) draw(e.target, s, true);
  }), { rootMargin: '0px 0px -6% 0px' }) : null;
  const draw = (el, s, play) => (s.kind === 'pie' ? drawPie : drawLine)(el, s, play);
  let n = 0;
  const f1 = v => v.toFixed(1);

  /* ---------------- line ----------------
     points: [{label, short, values: […]}], series: [{name, color, signed}]
     A signed series is green above zero and red below it.
     start: the first point that has entries – the line begins there, not at a made-up zero.
     end: the last point to draw, when today has no entries yet.
     tip(point) can add more rows to the hover card: [[name, amount], …]
     bare: only the shape of the last days, without a scale (on the lit card)        */
  function line(points, series, { key = 'c' + (n + 1), height = 220, name = '', start = 0, end = points.length - 1, tip, bare = false } = {}) {
    if (!points.length) return '<div class="empty">No data yet</div>';
    const id = 'viz' + (++n);
    specs.set(id, { kind: 'line', key, points, series, height, name, start, end: Math.max(start, end), tip, bare });
    const legend = series.length > 1 ? `<div class="legend">${series.map(s => `<span><i style="background:${s.signed ? 'var(--up)' : s.color}"></i>${esc(s.name)}</span>`).join('')}</div>` : '';
    return `<div class="viz viz-line" data-viz="${id}" style="height:${height}px"></div>${legend}`;
  }

  // a smooth line that never bulges past the real figures (monotone cubic)
  function curve(p) {
    const k = p.length;
    if (k < 3) return p.map((q, i) => `${i ? 'L' : 'M'}${f1(q[0])},${f1(q[1])}`).join('');
    const dx = [], m = [], t = [];
    for (let i = 0; i < k - 1; i++) { dx[i] = p[i + 1][0] - p[i][0]; m[i] = (p[i + 1][1] - p[i][1]) / dx[i]; }
    t[0] = m[0]; t[k - 1] = m[k - 2];
    for (let i = 1; i < k - 1; i++) t[i] = m[i - 1] * m[i] <= 0 ? 0 : 3 * (dx[i - 1] + dx[i]) / ((2 * dx[i] + dx[i - 1]) / m[i - 1] + (dx[i] + 2 * dx[i - 1]) / m[i]);
    let d = `M${f1(p[0][0])},${f1(p[0][1])}`;
    for (let i = 0; i < k - 1; i++) d += `C${f1(p[i][0] + dx[i] / 3)},${f1(p[i][1] + t[i] * dx[i] / 3)} ${f1(p[i + 1][0] - dx[i] / 3)},${f1(p[i + 1][1] - t[i + 1] * dx[i] / 3)} ${f1(p[i + 1][0])},${f1(p[i + 1][1])}`;
    return d;
  }

  // the old line read at another number of points
  const sampleAt = (arr, count) => Array.from({ length: count }, (_, i) => {
    const at = count === 1 ? arr.length - 1 : i * (arr.length - 1) / (count - 1), a = Math.floor(at), b = Math.min(arr.length - 1, a + 1);
    return arr[a] + (arr[b] - arr[a]) * (at - a);
  });

  function drawLine(el, s, play) {
    const W = Math.round(el.clientWidth), H = s.height, id = el.dataset.viz;
    if (!W) return;
    s.w = W;
    const { points, series, start, end, bare } = s, cnt = points.length, small = W < 480;
    const all = points.slice(start, end + 1).flatMap(p => p.values);
    let max = Math.max(0, ...all), min = Math.min(0, ...all);
    if (max === min) max = 1000;
    if (bare && min === 0) { min = Math.min(...all); if (max === min) max = min + 1; }
    const step = niceStep((max - min) / (H < 190 ? 3 : 4));
    const ticks = [];
    if (!bare) {
      max = Math.ceil(max / step - 1e-9) * step;
      // a small loss dips just under the zero line; only a real one gets a grid line of its own
      const dip = min < 0 && -min < step * .3, floor = dip ? 0 : Math.floor(min / step + 1e-9) * step;
      min = dip ? Math.min(min, -step * .12) : floor;
      for (let v = floor; v <= max + step / 2; v += step) ticks.push(Math.abs(v) < step / 1e6 ? 0 : v);
    }
    const pl = bare ? 14 : Math.max(...ticks.map(v => shortMoney(v).length)) * 6.6 + 12, pr = bare ? 15 : 14, pt = bare ? 12 : 10, pb = bare ? 30 : 26;
    const y = v => pt + (max - v) / (max - min) * (H - pt - pb), span = W - pl - pr;
    const x = i => cnt === 1 ? pl + span / 2 : pl + i * span / (cnt - 1);
    const xs = points.map((_, i) => x(i)), goal = { y0: bare ? H - 20 : y(0), ys: series.map((_, si) => points.map((_, i) => y(points[Math.min(i, end)].values[si]))) };

    const axis = ticks.map(v => `<line x1="${f1(pl)}" x2="${W - pr}" y1="${f1(y(v))}" y2="${f1(y(v))}" class="${v === 0 && min < 0 ? 'ax-zero' : 'ax-grid'}"/>
      <text x="${f1(pl - 10)}" y="${f1(y(v) + 4)}" text-anchor="end">${shortMoney(v)}</text>`).join('');
    // dates are counted back from the newest one, so the last day always has its label
    const widest = Math.max(...points.map(p => String(p.short || p.label).length)) * 6.4 + (bare ? 8 : small ? 16 : 26);
    const every = Math.max(1, Math.ceil(cnt / Math.max(2, Math.floor(span / widest))));
    const dates = points.map((p, i) => (cnt - 1 - i) % every ? '' : `<text x="${f1(i === cnt - 1 && cnt > 1 && !bare ? W - 2 : xs[i])}" y="${H - (bare ? 4 : 6)}" text-anchor="${i === cnt - 1 && cnt > 1 && !bare ? 'end' : 'middle'}">${esc(p.short || p.label)}</text>`).join('');
    const marks = series.map((q, si) => q.signed
      ? `<path class="wash" data-a="${si}" fill="url(#${id}u)" clip-path="url(#${id}p)"/><path class="wash" data-a="${si}" fill="url(#${id}d)" clip-path="url(#${id}n)"/>
         ${['halo', 'ln'].map(c => `<path class="${c}" data-l="${si}" pathLength="1" stroke="var(--up)" clip-path="url(#${id}p)"/><path class="${c}" data-l="${si}" pathLength="1" stroke="var(--down)" clip-path="url(#${id}n)"/>`).join('')}`
      : `${bare || q.wash ? `<path class="wash" data-a="${si}" fill="url(#${id}w)"/>` : ''}<path class="halo" data-l="${si}" pathLength="1" stroke="${q.color}"/><path class="ln" data-l="${si}" pathLength="1" stroke="${q.color}"/>`).join('');
    const tone = (si, i) => series[si].signed ? (points[i].values[si] < 0 ? 'var(--down)' : 'var(--up)') : series[si].color;
    const sumUp = series.map((q, si) => `${q.name} from ${money(points[start].values[si])} to ${money(points[end].values[si])}`).join('; ');
    el.innerHTML = `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" tabindex="0" aria-label="${esc(`Line graph${s.name ? ', ' + s.name : ''}. ${points[start].label} to ${points[end].label}: ${sumUp}. Use the arrow keys to read each point.`)}">
      <defs><clipPath id="${id}p"><rect x="0" y="0" width="${W}"/></clipPath><clipPath id="${id}n"><rect x="0" width="${W}"/></clipPath>
        <linearGradient id="${id}u" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${pt}"><stop offset="0" stop-color="var(--up)" stop-opacity="var(--wash)"/><stop offset="1" stop-color="var(--up)" stop-opacity="0"/></linearGradient>
        <linearGradient id="${id}d" gradientUnits="userSpaceOnUse" x1="0" x2="0" y2="${H - pb}"><stop offset="0" stop-color="var(--down)" stop-opacity="0"/><stop offset="1" stop-color="var(--down)" stop-opacity="var(--wash)"/></linearGradient>
        ${bare || series[0].wash ? `<linearGradient id="${id}w" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${pt}" y2="${bare ? H - 20 : H - pb}"><stop offset="0" stop-color="${series[0].color}" stop-opacity=".34"/><stop offset="1" stop-color="${series[0].color}" stop-opacity="0"/></linearGradient>` : ''}</defs>
      <g class="axis">${axis}${dates}</g><g class="plot">${marks}${series.map((_, si) => `<circle class="ping" data-e="${si}" r="10" cx="${f1(xs[end])}" fill="${tone(si, end)}"/><circle class="end" data-e="${si}" r="5" cx="${f1(xs[end])}" fill="${tone(si, end)}"/>`).join('')}</g>
      <g class="cursor"><line y1="${pt}" y2="${H - pb}"/>${series.map(() => '<circle r="4.500"/>').join('')}</g></svg><div class="tip" aria-hidden="true"></div><span class="sr-only" aria-live="polite"></span>`;

    const q = sel => [...el.querySelectorAll(sel)], [clipP] = q(`#${id}p rect`), [clipN] = q(`#${id}n rect`), [gu] = q(`#${id}u`), [gd] = q(`#${id}d`);
    const paint = st => {
      const cut = st.y0 + 1.3; // a line lying exactly on ₹0 is no loss
      clipP.setAttribute('height', Math.max(0, cut)); clipN.setAttribute('y', cut); clipN.setAttribute('height', Math.max(0, H - cut));
      gu.setAttribute('y2', st.y0); gd.setAttribute('y1', st.y0);
      st.ys.forEach((ys, si) => {
        const d = curve(ys.map((v, i) => [xs[i], v]).slice(start, end + 1)), area = `${d}L${f1(xs[end])},${f1(st.y0)}L${f1(xs[start])},${f1(st.y0)}Z`;
        q(`[data-l="${si}"]`).forEach(p => p.setAttribute('d', d)); q(`[data-a="${si}"]`).forEach(p => p.setAttribute('d', area));
        q(`[data-e="${si}"]`).forEach(c => c.setAttribute('cy', f1(ys[end])));
      });
    };
    const old = last.get(s.key);
    if (play) last.set(s.key, { y0: goal.y0 / H, ys: goal.ys.map(a => a.map(v => v / H)) });
    if (play && Motion.on() && !old) { paint(goal); el.classList.add('intro'); setTimeout(() => el.classList.remove('intro'), 1300); }
    else if (play && Motion.on() && old && old.ys.length === goal.ys.length) {
      const from = { y0: old.y0 * H, ys: old.ys.map(a => sampleAt(a.map(v => v * H), cnt)) };
      const same = from.ys.every((a, si) => a.every((v, i) => Math.abs(v - goal.ys[si][i]) < .6));
      if (same) paint(goal);
      else Motion.tween(Motion.GLIDE, p => { if (el.isConnected) paint({ y0: from.y0 + (goal.y0 - from.y0) * p, ys: goal.ys.map((a, si) => a.map((v, i) => from.ys[si][i] + (v - from.ys[si][i]) * p)) }); });
    } else paint(goal);

    /* the nearest day's figures: hover, drag a finger, or the arrow keys */
    const [svg] = q('svg'), [cur] = q('.cursor'), [tip] = q('.tip'), [say] = q('[aria-live]'), dots = q('.cursor circle');
    let at = -1, hide = 0;
    const show = i => {
      clearTimeout(hide);
      if (i === at && el.classList.contains('hot')) return;
      const first = !el.classList.contains('hot'); at = i;
      cur.style.transform = `translateX(${f1(xs[i])}px)`;
      dots.forEach((c, si) => { c.style.transform = `translateY(${f1(goal.ys[si][i])}px)`; c.setAttribute('fill', tone(si, i)); });
      const p = points[i], rows = series.map((r, si) => [r.name, p.values[si], tone(si, i)]).concat(s.tip ? s.tip(p) : []);
      tip.innerHTML = `<b>${esc(p.label)}</b>${rows.map(([l, v, c], k) => `<span class="${k < series.length ? '' : 'more'}">${c ? `<i style="background:${c}"></i>` : ''}${esc(l)}<em>${money(v)}</em></span>`).join('')}`;
      const w = tip.offsetWidth, right = xs[i] + 14 + w <= W;
      const left = right ? xs[i] + 14 : Math.max(0, xs[i] - 14 - w);
      if (first) { tip.style.transition = 'none'; cur.style.transition = 'none'; }
      tip.style.transform = `translate(${f1(left)}px, 4px)`;
      if (first) { void tip.offsetHeight; tip.style.transition = ''; cur.style.transition = ''; }
      el.classList.add('hot');
    };
    const off = ms => { clearTimeout(hide); hide = setTimeout(() => { el.classList.remove('hot'); at = -1; }, ms); };
    const near = e => { const b = svg.getBoundingClientRect(), px = (e.clientX - b.left) / b.width * W; let i = start; xs.forEach((v, j) => { if (j > start && j <= end && Math.abs(v - px) < Math.abs(xs[i] - px)) i = j; }); show(i); };
    svg.addEventListener('pointermove', near); svg.addEventListener('pointerdown', near);
    svg.addEventListener('pointerleave', e => off(e.pointerType === 'mouse' ? 60 : 1800));
    svg.addEventListener('keydown', e => {
      const go = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
      if (!go || e.altKey || e.ctrlKey) return;
      e.preventDefault();
      show(Math.min(end, Math.max(start, (at < 0 ? end : at + go))));
      say.textContent = `${points[at].label}: ${series.map((r, si) => `${r.name} ${money(points[at].values[si])}`).join(', ')}`;
    });
    svg.addEventListener('blur', () => off(0));
  }

  /* ---------------- pie ----------------
     parts: [{name, value, color, go}] biggest first, 6 at most (see pieParts);
     the total sits in the middle, and the list beside it carries every figure.
     With every: [[name, amount], …] the list has a row for each of them instead, the small ones
     sharing the grey slice; pick(name) runs on a click and chosen is the one picked now.      */
  const TAU = Math.PI * 2, R = 96, IN = 57, ROUND = 5, GAP = 2.4;
  function slice(a0, a1) {
    // drawn a little small and then outlined in its own colour, which rounds the corners and leaves an even gap
    const ro = R - ROUND / 2, ri = IN + ROUND / 2, pad = (GAP + ROUND) / 2, full = a1 - a0 > TAU - .001;
    const pt = (r, a) => `${(r * Math.sin(a)).toFixed(2)},${(-r * Math.cos(a)).toFixed(2)}`;
    if (full) return `M${pt(ro, 0)}A${ro},${ro} 0 1 1 ${pt(ro, Math.PI)}A${ro},${ro} 0 1 1 ${pt(ro, 0)}ZM${pt(ri, 0)}A${ri},${ri} 0 1 0 ${pt(ri, Math.PI)}A${ri},${ri} 0 1 0 ${pt(ri, 0)}Z`;
    const mid = (a0 + a1) / 2, cut = r => { const d = Math.min(pad / r, (a1 - a0) / 2 - .0005); return d < 0 ? [mid, mid] : [a0 + d, a1 - d]; };
    const [o0, o1] = cut(ro), [i0, i1] = cut(ri);
    return `M${pt(ro, o0)}A${ro},${ro} 0 ${o1 - o0 > Math.PI ? 1 : 0} 1 ${pt(ro, o1)}L${pt(ri, i1)}A${ri},${ri} 0 ${i1 - i0 > Math.PI ? 1 : 0} 0 ${pt(ri, i0)}Z`;
  }
  const share = (v, total) => { const p = v / total * 100; return p > 0 && p < 1 ? '&lt;1%' : Math.round(p) + '%'; };

  function pie(parts, { key = 'p' + (n + 1), caption = 'in total', empty = 'Nothing spent in this period', every, pick, chosen, cls = '' } = {}) {
    const total = sum(parts, p => p.value), id = 'viz' + (++n);
    const rows = every ? every.filter(e => e[1] > 0).sort((a, b) => b[1] - a[1]).map(([name, value]) => {
      const at = parts.findIndex(p => p.name === name), i = at < 0 ? parts.length - 1 : at;
      return { name, value, i, color: parts[i].color, go: () => pick(name), hint: name === chosen ? 'Show all categories' : 'Show only ' + name };
    }) : parts.map((p, i) => ({ ...p, i }));
    const home = chosen ? rows.findIndex(r => r.name === chosen) : -1;
    specs.set(id, { kind: 'pie', key, parts, total, caption, rows, home });
    const list = rows.map((p, r) => {
      const inner = `<i style="background:${p.color}"></i><span class="nm">${esc(p.name)}</span><span class="amt">${money(p.value)}</span><span class="pct">${share(p.value, total)}</span>`;
      return `<li>${p.go ? `<button type="button" class="pie-row ${r === home ? 'chosen' : ''}" ${every ? `aria-pressed="${r === home}"` : ''} data-i="${p.i}" data-r="${r}" title="${esc(p.hint || 'See these entries')}" ${act(p.go)}>${inner}</button>` : `<div class="pie-row" data-i="${p.i}" data-r="${r}">${inner}</div>`}</li>`;
    }).join('');
    return `<div class="viz viz-pie ${cls} ${total ? '' : 'none'}" data-viz="${id}">
      <div class="pie-fig"><svg viewBox="-100 -100 200 200" aria-hidden="true"></svg><div class="pie-mid"><b>${bigMoney(total)}</b><small>${esc(caption)}</small></div></div>
      ${total ? `<ul class="pie-list">${list}</ul>` : `<div class="empty">${esc(empty)}</div>`}</div>`;
  }

  function drawPie(el, s, play) {
    const svg = el.querySelector('svg'), mid = el.querySelector('.pie-mid'), { parts, total } = s;
    if (!total) { svg.innerHTML = `<circle r="${(R + IN) / 2}" fill="none" stroke="var(--track)" stroke-width="${R - IN}"/>`; return; }
    let a = 0;
    const goal = parts.map(p => { const from = a; a += p.value / total * TAU; return [from, a]; });
    const named = p => p.key || p.name;
    const path = (p, i) => `<path ${i < 0 ? '' : `data-i="${i}"${i === s.lit ? ' class="on"' : ''}`} fill="${p.color}" stroke="${p.color}" stroke-width="${ROUND}" stroke-linejoin="round" fill-rule="evenodd"/>`;
    const fill = list => { svg.innerHTML = list.map(p => path(p, parts.indexOf(p))).join(''); return [...svg.children]; };
    let paths = fill(parts);
    const paint = arcs => arcs.forEach(([x, y], i) => { paths[i].style.display = y - x < .0004 ? 'none' : ''; paths[i].setAttribute('d', slice(x, y)); });
    const old = last.get(s.key);
    if (play) last.set(s.key, { total, parts: parts.map((p, i) => ({ key: named(p), color: p.color, arc: goal[i] })) });
    if (play && Motion.on() && !old) Motion.tween(850, p => { if (el.isConnected) paint(goal.map(([x, y]) => [x * p, y * p])); });
    else if (play && Motion.on() && old) {
      // each part grows or shrinks from where it was, a new one opens up from nothing and one that is gone
      // closes up, so the ring stays whole the whole time
      const was = new Map(old.parts.map(o => [o.key, o.arc])), now = new Map(parts.map((p, i) => [named(p), goal[i]]));
      const all = [...parts];
      old.parts.forEach((o, i) => { if (!now.has(o.key)) all.splice(i ? all.findIndex(p => named(p) === old.parts[i - 1].key) + 1 : 0, 0, o); });
      const ends = arcs => { let edge = 0; return all.map(p => { const arc = arcs.get(named(p)); if (!arc) return [edge, edge]; edge = arc[1]; return arc; }); };
      const from = ends(was), to = ends(now);
      const same = to.every(([x, y], i) => Math.abs(x - from[i][0]) + Math.abs(y - from[i][1]) < .002);
      if (same) paint(goal);
      else {
        paths = fill(all);
        Motion.tween(Motion.GLIDE, p => {
          if (!el.isConnected) return;
          if (p === 1) { paths = fill(parts); paint(goal); } else paint(to.map(([x, y], i) => [from[i][0] + (x - from[i][0]) * p, from[i][1] + (y - from[i][1]) * p]));
        });
      }
      if (old.total !== total && s.home < 0) { const b = mid.querySelector('b'), html = b.innerHTML; Motion.tween(Motion.GLIDE, p => { if (!el.classList.contains('hot')) b.innerHTML = p === 1 ? html : bigMoney(Math.round(old.total + (total - old.total) * p)); }); }
    } else paint(goal);

    /* pointing at a slice or its row shows that part in the middle and quietens the rest */
    const show = (it, row) => {
      s.lit = it ? it.i : -1;             // the slices are drawn anew when they stop moving: the lit one stays lit
      el.classList.toggle('hot', !!it);
      el.querySelectorAll('path').forEach(p => p.classList.toggle('on', !!it && +p.dataset.i === it.i));
      el.querySelectorAll('.pie-row').forEach(x => x.classList.toggle('on', !!it && (row ? x === row : +x.dataset.i === it.i)));
      mid.innerHTML = it ? `<b>${bigMoney(it.value)}</b><small>${share(it.value, total)} · ${esc(it.name)}</small>` : `<b>${bigMoney(total)}</b><small>${esc(s.caption)}</small>`;
    };
    const rest = () => (s.home >= 0 ? show(s.rows[s.home], el.querySelector(`[data-r="${s.home}"]`)) : show(null));
    if (s.home >= 0) rest();
    if (s.bound) return;
    s.bound = true;
    let back = 0, over = null;
    const point = e => {
      // a mouse has to move: a slice that turns up under a resting pointer (a popup closed) stays quiet
      if (e.pointerType === 'mouse' && (e.type === 'pointerover' || e.target === over)) return;
      over = e.target;
      clearTimeout(back);
      const row = e.target.closest('.pie-row'), cut = e.target.closest('path');
      if (row) show(s.rows[row.dataset.r], row); else if (cut) show({ ...parts[cut.dataset.i], i: +cut.dataset.i }); else rest();
    };
    el.addEventListener('pointerover', point);
    el.addEventListener('pointermove', point);
    el.addEventListener('pointerleave', e => { over = null; clearTimeout(back); if (e.pointerType === 'mouse') rest(); else back = setTimeout(rest, 2200); });
    el.addEventListener('focusin', point);
    el.addEventListener('focusout', rest);
    // with a mouse a slice opens the same entries as its row; a tap on the phone only shows its figures
    svg.addEventListener('click', e => {
      const cut = e.target.closest('path'), rows = cut ? el.querySelectorAll(`button.pie-row[data-i="${cut.dataset.i}"]`) : [];
      if (rows.length === 1 && !matchMedia('(hover: none)').matches) rows[0].click();
    });
  }

  /* draws every chart on the page that was just put on screen */
  function mount(root) {
    if (sizes) sizes.disconnect();
    if (seen) seen.disconnect();
    const here = new Set();
    root.querySelectorAll('[data-viz]').forEach(el => {
      const s = specs.get(el.dataset.viz);
      if (!s) return;
      here.add(el.dataset.viz);
      const some = s.kind === 'pie' ? s.total > 0 : s.points.some(p => p.values.some(v => v));
      if (some && seen && Motion.on() && !last.has(s.key)) { draw(el, s, false); el.classList.add('wait'); seen.observe(el); }
      else draw(el, s, true);
      if (sizes && s.kind === 'line') sizes.observe(el);
    });
    for (const id of specs.keys()) if (!here.has(id)) specs.delete(id);
  }
  return { line, pie, mount };
})();

/* a large amount: the ₹ sign is smaller and quieter than the figure */
const bigMoney = n => money(n).replace('₹', '<span class="cur">₹</span>');

/* The parts of a spending pie: the five biggest, and the rest together as "Other".
   A category keeps its colour on every page and in every period: colours go by how much was spent on it
   up to the end of last month, so they are the same on every device and don't change while you add entries. */
function spendRank() {
  const upTo = day => {
    const t = {};
    for (const e of S.expenses) if (e.date < day) t[e.category] = (t[e.category] || 0) + num(e.amount);
    for (const x of S.helperTx) if (x.date < day) { const k = x.type === 'bonus' ? 'Helper bonus' : 'Salaries'; t[k] = (t[k] || 0) + num(x.amount); }
    return t;
  };
  let t = upTo(thisMonth() + '-01');
  if (!Object.keys(t).length) t = upTo('9999');
  return Object.keys(t).sort((a, b) => t[b] - t[a] || (a < b ? -1 : 1));
}
function pieParts(amounts, go) {
  const list = Object.entries(amounts).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]);
  const top = list.slice(0, 5), rest = list.slice(5);
  const rank = spendRank(), free = [1, 2, 3, 4, 5], color = {};
  for (const [name] of top) { const slot = rank.indexOf(name) + 1; if (free.includes(slot)) { color[name] = slot; free.splice(free.indexOf(slot), 1); } }
  for (const [name] of top) if (!color[name]) color[name] = free.shift();
  const parts = top.map(([name, value]) => ({ name, value, color: `var(--c${color[name]})`, go: go && (() => go(name)) }));
  if (rest.length === 1) parts.push({ key: 'other', name: rest[0][0], value: rest[0][1], color: 'var(--c0)', go: go && (() => go(rest[0][0])) });
  else if (rest.length) parts.push({ key: 'other', name: `Other (${rest.length})`, value: sum(rest, x => x[1]), color: 'var(--c0)', go: go && (() => go('')), hint: rest.map(x => `${x[0]} ${money(x[1])}`).join(', ') });
  return parts;
}
