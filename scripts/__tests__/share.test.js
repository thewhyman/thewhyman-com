// Share / Recommend bar logic: always the canonical thewhyman.com URL of the page being viewed, correct encodings.
const path = require('path');
const assert = require('assert');
const loadTs = require('../lib/load-ts.cjs');
const { canonicalUrl, buildShareLinks } = loadTs(path.join(__dirname, '..', '..', 'src/lib/share.ts'));
let failures = 0;
function check(name, fn) { try { fn(); console.log('PASS', name); } catch (e) { failures++; console.log('FAIL', name, '-', e.message); } }

check('canonicalUrl uses the thewhyman.com origin for every route', () => {
  assert.strictEqual(canonicalUrl('/'), 'https://thewhyman.com/');
  for (const p of ['/ai', '/crypto', '/resources', '/talks', '/meet', '/talks/cyborg']) assert.strictEqual(canonicalUrl(p), `https://thewhyman.com${p}`);
});
check('canonicalUrl strips trailing slash, query, hash, index.html', () => {
  assert.strictEqual(canonicalUrl('/ai/'), 'https://thewhyman.com/ai');
  assert.strictEqual(canonicalUrl('/meet?as=recruiter#x'), 'https://thewhyman.com/meet');
  assert.strictEqual(canonicalUrl('/crypto/index.html'), 'https://thewhyman.com/crypto');
  assert.strictEqual(canonicalUrl(''), 'https://thewhyman.com/');
});
check('canonicalUrl never leaks a preview/localhost origin', () => {
  assert.ok(!/localhost|pages\.dev|127\.0\.0\.1/.test(canonicalUrl('/ai')));
});
const url = 'https://thewhyman.com/ai';
const title = 'Artificial Intelligence Resources | The Why Man';
const l = buildShareLinks(url, title);
check('LinkedIn / X / WhatsApp carry the encoded page URL', () => {
  assert.ok(l.linkedin.startsWith('https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(url)));
  assert.ok(l.x.startsWith('https://x.com/intent/post?') && l.x.includes('url=' + encodeURIComponent(url)));
  assert.ok(l.whatsapp.startsWith('https://wa.me/?text=') && decodeURIComponent(l.whatsapp).includes(url));
});
check('Email a friend is a mailto: with prefilled subject and a friendly body containing the URL', () => {
  assert.ok(l.email.startsWith('mailto:?subject='));
  const body = decodeURIComponent(l.email.split('&body=')[1]);
  assert.ok(body.startsWith('Hi,') && body.includes(url) && body.includes('Enjoy!'));
  assert.ok(decodeURIComponent(l.email.split('subject=')[1].split('&body=')[0]).includes(title));
});
check('hostile titles stay inside their encoded parameter', () => {
  const h = buildShareLinks(url, 'a&b=c#d "q"\nnext');
  assert.ok(!/&b=c|#d/.test(h.x.replace(/%26b%3Dc|%23d/g, '')));
  assert.ok(!h.email.includes('\n'));
});
check('no backend: share links are plain third-party intents / mailto, nothing points at thewhyman.com APIs', () => {
  for (const k of ['linkedin', 'x', 'whatsapp', 'email']) assert.ok(!/thewhyman\.com\/(api|functions)/.test(l[k]));
});
if (failures) { console.log(`\n${failures} FAILED`); process.exit(1); }
console.log('\nALL PASS');
