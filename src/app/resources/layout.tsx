import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';
import { pageSchema } from '@/lib/structuredData';

const PAGE = {
  title: 'Explore | The Why Man',
  description: 'Writing & Talks (articles and talks) and the separate AI and Crypto Guides, from The Why Man.',
  path: '/resources',
  image: '/resources/og.png',
  imageAlt: 'Explore The Why Man',
};

export const metadata = pageMetadata(PAGE);

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={pageSchema({ ...PAGE, type: 'CollectionPage' })} />
      {children}
    </>
  );
}
