/**
 * Source: Anand's "[Apr 2024] Artificial Intelligence Resources" deck (the list behind thewhy.li/AI),
 * shared with UC Berkeley Executive Education cohorts.
 *
 * Rules for this file:
 *  - every url is a link that appears in the deck (slide text, image hyperlink, or the deck's
 *    "Additional Resources" notes). Nothing is invented.
 *  - titles are the deck wording; obvious deck typos are corrected to the form shown by the cover
 *    image or the link target (e.g. "Kurtzwweil" -> "Kurzweil").
 *  - Slide 7 (unverified F6S promo deals) is deliberately excluded.
 *  - ZDNet "Microsoft Machine-Learning Breakthrough..." (deck Additional Resources) is excluded: HTTP 410 Gone (verified 2026-12-26).
 *  - raixyz.bio (slide 1 "AI Tools") is excluded: it does not resolve (verified 2026-12-26).
 */

import { YT_CHANNEL } from '@/data/channels';

export type AiLink = { label: string; url: string };

export type AiResource = {
  title: string;
  kind: string; // Book, Course, Video, TED Talk, ...
  by?: string; // author / speaker / channel when the deck, cover or link shows it
  note?: string; // the deck's own note, verbatim
  url?: string; // absent = the deck gave no link (shown as plain text)
  unavailable?: boolean; // original link is currently dead; entry is kept
  more?: AiLink[]; // additional deck links for the same item
  image?: string; // vendored local image (book cover verified against the title, or a branded card). Missing = harvested thumb or kind tile
};

export type AiCategory = {
  id: string;
  title: string;
  blurb?: string;
  items: AiResource[];
};

const T = 'https://www.thriftbooks.com/w/';

