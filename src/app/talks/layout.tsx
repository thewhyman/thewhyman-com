import { pageMetadata } from '@/lib/seo';
import { TALKS_PAGE } from './pageMeta';

// Metadata only. The /talks CollectionPage JSON-LD lives in page.tsx so the talk detail pages (also under this layout)
// carry just their own page node.
export const metadata = pageMetadata(TALKS_PAGE);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
