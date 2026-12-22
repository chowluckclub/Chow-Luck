import Link from 'next/link';
import { notFound } from 'next/navigation';

import { ArticleContent, ArticleHero, ArticleTileGrid } from '@src/components/features/article';
import ArticleSocialShare from '@src/components/features/article/ArticleSocialShare';
import { CtfImage } from '@src/components/features/contentful';
import { Container } from '@src/components/shared/container';
import { PageBlogPostOrder } from '@src/lib/__generated/sdk';
import { client } from '@src/lib/client';
import { getContentfulContext } from '@src/lib/contentful';
import { DEFAULT_LOCALE } from '@src/lib/constants';
import { seoToMetadata } from '@src/lib/seo';

export const revalidate = 86400;

export async function generateStaticParams() {
  const data = await client.pageBlogPostCollection({
    locale: DEFAULT_LOCALE,
    limit: 10,
    order: [PageBlogPostOrder.PublishedDateDesc],
  });

  return (
    data.pageBlogPostCollection?.items
      .filter(blogPost => blogPost?.slug)
      .map(blogPost => ({ slug: blogPost!.slug as string })) || []
  );
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { gqlClient, locale, preview } = await getContentfulContext();
  const blogPageData = await gqlClient.pageBlogPost({ slug, locale, preview });
  const blogPost = blogPageData.pageBlogPostCollection?.items[0];
  return seoToMetadata(blogPost?.seoFields, `/${slug}`);
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { gqlClient, locale, preview } = await getContentfulContext();

  const [blogPageData, landingPageData, advertisementPageData] = await Promise.all([
    gqlClient.pageBlogPost({ slug, locale, preview }),
    gqlClient.pageLanding({ locale, preview }),
    gqlClient.pageAdvertisement({ locale, preview }),
  ]);

  const blogPost = blogPageData.pageBlogPostCollection?.items[0];
  const landingPage = landingPageData.pageLandingCollection?.items[0];
  const advertisement = advertisementPageData.componentAdvertisementCollection?.items.length
    ? advertisementPageData.componentAdvertisementCollection?.items[0]
    : null;
  const relatedPosts = blogPost?.relatedBlogPostsCollection?.items;
  const isFeatured = landingPage?.featuredBlogPost?.slug === blogPost?.slug;

  if (!blogPost || !relatedPosts) {
    notFound();
  }

  return (
    <>
      <Container className="pt-8">
        <ArticleHero article={blogPost} isFeatured={isFeatured} isReversedLayout={true} />
      </Container>
      <Container className="mt-8 max-w-8xl">
        <div className="relative flex justify-between flex-col xl:flex-row gap-y-4 xl:gap-y-0 gap-x-0 xl:gap-x-3">
          <div className="mx-auto max-w-4xl">
            <ArticleContent article={blogPost} />
            <div className="mt-6">
              <ArticleSocialShare title={blogPost.title || ''} slug={blogPost.slug || ''} />
            </div>
          </div>
          {advertisement && (
            <div className="mx-auto max-w-4xl xl:max-w-full sticky top-44 h-fit w-[300px]">
              <Link
                href={advertisement.redirectUrl ? advertisement.redirectUrl : ''}
                target={advertisement.redirectUrl ? '_blank' : '_self'}>
                <CtfImage nextImageProps={{ className: 'w-full' }} {...advertisement.image} />
              </Link>
            </div>
          )}
        </div>
      </Container>
      {relatedPosts.length ? (
        <Container className="my-8 max-w-5xl">
          <h2 className="mb-4 uppercase md:mb-6">Related articles</h2>
          <ArticleTileGrid className="md:grid-cols-2" articles={relatedPosts} />
        </Container>
      ) : null}
    </>
  );
}
