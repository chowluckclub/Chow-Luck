import { CtfRichText } from '@src/components/features/contentful';
import { LegalContainer, LegalTitle } from '@src/components/shared/legal-shell';
import { getContentfulContext } from '@src/lib/contentful';
import { seoToMetadata } from '@src/lib/seo';
import { notFound } from 'next/navigation';

export const revalidate = 86400;

export async function generateMetadata() {
  const { gqlClient, locale, preview } = await getContentfulContext();
  const landingPageData = await gqlClient.pageLanding({ locale, preview });
  const page = landingPageData.pageLandingCollection?.items[0];
  return seoToMetadata(page?.seoFields, '/about');
}

export default async function AboutPage() {
  const { gqlClient, locale, preview } = await getContentfulContext();
  const landingPageData = await gqlClient.pageLanding({ locale, preview });
  const page = landingPageData.pageLandingCollection?.items[0];

  if (!page?.aboutUs?.description?.json) {
    notFound();
  }

  return (
    <LegalContainer className="navMargin mt-8">
      <LegalTitle>About Us</LegalTitle>
      <CtfRichText json={page.aboutUs.description.json} links={page.aboutUs.description?.links} />
    </LegalContainer>
  );
}
