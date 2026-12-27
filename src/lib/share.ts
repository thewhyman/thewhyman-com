import { SITE_ORIGIN } from '@/data/channels';

/** Canonical public URL for a pathname: always the thewhyman.com origin, no query/hash, no trailing slash (except root). */
export function canonicalUrl(pathname: string): string {
  let p = (pathname || '/').split('?')[0].split('#')[0];
  p = p.replace(/\/index\.html$/, '/');
  if (!p.startsWith('/')) p = `/${p}`;
  if (p.length > 1) p = p.replace(/\/+$/, '');
  return p === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${p}`;
}

export type ShareLinks = { linkedin: string; x: string; whatsapp: string; email: string; text: string; subject: string };

export function buildShareLinks(url: string, title: string): ShareLinks {
  const clean = (title || 'The Why Man').replace(/\s+/g, ' ').trim();
  const text = `Worth a look: ${clean}`;
  const subject = `Thought you'd like this: ${clean}`;
  const body = `Hi,\n\nI came across this on thewhyman.com and thought of you:\n\n${clean}\n${url}\n\nEnjoy!`;
  const u = encodeURIComponent(url);
  return {
    text,
    subject,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`,
    x: `https://x.com/intent/post?text=${encodeURIComponent(text)}&url=${u}`,
    whatsapp: `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`,
    email: `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
  };
}
