import { notFound } from 'next/navigation';
import { talks, getTalkBySlug } from '@/data/talks';
import TalkPageContent from './TalkPageContent';
import JsonLd from '@/components/JsonLd';
import { pageSchema } from '@/lib/structuredData';
import { pageMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return talks.map((talk) => ({ slug: talk.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const talk = getTalkBySlug(slug);
  if (!talk) return {};
  return pageMetadata({
    title: `${talk.title} | The Why Man`,
    description: talk.description,
    path: `/talks/${talk.slug}`,
    image: `/talks/${talk.slug}.png`,
    imageAlt: talk.title,
  });
}

export default async function TalkPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const talk = getTalkBySlug(slug);

  if (!talk) {
    notFound();
  }

  return (
    <>
      <JsonLd data={pageSchema({ title: `${talk.title} | The Why Man`, description: talk.description, path: `/talks/${talk.slug}` })} />
      <TalkPageContent talk={talk} />
    </>
  );
}
