/**
 * THE single source of truth for thewhyman.com's distribution channels.
 *
 * thewhyman.com is home and the canonical content source; these five channels are distribution.
 * Every channel link on the site (header Follow modal, footer, homepage, hubs) is fed from here.
 * Only content links (a specific article, video, playlist or post) may live elsewhere.
 * `scripts/__tests__/channels.test.mjs` fails the build if a channel URL is hardcoded outside this file.
 */

export const SITE_ORIGIN = 'https://thewhyman.com';

export type ChannelId = 'substack' | 'linkedin' | 'x' | 'instagram' | 'youtube';

export type Channel = {
  id: ChannelId;
  label: string;
  /** One-line promise shown under the channel name. */
  sub: string;
  /** Action label on the Follow modal row. */
  cta: string;
  /** Canonical profile URL (structured data sameAs, "visit" links). */
  profileUrl: string;
  /** URL a visitor is sent to in order to follow/subscribe. */
  followUrl: string;
};

export const CHANNELS: readonly Channel[] = [
  { id: 'substack', label: 'Substack', sub: 'Weekly articles to your inbox', cta: 'Subscribe', profileUrl: 'https://www.thewhyman.blog/', followUrl: 'https://www.thewhyman.blog/' },
  { id: 'linkedin', label: 'LinkedIn', sub: 'Daily posts on AI & leadership', cta: 'Follow', profileUrl: 'https://www.linkedin.com/in/thewhyman/', followUrl: 'https://www.linkedin.com/in/thewhyman/' },
  { id: 'x', label: 'X', sub: 'Daily takes & threads', cta: 'Follow @thewhyman', profileUrl: 'https://x.com/thewhyman', followUrl: 'https://x.com/intent/follow?screen_name=thewhyman' },
  { id: 'instagram', label: 'Instagram', sub: 'Visual takeaways & quote cards', cta: 'Follow @anandvallam', profileUrl: 'https://www.instagram.com/anandvallam/', followUrl: 'https://www.instagram.com/anandvallam/' },
  { id: 'youtube', label: 'YouTube', sub: 'Occasional watch lists & playlists', cta: 'Subscribe', profileUrl: 'https://www.youtube.com/@thewhyman007', followUrl: 'https://www.youtube.com/@thewhyman007?sub_confirmation=1' },
] as const;

export const CHANNEL_BY_ID = Object.fromEntries(CHANNELS.map((c) => [c.id, c])) as Record<ChannelId, Channel>;

/** The four channels "Follow all 4" opens (Substack is the subscribe form, not a tab). */
export const FOLLOW_ALL_CHANNELS = CHANNELS.filter((c) => c.id !== 'substack');

/** Developer profile. Lives in the footer/Contact, not in the Follow set. */
export const GITHUB = { label: 'GitHub', profileUrl: 'https://github.com/thewhyman' } as const;

export const SUBSTACK_HOME = CHANNEL_BY_ID.substack.profileUrl;
export const SUBSTACK_SUBSCRIBE_PAGE = `${SUBSTACK_HOME}subscribe`;
export const SUBSTACK_SUBSCRIBE_POST = `${SUBSTACK_HOME}api/v1/free?nojs=true`;
export const YT_CHANNEL = CHANNEL_BY_ID.youtube.profileUrl;

/** schema.org Person.sameAs: the 5 channel profiles + GitHub (mirrored in data/linkedin_public.json, guarded by a test). */
export const SAME_AS: readonly string[] = [...CHANNELS.map((c) => c.profileUrl), GITHUB.profileUrl];
