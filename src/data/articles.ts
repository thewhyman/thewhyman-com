import linkedinData from '../../data/linkedin_public.json';
import substackPosts from '../../data/substack_posts.json';

// The Substack feed is refetched on every build. It also carries Substack's own referral/housekeeping posts, which are
// not articles: drop them so the site only ever shows real writing.
const NON_ARTICLE = /^invite your friends|^coming soon|^thanks for reading/i;

export type Article = { title: string; date: string; description: string; url: string; image?: string };
export type PinnedPost = (typeof linkedinData.featured_posts)[number];

/** Anand's own articles (Substack feed, newest first). */
export const ARTICLES: Article[] = (substackPosts as Article[]).filter((p) => !NON_ARTICLE.test(p.title));

/** His pinned LinkedIn posts. */
export const PINNED_POSTS: PinnedPost[] = linkedinData.featured_posts;
