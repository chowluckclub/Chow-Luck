import Link from 'next/link';

import { ArticleTileGrid } from '@src/components/features/article';
import { CtfImage } from '@src/components/features/contentful';
import { Container } from '@src/components/shared/container';
import AboutUs from '@src/components/shared/home/AboutUs';
import HomeBanner from '@src/components/shared/home/Banner';
import NewsLetter from '@src/components/shared/home/NewsLetter';
import Partners from '@src/components/shared/home/Partners';
import { SectionHeading } from '@src/components/shared/section-heading';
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
  const featuredSlug = page?.featuredBlogPost?.slug;

  const [latestData, foodData, lifestyleData, homeBannerData, partnersCollection] = await Promise.all([
    gqlClient.pageBlogPostCollection({
      limit: 7,
      locale,
      order: PageBlogPostOrder.PublishedDateDesc,
      where: { slug_not: featuredSlug },
      preview,
    }),
    gqlClient.pageBlogPostCollection({
      limit: 9,
      locale,
      order: PageBlogPostOrder.PublishedDateDesc,
      where: { blogPostType: 'food', slug_not: featuredSlug },
      preview,
    }),
    gqlClient.pageBlogPostCollection({
      limit: 9,
      locale,
      order: PageBlogPostOrder.PublishedDateDesc,
      where: { blogPostType_not: 'food', slug_not: featuredSlug },
      preview,
    }),
    gqlClient.homeBanner({
      locale,
      preview,
      order: ComponentHomeBannerOrder.SysFirstPublishedAtAsc,
    }),
    gqlClient.ourPartners({ locale, preview }),
  ]);

  const latestPosts = (latestData.pageBlogPostCollection?.items || []).filter(Boolean).slice(0, 6);
  const latestSlugs = new Set(latestPosts.map(post => post.slug));
  const foodPosts = (foodData.pageBlogPostCollection?.items || [])
    .filter(Boolean)
    .filter(post => !latestSlugs.has(post.slug))
    .slice(0, 3);
  const lifestylePosts = (lifestyleData.pageBlogPostCollection?.items || [])
    .filter(Boolean)
    .filter(post => !latestSlugs.has(post.slug))
    .slice(0, 3);
  const partners = partnersCollection.pageOurPartnersCollection?.items;
  const homeBanners = homeBannerData.componentHomeBannerCollection?.items;
  const featuredRef = page?.featuredBlogPost;
  const featured = featuredSlug
    ? (await gqlClient.pageBlogPost({ slug: featuredSlug, locale, preview })).pageBlogPostCollection
        ?.items[0] || featuredRef
    : featuredRef;

  if (!featured) return null;

  return (
    <>
      <Container className="pt-6">
        <HomeBanner homeBanners={(homeBanners || []).filter(Boolean)} />
      </Container>

      <Container className="mt-10">
        <SectionHeading title="Featured story" />
        <Link href={`/${featured.slug}`} className="group grid overflow-hidden rounded-3xl bg-white shadow-sm lg:grid-cols-2">
          <div className="bg-gray200">
            {featured.featuredImage ? (
              <CtfImage
                nextImageProps={{
                  className: 'h-full min-h-[240px] w-full object-cover lg:min-h-[420px]',
                  priority: true,
                }}
                {...featured.featuredImage}
              />
            ) : null}
          </div>
          <div className="flex flex-col justify-center px-6 py-8 lg:px-12">
            <span className="clc-chip w-fit">
              {'blogPostType' in featured && typeof featured.blogPostType === 'string'
                ? featured.blogPostType
                : 'Featured'}
            </span>
            <h1 className="mt-4 text-3xl md:text-4xl group-hover:text-cocoa">{featured.title}</h1>
            {featured.shortDescription ? (
              <p className="mt-4 text-gray600">{featured.shortDescription}</p>
            ) : null}
            <span className="clc-btn mt-6 w-fit">Read the story</span>
          </div>
        </Link>
      </Container>

      <Container className="mt-14">
        <SectionHeading title="Latest stories" href="/food" linkLabel="View all" />
        <ArticleTileGrid articles={latestPosts} />
      </Container>

      {foodPosts.length ? (
        <Container className="mt-14">
          <SectionHeading title="Food" href="/food" />
          <ArticleTileGrid articles={foodPosts} />
        </Container>
      ) : null}

      {lifestylePosts.length ? (
        <Container className="mt-14">
          <SectionHeading title="Lifestyle" href="/lifestyle" />
          <ArticleTileGrid articles={lifestylePosts} />
        </Container>
      ) : null}

      <Container className="mt-14">
        {page?.aboutUs && <AboutUs content={page.aboutUs} />}
      </Container>

      <Container className="mt-14 scroll-mt-28" id="newsletter">
        <div className="rounded-3xl bg-white px-6 py-12 text-center shadow-sm">
          <NewsLetter />
        </div>
      </Container>

      <Container className="my-14">
        <Partners partners={(partners || []).filter(Boolean)} />
      </Container>
    </>
  );
}
