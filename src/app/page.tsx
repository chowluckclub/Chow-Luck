import Link from 'next/link';

import { ArticleTileGrid } from '@src/components/features/article';
import { CtfImage } from '@src/components/features/contentful';
import { Container } from '@src/components/shared/container';
import AboutUs from '@src/components/shared/home/AboutUs';
import NewsLetter from '@src/components/shared/home/NewsLetter';
import Partners from '@src/components/shared/home/Partners';
import { SectionHeading } from '@src/components/shared/section-heading';
import { PageBlogPostOrder } from '@src/lib/__generated/sdk';
import { rewriteCompanyContactText } from '@src/lib/companyContact';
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

  const [latestData, foodData, lifestyleData, partnersCollection] = await Promise.all([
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
  const featuredRef = page?.featuredBlogPost;
  const featured = featuredSlug
    ? (await gqlClient.pageBlogPost({ slug: featuredSlug, locale, preview })).pageBlogPostCollection
        ?.items[0] || featuredRef
    : featuredRef;

  if (!featured) return null;

  return (
    <>
      <Container className="mt-10">
        <SectionHeading title="Featured story" />
        <Link
          href={`/${featured.slug}`}
          className="group relative block min-h-[420px] overflow-hidden rounded-3xl bg-ink shadow-sm md:min-h-[520px]">
          {featured.featuredImage ? (
            <CtfImage
              nextImageProps={{
                className: 'absolute inset-0 h-full w-full object-cover',
                priority: true,
                sizes: '100vw',
              }}
              {...featured.featuredImage}
            />
          ) : null}
          <div className="relative flex min-h-[420px] flex-col justify-end px-6 py-8 md:min-h-[520px] lg:px-12 lg:py-12">
            <span className="clc-chip w-fit">
              {'blogPostType' in featured && typeof featured.blogPostType === 'string'
                ? featured.blogPostType
                : 'Featured'}
            </span>
            <h1 className="mt-4 w-fit max-w-3xl bg-brand px-3 py-2 text-3xl leading-tight text-ink md:px-4 md:py-3 md:text-5xl">
              {featured.title}
            </h1>
            {featured.shortDescription ? (
              <p className="mt-4 max-w-2xl text-cream/90">{rewriteCompanyContactText(featured.shortDescription)}</p>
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
