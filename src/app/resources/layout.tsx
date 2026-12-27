import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';
import { pageSchema } from '@/lib/structuredData';

const PAGE = {
  title: 'Resources | The Why Man',
  description: 'Writing, open source, talks, AI and crypto resources from The Why Man: agentic harnesses, evaluation architecture, applied AI and blockchain.',
  path: '/resources',
  image: '/resources/og.png',
  imageAlt: 'Resources from The Why Man',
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