export const AI_CATEGORIES: AiCategory[] = [
  {
    id: 'start-here',
    title: 'Start Here',
    blurb: 'The community and the guided path.',
    items: [
      { title: 'LinkedIn AI Group: For ALL', kind: 'Community', url: 'https://www.linkedin.com/groups/14077280/' },
      {
        title: 'Introduction to AI/ML on Google Cloud (My favorite)',
        kind: 'Course',
        note: 'For Generalists. Hands-on learning (no coding needed).',
        url: 'https://www.cloudskillsboost.google/paths/31/course_templates/593',
      },
      {
        title: 'Learn Prompting',
        kind: 'Course',
        note: 'MUST DO: Future is all about prompting. Tune your AI models with right prompts',
        url: 'http://learnprompting.org',
      },
    ],
  },
  {
    id: 'courses',
    title: 'Hands-On Courses (Free)',
    blurb: 'Hands-On Courses FREE · Hands-On Courses (MUST DO)',
    items: [
      {
        title: 'Beginner: Introduction to Generative AI Learning Path',
        kind: 'Course',
        note: 'For Generalists. Get an overview of AI field',
        url: 'https://www.cloudskillsboost.google/paths/118',
      },
      {
        title: 'Intermediate: Gemini for Google Cloud Learning Path',
        kind: 'Course',
        note: 'Field specific: Use of Gemini on different fields (Not necessary)',
        url: 'https://www.cloudskillsboost.google/paths/236',
      },
      {
        title: 'Advanced: Generative AI for Developers Learning Path',
        kind: 'Course',
        note: 'For AI/ML developers',
        url: 'https://www.cloudskillsboost.google/paths/183',
      },
    ],
  },
  {
    id: 'books',
    title: 'Books',
    blurb: 'We All Are Going To Be OK - if we do our part well!',
    items: [
      { title: '21 Lessons for the 21st Century', kind: 'Book', image: '/ai/covers/21-lessons-for-the-21st-century.jpg', by: 'Yuval Noah Harari', url: `${T}21-lessons-for-the-21st-century_yuval-noah-harari/18874265/` },
      { title: 'Solve for Happy: Engineering Your Path to Joy', kind: 'Book', image: '/ai/covers/solve-for-happy.jpg', by: 'Mo Gawdat', url: `${T}solve-for-happy-engineering-your-path-to-joy_mo-gawdat/11649698/` },
      { title: 'The Singularity Is Nearer', kind: 'Book', image: '/ai/covers/the-singularity-is-nearer.jpg', by: 'Ray Kurzweil', url: `${T}the-singularity-is-nearer_ray-kurzweil/38316446/` },
      { title: 'Who Moved My Cheese?', kind: 'Book', image: '/ai/covers/who-moved-my-cheese.jpg', by: 'Spencer Johnson, M.D.', url: `${T}who-moved-my-cheese-an-a-mazing-way-to-deal-with-change-in-your-work-and-in-your-life_spencer-johnson/251648/` },
      { title: 'The Present', kind: 'Book', image: '/ai/covers/the-present.jpg', by: 'Spencer Johnson', url: `${T}the-present--the-secret-to-enjoying-your-work-and-life-now-by-spencer-johnson/246022/` },
      { title: 'The Almanack of Naval Ravikant', kind: 'Book', image: '/ai/covers/the-almanack-of-naval-ravikant.jpg', by: 'Naval Ravikant, with Eric Jorgenson', url: `${T}the-almanack-of-naval-ravikant-a-guide-to-wealth-and-happiness/26886788/` },
      { title: 'Start with Why', kind: 'Book', image: '/ai/covers/start-with-why.jpg', by: 'Simon Sinek', url: `${T}start-with-why-how-great-leaders-inspire-everyone-to-take-action_simon-sinek/256446/` },
      { title: 'Exponential Organizations 2.0', kind: 'Book', by: 'Salim Ismail, Peter H. Diamandis, Michael S. Malone', url: `${T}exponential-organizations-20-the-new-playbook-for-10x-growth-and-impact/50246325/` },
      {
        title: 'Neural Networks and Deep Learning',
        kind: 'Online book',
        by: 'Michael Nielsen',
        note: 'Reference for extra learning only - Not required for the class',
        url: 'http://neuralnetworksanddeeplearning.com/',
      },
    ],
  },
  {
    id: 'articles',
    title: 'Articles & Reports',
    items: [
      { title: 'The Road to Superintelligence', kind: 'Blog post', by: 'Wait But Why', url: 'https://waitbutwhy.com/2015/01/artificial-intelligence-revolution-1.html' },
      {
        title: 'Future of Jobs Report: OpenAI: Labor Market Impact Potential of AI',
        kind: 'Report',
        url: 'https://thewhyman.link/AIJobsImpact',
      },
      { title: 'Supervised vs Unsupervised vs Reinforcement Learning', kind: 'Article', url: 'https://www.aitude.com/supervised-vs-unsupervised-vs-reinforcement/' },
      { title: 'The Machine Learning Race Is Really a Data Race', kind: 'Article', by: 'MIT Sloan Management Review', url: 'https://sloanreview.mit.edu/article/the-machine-learning-race-is-really-a-data-race/' },
      { title: 'The Future of AI Will Be About Less Data, Not More', kind: 'Article', by: 'Harvard Business Review', url: 'https://hbr.org/2019/01/the-future-of-ai-will-be-about-less-data-not-more' },
      { title: 'How AI Is Changing Photography', kind: 'Article', by: 'The Verge', url: 'https://www.theverge.com/2019/1/31/18203363/ai-artificial-intelligence-photography-google-photos-apple-huawei' },
      { title: 'AI Bar System Ignores Jerks Who Cut in Line for Drinks', kind: 'Article', by: 'Engadget', url: 'https://www.engadget.com/2019/08/01/ai-bar-system-makes-sure-patrons-are-served-in-the-right-order/' },
      { title: "Microsoft Machine-Learning Breakthrough: Get Ready for 'Significantly' Better AI Translators", kind: 'Article', by: 'ZDNet', unavailable: true, url: 'https://www.zdnet.com/google-amp/article/microsoft-machine-learning-breakthrough-get-ready-for-significantly-better-ai-translators/' },
      { title: "The World's Biggest Spice Company Is Using AI to Find New Flavors", kind: 'Article', by: 'CNN', url: 'https://edition.cnn.com/2019/02/04/tech/ai-mccormick-seasoning/index.html' },
    ],
  },
  {
    id: 'videos',
    title: 'Videos & Interviews',
    items: [
      { title: 'Yuval Noah Harari - CBS 60 Minutes', kind: 'Video', by: 'Yuval Noah Harari', url: 'https://www.cbsnews.com/video/yuval-noah-harari-sapiens-60-minutes-video-2021-10-31/' },
      { title: 'Artificial Intelligence: Last Week Tonight with John Oliver (HBO)', kind: 'Video', by: 'John Oliver', url: 'https://www.youtube.com/watch?v=Sqa8Zo2XWc4' },
      {
        title: 'The Rise of AI Artificial Intelligence',
        kind: 'Video',
        note: 'Also listed in the deck as "AI: Canada" — CNBC Report. Fathers of AI talk and their views',
        url: 'https://www.bloomberg.com/news/videos/2018-05-23/hello-world-canada-the-rise-of-ai-video',
      },
      { title: 'The 3 Year AI Reset: How To Get Ahead While Others Lose Their Jobs (Prepare Now)', kind: 'Video', url: 'https://www.youtube.com/watch?v=Se91Pn3xxSs' },
      { title: 'Full interview: "Godfather of artificial intelligence" talks impact and potential of AI', kind: 'Video', by: 'CBS Mornings', url: 'https://www.youtube.com/watch?v=qpoRO378qRY' },
      { title: 'EMERGENCY EPISODE: Ex-Google Officer Finally Speaks Out On The Dangers Of AI! - Mo Gawdat', kind: 'Podcast episode', by: 'Mo Gawdat · The Diary Of A CEO', url: 'https://www.youtube.com/watch?v=bk-nQ7HF6k4' },
      { title: 'How to Create a Mind', kind: 'Video', by: 'Ray Kurzweil · Talks at Google', url: 'https://www.youtube.com/watch?v=zihTWh5i2C4' },
    ],
  },
  {
    id: 'ted',
    title: 'TED Talks',
    items: [
      { title: 'Generative Design', kind: 'TED Talk', by: 'Maurice Conti', url: 'https://www.ted.com/talks/maurice_conti_the_incredible_inventions_of_intuitive_ai' },
      { title: 'Humans and AI', kind: 'TED Talk', by: 'Kai-Fu Lee', url: 'https://www.ted.com/talks/kai_fu_lee_how_ai_can_save_our_humanity?rid=gcQG6C2DCgIH' },
      { title: 'Dangers of Facial Recognition', kind: 'TED Talk', by: 'Kade Crockford', url: 'https://www.ted.com/talks/kade_crockford_what_you_need_to_know_about_face_surveillance' },
      { title: 'Bias - Facial Recognition', kind: 'TED Talk', by: 'Joy Buolamwini', url: 'https://www.ted.com/talks/joy_buolamwini_how_i_m_fighting_bias_in_algorithms' },
      { title: "We're Building a Dystopia Just to Make People Click on Ads", kind: 'TED Talk', by: 'Zeynep Tufekci', note: 'Targeted Marketing', url: 'https://www.youtube.com/watch?v=iFTWM7HV2UI' },
    ],
  },
  {
    id: 'watch',
    title: 'Movies & TV Series',
    blurb: 'Fun Learning Resources',
    items: [
      {
        title: 'Animatrix (Prequel to Matrix: Animation Movie)',
        kind: 'Movie',
        note: 'Helps you understand how we went from Humans to Matrix. MUST WATCH.',
        url: 'https://en.wikipedia.org/wiki/The_Animatrix',
        more: [{ label: 'Watch on YouTube', url: 'https://www.youtube.com/watch?v=p3E8w9919Rg' }],
      },
      {
        title: 'Black Mirror (My Favorite Series of all time)',
        kind: 'TV series',
        note: 'Long term impact of new technologies - (Be Right Back, Metal Head, San Junipero, Men Against Fire)',
        url: 'https://www.netflix.com/watch/80131570',
      },
      { title: 'The Social Dilemma', kind: 'Documentary', note: 'Must watch documentary on how we are being manipulated in AI/ML world', url: 'https://www.netflix.com/title/81254224' },
      { title: 'Humans (Netflix)', kind: 'TV series', note: 'Ethical issues, should robots be treated as humans?', url: 'https://www.imdb.com/title/tt4122068/' },
      { title: 'West World (HBO)', kind: 'TV series', note: 'Should the robots be treated as humans - father of AI Rich Sutton thinks so', url: 'https://www.imdb.com/title/tt9159860/?ref_=fn_al_tt_1' },
    ],
  },
  {
    id: 'tools',
    title: 'AI Tools',
    items: [
      { title: 'SiderAI', kind: 'AI tool', note: 'Listed in the deck without a link.' },
      { title: 'Raixyz.bio', kind: 'AI tool', note: 'Checkout Raixyz.bio', unavailable: true, url: 'http://raixyz.bio' },
    ],
  },
  {
    id: 'youtube',
    title: 'YouTube: Why / What / How Playlists',
    blurb: 'The Why Man on YouTube keeps playlists for each topic. Verified against the channel: the AI topic has one playlist; separate AI WHY / HOW / WHAT playlists were not found.',
    items: [
      { title: 'The Why Man (@thewhyman007)', kind: 'YouTube channel', note: 'Subscribe for the Why / What / How playlists on every topic.', url: YT_CHANNEL },
      { title: 'Artificial Intelligence: Must Watch', kind: 'YouTube playlist', by: 'The Why Man', image: '/ai/playlist-ai.png', url: 'https://www.youtube.com/playlist?list=PLlZOlowYsk_LBE8t7BNeQgIABsxK4fmnF' },
    ],
  },
  {
    id: 'follow',
    title: 'People & Channels to Follow',
    items: [
      { title: 'Mo Gawdat (Ex-Google)', kind: 'Person', note: 'People to Follow', url: 'https://www.mogawdat.com/' },
      {
        title: 'Two Minute Papers',
        kind: 'YouTube channel',
        note: 'MUST Subscribe. Latest AI advances in 2 minutes',
        url: 'https://www.youtube.com/user/keeroyz/videos',
        more: [{ label: 'Channel page', url: 'https://www.youtube.com/channel/UCbfYPyITQ-7l4upoX8nvctg' }],
      },
    ],
  },
  {
    id: 'jobs',
    title: 'Future Jobs: Securing an AI Security Job',
    blurb:
      'Security may be the only field (other than Life Sciences) where jobs will grow post-AI. Every tech advancement (AI, Blockchain, BioMedical) needs better security as bad actors try to be ahead of technology! New AI security threats will emerge and you will use AI Security to defend it.',
    items: [
      { title: 'Securing an AI Security Job — contains why, what and how', kind: 'Guide', url: 'https://thewhyman.link/Security' },
    ],
  },
  {
    id: 'act-now',
    title: 'ACT NOW: Sign Petition',
    items: [
      { title: 'Business Insider article', kind: 'Article', by: 'Business Insider', url: 'https://www.businessinsider.com/elon-musk-ai-pause-openai-gpt4-powerful-development-2023-3' },
      { title: 'Open letter', kind: 'Open letter', by: 'Future of Life Institute', url: 'https://futureoflife.org/open-letter/pause-giant-ai-experiments/' },
    ],
  },
];

export const AI_HERO = {
  headline: 'Artificial Intelligence Resources',
  sub: 'Shared with 1,500+ Fortune 500 Executives at UC Berkeley Executive Education',
  tagline: '(Will be Updating Regularly - Check Frequently)',
};

export function allAiUrls(): string[] {
  const urls: string[] = [];
  for (const c of AI_CATEGORIES) for (const i of c.items) { if (i.url) urls.push(i.url); for (const m of i.more ?? []) urls.push(m.url); }
  return urls;
}
