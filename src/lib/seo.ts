import type { Metadata } from 'next';

import { SeoFieldsFragment } from '@src/lib/__generated/sdk';
import { rewriteCompanyContactText } from '@src/lib/companyContact';

export function seoToMetadata(seo?: SeoFieldsFragment | null, path = '/'): Metadata {
  if (!seo) {
    return {};
  }

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
  const url = seo.canonicalUrl || new URL(path, baseUrl).toString();
  const images =
    seo.shareImagesCollection?.items
      ?.filter(Boolean)
      .map(item => ({
        url: item?.url || '',
        width: item?.width || undefined,
        height: item?.height || undefined,
        alt: item?.description || '',
        type: item?.contentType || undefined,
      })) || [];

  const description = seo.pageDescription ? rewriteCompanyContactText(seo.pageDescription) : undefined;

  return {
    title: seo.pageTitle || undefined,
    description,
    alternates: {
      canonical: url,
    },
    robots: {
      index: !seo.noindex,
      follow: !seo.nofollow,
    },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url,
      title: seo.pageTitle || undefined,
      description,
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.pageTitle || undefined,
      description,
    },
  };
}
