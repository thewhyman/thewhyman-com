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
