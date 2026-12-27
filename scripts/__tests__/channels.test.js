// Guards the single-source-of-truth for channels: every channel has valid, unique URLs; the exact approved follow URLs;
// structured-data sameAs mirrors channels.ts; and no channel URL is hardcoded anywhere else under src/.
const fs = require('fs');
const path = require('path');
const assert = require('assert');
const loadTs = require('../lib/load-ts.cjs');

const ROOT = path.join(__dirname, '..', '..');
const ch = loadTs(path.join(ROOT, 'src/data/channels.ts'));
let failures = 0;
function check(name, fn) {
  try { fn(); console.log('PASS', name); } catch (e) { failures++; console.log('FAIL', name, '-', e.message); }
}

check('exactly the 5 approved channels, in order', () => {
  assert.deepStrictEqual(ch.CHANNELS.map((c) => c.id), ['substack', 'linkedin', 'x', 'instagram', 'youtube']);
});
check('every channel has https profile + follow URLs, label, sub-line and cta', () => {
  for (const c of ch.CHANNELS) {
    for (const k of ['profileUrl', 'followUrl']) assert.ok(/^https:\/\/[^\s]+$/.test(c[k]), `${c.id}.${k} invalid: ${c[k]}`);
    for (const k of ['label', 'sub', 'cta']) assert.ok(c[k] && c[k].trim(), `${c.id}.${k} empty`);
  }
});
check('no duplicate profile URLs, no duplicate follow URLs', () => {
  const p = ch.CHANNELS.map((c) => c.profileUrl); const f = ch.CHANNELS.map((c) => c.followUrl);
  assert.strictEqual(new Set(p).size, p.length); assert.strictEqual(new Set(f).size, f.length);
});
check('follow URLs are exactly the approved ones', () => {
  const by = ch.CHANNEL_BY_ID;
  assert.strictEqual(by.substack.followUrl, 'https://www.thewhyman.blog/');
  assert.strictEqual(by.linkedin.followUrl, 'https://www.linkedin.com/in/thewhyman/');
  assert.strictEqual(by.x.followUrl, 'https://x.com/intent/follow?screen_name=thewhyman');
  assert.strictEqual(by.instagram.followUrl, 'https://www.instagram.com/anandvallam/');
  assert.strictEqual(by.youtube.followUrl, 'https://www.youtube.com/@thewhyman007?sub_confirmation=1');
});
check('sub-lines are the approved wording', () => {
  assert.deepStrictEqual(ch.CHANNELS.map((c) => c.sub), [
    'Weekly articles to your inbox', 'Daily posts on AI & leadership', 'Daily takes & threads',
    'Visual takeaways & quote cards', 'Occasional watch lists & playlists',
  ]);
});
check('Follow all 4 opens the 4 non-Substack channels', () => {
  assert.deepStrictEqual(ch.FOLLOW_ALL_CHANNELS.map((c) => c.id), ['linkedin', 'x', 'instagram', 'youtube']);
});
check('data/linkedin_public.json sameAs mirrors channels.ts SAME_AS (5 channels + GitHub)', () => {
  const j = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/linkedin_public.json'), 'utf8'));
  assert.deepStrictEqual(j.sameAs, [...ch.SAME_AS]);
  assert.strictEqual(j.sameAs.length, 6);
});

// No channel URL hardcoded outside channels.ts. Content links (articles /p/, posts, playlists, share intents) are fine.
const CHANNEL_URL = [
  /https?:\/\/(?:www\.)?thewhyman\.blog(?!\/p\/)/i,
  /https?:\/\/(?:www\.)?linkedin\.com\/in\//i,
  /https?:\/\/(?:www\.)?(?:x|twitter)\.com\/(?:thewhyman|intent\/follow)/i,
  /https?:\/\/(?:www\.)?instagram\.com\//i,
  /https?:\/\/(?:www\.)?youtube\.com\/@thewhyman007/i,
];
const LEGACY_TALK_LINES = ["substackUrl: 'https://www.thewhyman.blog/',", "substackUrl: 'https://thewhyman.blog',"];
function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out); else if (/\.(ts|tsx)$/.test(e.name)) out.push(p);
  }
  return out;
}
check('no channel URL is hardcoded under src/ outside src/data/channels.ts', () => {
  const offenders = [];
  for (const f of walk(path.join(ROOT, 'src'))) {
    if (f.endsWith(path.join('data', 'channels.ts'))) continue;
    // Narrow exception: src/data/talks.ts carries two LEGACY generic-Substack values (xos-sovereignty, cyborg) that are
    // live, approved copy and must stay byte-identical. They are neutralised at render time (see the talk-links check below).
    // Only those exact lines are exempt; any other hardcoded channel URL in talks.ts still fails.
    const isTalks = f.endsWith(path.join('data', 'talks.ts'));
    const lines = fs.readFileSync(f, 'utf8').split('\n');
    lines.forEach((line, i) => { if (isTalks && LEGACY_TALK_LINES.includes(line.trim())) return; if (CHANNEL_URL.some((re) => re.test(line))) offenders.push(`${path.relative(ROOT, f)}:${i + 1}`); });
  }
  assert.deepStrictEqual(offenders, [], `hardcoded channel URLs: ${offenders.join(', ')}`);
});

