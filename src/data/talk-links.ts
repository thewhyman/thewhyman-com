import { SUBSTACK_HOME } from '@/data/channels';

// Talks whose `substackUrl` is the generic Substack home (two legacy values in talks.ts, with and without www/slash)
// render the shared SUBSTACK_HOME so the channel URL has one source of truth.
// Per-article links (/p/...) pass through unchanged.
export function resolveSubstackUrl(url: string): string {
  try {
    const u = new URL(url);
    const isHome = /^(?:www\.)?thewhyman\.blog$/i.test(u.hostname) && (u.pathname === '/' || u.pathname === '') && !u.search && !u.hash;
    return isHome ? SUBSTACK_HOME : url;
  } catch {
    return url;
  }
}

/** True when the talk has no per-essay link (only the generic Substack home), so the page must not promise "the essay behind this talk". */
export function isSubstackHome(url: string): boolean {
  return resolveSubstackUrl(url) === SUBSTACK_HOME;
}
