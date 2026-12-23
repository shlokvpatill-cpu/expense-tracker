// Makes the page under "Releases" on GitHub for every version tag that has none yet; pages that exist are left alone.
// GitHub runs it by itself (.github/workflows/release-pages.yml). Title and text come from the version's part of
// CHANGELOG.md, which starts with:  ## 1.9.0 – 23 Dec 2026 – A new look
// On your own computer it only shows what it would make:  node scripts/release-pages.js
const { execFileSync } = require('child_process');
const fs = require('fs'), path = require('path');
const repo = process.env.GITHUB_REPOSITORY || 'shlokvpatill-cpu/expense-tracker', key = process.env.GH_TOKEN;

const api = (where, body) => fetch(`https://api.github.com/repos/${repo}/${where}`, {
  method: body ? 'POST' : 'GET',
  body: body && JSON.stringify(body),
  headers: { Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', ...(key && { Authorization: `Bearer ${key}` }) }
});

(async () => {
  const changelog = fs.readFileSync(path.join(__dirname, '..', 'CHANGELOG.md'), 'utf8').replace(/\r\n/g, '\n');
  const entries = new Map(changelog.split(/^## /m).slice(1).map(e => [e.match(/^\S+/)[0], e]));
  const tags = execFileSync('git', ['tag', '--list', 'v*', '--sort=version:refname'], { encoding: 'utf8' }).split('\n').filter(Boolean);
  for (const tag of tags) {
    const there = await api(`releases/tags/${tag}`);
    if (there.ok) continue;
    if (there.status !== 404) throw new Error(`${tag}: GitHub answered ${there.status}`);
    const entry = entries.get(tag.slice(1));
    if (!entry) { console.log(`${tag}: not in CHANGELOG.md yet, left out`); continue; }
    const [heading, ...lines] = entry.split('\n');
    const title = heading.split(' – ').slice(2).join(' – ').trim();
    const page = {
      tag_name: tag,
      name: title ? `${tag} – ${title}` : tag,
      body: `${lines.join('\n').trim()}\n\nFull history: [CHANGELOG.md](https://github.com/${repo}/blob/main/CHANGELOG.md)`,
      make_latest: 'legacy' // the highest version is the latest one
    };
    if (!key) { console.log(`would make: ${page.name}\n\n${page.body}\n`); continue; }
    const made = await api('releases', page);
    if (!made.ok) throw new Error(`${tag}: GitHub answered ${made.status}: ${await made.text()}`);
    console.log('made:', page.name);
  }
})().catch(e => { console.error(e.message); process.exit(1); });
