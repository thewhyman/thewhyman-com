import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';
import { HUB_IMAGE_VERSION } from '@/data/hubs';
import { pageSchema } from '@/lib/structuredData';

const PAGE = {
  title: 'Articles | The Why Man',
  description: "Anand Vallamsetla's articles and featured posts on agentic harnesses, evaluation architecture, applied AI and the future of work.",
  path: '/articles',
  image: `/articles/og.png?v=${HUB_IMAGE_VERSION}`,
  imageAlt: 'Articles by The Why Man',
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
