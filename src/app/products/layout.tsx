import JsonLd from '@/components/JsonLd';
import { pageMetadata } from '@/lib/seo';
import { pageSchema } from '@/lib/structuredData';

const PAGE = {
  title: 'Products | The Why Man',
  description: 'ExponentialOS and open source by The Why Man: Co-Dialectic, xHumanOS, xTeamOS and xos.name, plus the source code on GitHub.',
  path: '/products',
  image: '/products/og.png',
  imageAlt: 'Products by The Why Man: ExponentialOS and open source',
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
