// Guards the site-wide Follow popup trigger: interest-based (scroll ~50% or ~30s visible time), never on load, once per
// visitor, short pages time-only, dismissed key respected, and the mobile bottom-sheet contract in FollowModal.tsx.
const fs = require('fs');
const path = require('path');
const assert = require('assert');
const loadTs = require('../lib/load-ts.cjs');

const ROOT = path.join(__dirname, '..', '..');
const t = loadTs(path.join(ROOT, 'src/lib/followTrigger.ts'));
const modal = fs.readFileSync(path.join(ROOT, 'src/components/FollowModal.tsx'), 'utf8');
const css = fs.readFileSync(path.join(ROOT, 'src/app/globals.css'), 'utf8');
let failures = 0;
function check(name, fn) {
  try { fn(); console.log('PASS', name); } catch (e) { failures++; console.log('FAIL', name, '-', e.message); }
}

check('scroll trigger fires at 50% of the scrollable range, not before', () => {
  // 3000px page, 800px viewport: scrollable 2200, half = 1100
  assert.strictEqual(t.reachedScrollTrigger(1099, 3000, 800), false);
  assert.strictEqual(t.reachedScrollTrigger(1100, 3000, 800), true);
  assert.strictEqual(t.reachedScrollTrigger(2200, 3000, 800), true);
});
check('scroll trigger never fires at scrollY 0 (no immediate fire on load)', () => {
  assert.strictEqual(t.reachedScrollTrigger(0, 3000, 800), false);
  assert.strictEqual(t.reachedScrollTrigger(0, 800, 800), false);
});
check('short pages have no scroll trigger, even with a zero or tiny scroll range', () => {
  assert.strictEqual(t.scrollProgress(0, 800, 800), null); // zero scrollable range: no 0/0 ratio
  assert.strictEqual(t.scrollProgress(100, 900, 800), null); // 100px range: too short
  assert.strictEqual(t.reachedScrollTrigger(100, 900, 800), false);
  assert.strictEqual(t.reachedScrollTrigger(200, 1000, 800), false); // fully scrolled 200px page is still time-only
  assert.strictEqual(t.reachedScrollTrigger(NaN, 3000, 800), false);
});
check('time trigger fires at 30s of engaged time', () => {
  assert.strictEqual(t.FOLLOW_ENGAGED_MS, 30000);
  assert.strictEqual(t.reachedTimeTrigger(29000), false);
  assert.strictEqual(t.reachedTimeTrigger(30000), true);
});
check('constants: 50% ratio, separate shown key, dismissed key unchanged', () => {
  assert.strictEqual(t.FOLLOW_SCROLL_RATIO, 0.5);
  assert.strictEqual(t.FOLLOW_SHOWN_KEY, 'twm-follow-shown');
  assert.ok(modal.includes("export const FOLLOW_DISMISSED_KEY = 'twm-follow-dismissed'"));
});
check('no on-load auto-open: no timeout-based open, no homepage-only gate, no 1200ms delay', () => {
  assert.ok(!/setTimeout\([^)]*setOpen\(true\)/.test(modal), 'timeout-based open found');
  assert.ok(!/pathname\s*!==\s*'\/'/.test(modal), 'homepage-only gate still present');
  assert.ok(!modal.includes('1200'), '1200ms on-load delay still present');
});
check('auto-open honors dismissed + shown keys, counts only visible time, once via firedRef', () => {
  assert.ok(modal.includes("FOLLOW_DISMISSED_KEY) === '1'"));
  assert.ok(modal.includes("FOLLOW_SHOWN_KEY) === '1'"));
  assert.ok(modal.includes("document.visibilityState !== 'visible'"));
  assert.ok(modal.includes('firedRef'));
});
check('manual open-follow event is not gated by dismissal', () => {
  const i = modal.indexOf("addEventListener('open-follow'");
  assert.ok(i > 0);
  const onOpen = modal.slice(modal.lastIndexOf('const onOpen', i), i);
  assert.ok(!/localStorage/.test(onOpen), 'open-follow handler must not consult dismissal');
});
check('mobile bottom sheet: <60% height, light backdrop, pinned close, scrollable body, reduced-motion respected', () => {
  assert.ok(/max-h-\[58dvh\]/.test(modal) && /max-h-\[58vh\]/.test(modal), 'height cap under 60%');
  assert.ok(/bg-black\/20 sm:bg-black\/75/.test(modal), 'light backdrop on mobile, original dark from sm');
  assert.ok(/overflow-y-auto/.test(modal), 'inner scroll');
  assert.ok(modal.includes('data-testid="follow-close"'), 'close control');
  assert.ok(/prefers-reduced-motion:\s*no-preference/.test(css) && css.includes('follow-sheet-up'), 'slide-up gated on no-preference');
});
check('accessibility kept: dialog role, aria-modal, labels, Escape, focus trap', () => {
  for (const s of ['role="dialog"', 'aria-modal="true"', 'aria-labelledby="follow-title"', "e.key === 'Escape'", "e.key !== 'Tab'"]) assert.ok(modal.includes(s), s);
});
check('copy and branding unchanged', () => {
  for (const s of ['Follow <span className="text-[#68CFD2]">everywhere</span>', 'thewhyman.com is home. Subscribe on whichever channel you use to get the latest updates.', 'Skip for now', 'Follow all 4']) assert.ok(modal.includes(s), s);
});

if (failures) { console.log(`\n${failures} FAILED`); process.exit(1); }
console.log('\nALL PASS');
