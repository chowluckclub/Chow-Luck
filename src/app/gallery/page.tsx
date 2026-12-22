import { notFound } from 'next/navigation';

import { GalleryOrder } from '@src/lib/__generated/sdk';
import { getContentfulContext } from '@src/lib/contentful';
import { seoToMetadata } from '@src/lib/seo';

import GalleryIndex from './GalleryIndex';

export const revalidate = 86400;

export async function generateMetadata() {
  const { gqlClient, locale, preview } = await getContentfulContext();
  const landingPageData = await gqlClient.pageLanding({ locale, preview });
  const page = landingPageData.pageLandingCollection?.items[0];
  return seoToMetadata(page?.seoFields, '/gallery');
}

export default async function GalleryPage() {
  const { gqlClient, locale, preview } = await getContentfulContext();
  const landingPageData = await gqlClient.pageLanding({ locale, preview });
  const page = landingPageData.pageLandingCollection?.items[0];
  const galleryData = await gqlClient.galleryCollection({
    locale,
    preview,
    order: [GalleryOrder.OrderDesc],
  });
  const gallery = galleryData.galleryCollection?.items || [];

  if (!page) {
    notFound();
  }

  return <GalleryIndex gallery={gallery} />;
}