check('talks.ts legacy exceptions are exactly the two expected lines (no more, no fewer)', () => {
  const lines = fs.readFileSync(path.join(ROOT, 'src/data/talks.ts'), 'utf8').split('\n').map((l) => l.trim());
  for (const l of LEGACY_TALK_LINES) assert.strictEqual(lines.filter((x) => x === l).length, 1, `expected exactly one: ${l}`);
});
check('rendered talk Substack links: generic-home talks (xos-sovereignty, cyborg) use SUBSTACK_HOME; article links untouched', () => {
  const { talks } = loadTs(path.join(ROOT, 'src/data/talks.ts'));
  const { resolveSubstackUrl } = loadTs(path.join(ROOT, 'src/data/talk-links.ts'));
  const by = Object.fromEntries(talks.map((t) => [t.slug, resolveSubstackUrl(t.substackUrl)]));
  assert.strictEqual(by['xos-sovereignty'], ch.SUBSTACK_HOME);
  assert.strictEqual(by.cyborg, ch.SUBSTACK_HOME);
  for (const t of talks) if (/\/p\//.test(t.substackUrl)) assert.strictEqual(resolveSubstackUrl(t.substackUrl), t.substackUrl);
});
const TSX = fs.readFileSync(path.join(ROOT, 'src/app/talks/[slug]/TalkPageContent.tsx'), 'utf8');
check('TalkPageContent renders the Substack link through resolveSubstackUrl', () => {
  assert.ok(TSX.includes('href={resolveSubstackUrl(talk.substackUrl)}'));
  assert.ok(!TSX.includes('href={talk.substackUrl}'));
});

// Static decks (outside the Next layout) get the same channels + share actions from a file GENERATED from channels.ts.
const PRES = path.join(ROOT, 'public/presentations');
check('presentations/site-footer.js is generated from channels.ts (all 5 channels + sub-lines, canonical origin)', () => {
  const js = fs.readFileSync(path.join(PRES, 'site-footer.js'), 'utf8');
  assert.ok(js.startsWith('/* GENERATED by scripts/build-presentation-footer.cjs'));
  for (const c of ch.CHANNELS) { assert.ok(js.includes(c.profileUrl), `missing ${c.profileUrl}`); assert.ok(js.includes(c.sub.replace(/&/g, '&')), `missing sub-line ${c.sub}`); }
  assert.ok(js.includes(ch.SITE_ORIGIN));
});
check('both public decks load the footer; individual slide pages do not', () => {
  const overlay = fs.readFileSync(path.join(PRES, 'clawcamp-3-2026-05-18.html'), 'utf8');
  const inline = fs.readFileSync(path.join(PRES, 'customer-no-longer-human-2026-05-15/index.html'), 'utf8');
  assert.ok(/site-footer\.js" data-mode="overlay"/.test(overlay));
  assert.ok(/site-footer\.js" data-mode="inline"/.test(inline));
  for (const f of fs.readdirSync(path.join(PRES, 'customer-no-longer-human-2026-05-15')).filter((n) => /^slide-\d+\.html$/.test(n))) {
    assert.ok(!fs.readFileSync(path.join(PRES, 'customer-no-longer-human-2026-05-15', f), 'utf8').includes('site-footer.js'), `${f} must not carry the footer`);
  }
});

if (failures) { console.log(`\n${failures} FAILED`); process.exit(1); }
console.log('\nALL PASS');
