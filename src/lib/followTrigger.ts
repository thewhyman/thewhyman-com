/** Pure rules for when the site-wide Follow popup may open on its own. No DOM access, so node tests can load it.
 *  Interest-based: the reader scrolled about half the page, or spent about 30s of engaged (tab visible) time,
 *  whichever comes first. Never on load. */
export const FOLLOW_SCROLL_RATIO = 0.5;
export const FOLLOW_ENGAGED_MS = 30_000;
/** A page must scroll at least this far (document height minus viewport) for the scroll trigger to apply.
 *  Shorter pages use the time trigger only, so a near-zero scroll range can never fire it immediately. */
export const FOLLOW_MIN_SCROLLABLE_PX = 300;
/** Set when the popup auto-opens, so a visitor is auto-prompted once across the whole site (all pages, reloads).
 *  Separate from the dismissed key, which Skip / Close / Subscribe set. */
export const FOLLOW_SHOWN_KEY = 'twm-follow-shown';

/** Fraction of the scrollable range already scrolled, or null when the page is too short for a scroll trigger. */
export function scrollProgress(scrollY: number, scrollHeight: number, viewportHeight: number): number | null {
  const scrollable = scrollHeight - viewportHeight;
  if (!(scrollable >= FOLLOW_MIN_SCROLLABLE_PX)) return null;
  return Math.max(0, scrollY) / scrollable;
}

export function reachedScrollTrigger(scrollY: number, scrollHeight: number, viewportHeight: number): boolean {
  const p = scrollProgress(scrollY, scrollHeight, viewportHeight);
  return p !== null && scrollY > 0 && p >= FOLLOW_SCROLL_RATIO;
}

export function reachedTimeTrigger(engagedMs: number): boolean {
  return engagedMs >= FOLLOW_ENGAGED_MS;
}
