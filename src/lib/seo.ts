import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/structuredData';

/** One metadata shape for every public page: canonical, Open Graph, Twitter card, shared site name + default card. */
export function pageMetadata({
  title,
  description,
  path,
  image = '/og.png',
  imageAlt,
  type = 'website',
}: { title: string; description: string; path: string; image?: string; imageAlt?: string; type?: 'website' | 'article' }): Metadata {
  const url = `${SITE_URL}${path === '/' ? '' : path}`;
  const img = image.startsWith('http') ? image : `${SITE_URL}${image}`;
  return {
    title,
    description,
    alternates: { canonical: path === '/' ? `${SITE_URL}/` : url },
    openGraph: { title, description, url, siteName: 'The Why Man', type, images: [{ url: img, width: 1200, height: 630, alt: imageAlt ?? title }] },
    twitter: { card: 'summary_large_image', title, description, images: [img] },
  };
}
