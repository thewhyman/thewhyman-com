import linkedinData from '../../data/linkedin_public.json';
import substackPosts from '../../data/substack_posts.json';

// The Substack feed is refetched on every build. It also carries Substack's own referral/housekeeping posts, which are
// not articles: drop them so the site only ever shows real writing.
const NON_ARTICLE = /^invite your friends|^coming soon|^thanks for reading/i;

export type Article = { title: string; date: string; description: string; url: string; image?: string };
export type PinnedPost = (typeof linkedinData.featured_posts)[number];

const norm = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

/** Selected items from his LinkedIn Featured section (read from his live profile 2026-12-27). */
const PINNED_IMAGE_VERSION = '20261227';
export const PINNED_POSTS: PinnedPost[] = linkedinData.featured_posts.map((p) => ({
  ...p,
  // The card PNGs keep their file name when regenerated: version the URL so a cached older image is never served.
  image: p.image ? `${p.image}?v=${PINNED_IMAGE_VERSION}` : p.image,
}));

const pinnedTitles = new Set(PINNED_POSTS.map((p) => norm(p.title)));

/** Anand's own articles (Substack feed, newest first), minus anything already shown in the featured row. */
export const ARTICLES: Article[] = (substackPosts as Article[])
  .filter((p) => !NON_ARTICLE.test(p.title))
  .filter((p) => !pinnedTitles.has(norm(p.title)));
