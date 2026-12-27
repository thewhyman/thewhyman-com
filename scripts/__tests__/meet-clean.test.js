// Guards the /meet cleanup: no proof-of-work banner, remote note shown once and
// placed under the "How would you like to connect?" heading, and no thewhyman.bio
// anywhere in user-facing source.
const fs = require('fs');
const path = require('path');
const assert = require('assert');

const root = path.resolve(__dirname, '..', '..');
const meet = fs.readFileSync(path.join(root, 'src/app/meet/MeetPageContent.tsx'), 'utf8');

assert(!/Proof of work/i.test(meet), 'proof-of-work banner must not return to /meet');
assert(!/thewhyman\.bio/i.test(meet), '/meet must not mention thewhyman.bio');
const note = /All sessions remote • Time is the only non-renewable resource/g;
assert.strictEqual((meet.match(note) || []).length, 1, 'remote note must appear exactly once');
assert(
  meet.indexOf('How would you like to connect?') < meet.search(note) &&
    meet.search(note) < meet.indexOf('ENGAGEMENT_CARDS.map'),
  'remote note must sit between the heading and the booking cards'
);

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });
const hits = ['src', 'data', 'scripts', 'public']
  .flatMap((d) => walk(path.join(root, d)))
  .filter((f) => /\.(tsx?|jsx?|mjs|json|md|txt|xml|html|css)$/.test(f) && !f.endsWith('meet-clean.test.js'))
  .filter((f) => /thewhyman\.bio/i.test(fs.readFileSync(f, 'utf8')));
assert.deepStrictEqual(hits, [], `thewhyman.bio found in: ${hits.join(', ')}`);

console.log('meet-clean: ok');
