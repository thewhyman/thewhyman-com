import JsonLd from '@/components/JsonLd';
import { pageSchema } from '@/lib/structuredData';
import { TALKS_PAGE } from './pageMeta';
import TalksIndexContent from './TalksIndexContent';

export default function TalksPage() {
  return (
    <>
      <JsonLd data={pageSchema({ ...TALKS_PAGE, type: 'CollectionPage' })} />
      <TalksIndexContent />
    </>
  );
}
