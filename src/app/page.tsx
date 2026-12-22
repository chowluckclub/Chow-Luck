import Link from 'next/link';

import { ArticleHero, ArticleTileGrid } from '@src/components/features/article';
import { Container } from '@src/components/shared/container';
import AboutUs from '@src/components/shared/home/AboutUs';
import HomeBanner from '@src/components/shared/home/Banner';
import NewsLetter from '@src/components/shared/home/NewsLetter';
import Partners from '@src/components/shared/home/Partners';
import { ComponentHomeBannerOrder, PageBlogPostOrder } from '@src/lib/__generated/sdk';
import { getContentfulContext } from '@src/lib/contentful';
import { seoToMetadata } from '@src/lib/seo';

export const revalidate = 86400;

export async function generateMetadata() {
  const { gqlClient, locale, preview } = await getContentfulContext();
  const landingPageData = await gqlClient.pageLanding({ locale, preview });
  const page = landingPageData.pageLandingCollection?.items[0];
  return seoToMetadata(page?.seoFields, '/');
}

export default async function HomePage() {
  const { gqlClient, locale, preview } = await getContentfulContext();

  const landingPageData = await gqlClient.pageLanding({ locale, preview });
  const page = landingPageData.pageLandingCollection?.items[0];

  const blogPostsData = await gqlClient.pageBlogPostCollection({
    limit: 3,
    locale,
    order: PageBlogPostOrder.PublishedDateDesc,
    where: {
      slug_not: page?.featuredBlogPost?.slug,
    },
    preview,
  });

  const homeBannerData = await gqlClient.homeBanner({
    locale,
    preview,
    order: ComponentHomeBannerOrder.SysFirstPublishedAtAsc,
  });
  const partnersCollection = await gqlClient.ourPartners({ locale, preview });

  const posts = blogPostsData.pageBlogPostCollection?.items;
  const partners = partnersCollection.pageOurPartnersCollection?.items;
  const homeBanners = homeBannerData.componentHomeBannerCollection?.items;

  if (!page?.featuredBlogPost || !posts) return null;

  return (
    <>
      <Container className="pb-12">
        <HomeBanner homeBanners={(homeBanners || []).filter(Boolean)} />
      </Container>

      <Container className="navMargin">
        <Link href={`/${page.featuredBlogPost.slug}`}>
          <ArticleHero article={page.featuredBlogPost} />
        </Link>
      </Container>

      <Container className="my-8  md:my-10 lg:my-16">
        <h2 className="mb-4 md:mb-6">Latest articles</h2>
        <ArticleTileGrid className="md:grid-cols-2 lg:grid-cols-3" articles={posts} />
      </Container>

      <Container className="flex justify-center ">
        <Link
          href={'/food'}
          className="font-medium py-4 px-7 text-lg rounded-xl overflow-hidden col-span-12 w-fit bg-[#FEAB01] text-colorWhite cursor-pointer">
          View More
        </Link>
      </Container>

      <Container className="my-8 md:my-10 lg:my-16">
        {page.aboutUs && <AboutUs content={page.aboutUs} />}
      </Container>

      <Container className="my-8 md:my-10 lg:my-16 bg-[#F7F5EC] text-center p-6 py-12">
        <NewsLetter />
      </Container>

      <Container className="my-8 md:my-10 lg:my-16">
        <Partners partners={(partners || []).filter(Boolean)} />
      </Container>
    </>
  );
}
