import { notFound } from 'next/navigation';

import { client } from '@src/lib/client';
import { GalleryOrder } from '@src/lib/__generated/sdk';
import { getContentfulContext } from '@src/lib/contentful';
import { DEFAULT_LOCALE } from '@src/lib/constants';
import { seoToMetadata } from '@src/lib/seo';

import GalleryDetail from './GalleryDetail';

export const revalidate = 86400;

export async function generateStaticParams() {
  const data = await client.galleryCollection({
    locale: DEFAULT_LOCALE,
    limit: 10,
    order: [GalleryOrder.SysPublishedAtDesc],
  });

  return (
    data.galleryCollection?.items
      .filter(gallery => gallery?.slug)
      .map(gallery => ({ slug: gallery!.slug as string })) || []
  );
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { gqlClient, locale, preview } = await getContentfulContext();
  const landingPageData = await gqlClient.pageLanding({ locale, preview });
  const page = landingPageData.pageLandingCollection?.items[0];
  return seoToMetadata(page?.seoFields, `/gallery/${slug}`);
}

export default async function GallerySlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { gqlClient, locale, preview } = await getContentfulContext();
  const galleryPageData = await gqlClient.pageGallery({ slug, locale, preview });
  const gallery = galleryPageData.galleryCollection?.items[0];

  if (!gallery) {
    notFound();
  }

  return <GalleryDetail gallery={gallery} />;
}
