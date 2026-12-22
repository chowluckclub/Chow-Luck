import Link from 'next/link';
import { notFound } from 'next/navigation';

import { ArticleTileGrid } from '@src/components/features/article';
import NoData from '@src/components/features/noData';
import { Container } from '@src/components/shared/container';
import { PageHeader } from '@src/components/shared/page-header';
import { PageBlogPostOrder } from '@src/lib/__generated/sdk';
import { getContentfulContext } from '@src/lib/contentful';
import { seoToMetadata } from '@src/lib/seo';

export const revalidate = 86400;

export async function generateMetadata() {
  const { gqlClient, locale, preview } = await getContentfulContext();
  const landingPageData = await gqlClient.pageLanding({ locale, preview });
  const page = landingPageData.pageLandingCollection?.items[0];
  return seoToMetadata(page?.seoFields, '/lifestyle');
}

export default async function LifestylePage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page: pageParam } = await searchParams;
  const { gqlClient, locale, preview } = await getContentfulContext();
  const landingPageData = await gqlClient.pageLanding({ locale, preview });
  const page = landingPageData.pageLandingCollection?.items[0];

  const blogPostsData = await gqlClient.pageBlogPostCollection({
    limit: 100,
    locale,
    order: PageBlogPostOrder.PublishedDateDesc,
    where: {
      blogPostType_not: 'food',
      slug_not: page?.featuredBlogPost?.slug,
    },
    preview,
  });

  const allPosts = blogPostsData.pageBlogPostCollection?.items || [];

  if (!page) {
    notFound();
  }

  const postsPerPage = 50;
  const currentPage = pageParam ? Number(pageParam) : 1;
  const startIndex = (currentPage - 1) * postsPerPage;
  const posts = allPosts.slice(startIndex, startIndex + postsPerPage);
  const totalPages = Math.ceil(allPosts.length / postsPerPage);
  const totalPosts = allPosts.length;

  return (
    <>
      <Container className="pt-10">
        <PageHeader
          eyebrow="Stories"
          title="Lifestyle"
          description={`${totalPosts} local stories beyond the plate.`}
        />
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/food" className="clc-btn-dark">
            Food
          </Link>
          <Link href="/lifestyle" className="clc-btn">
            Lifestyle
          </Link>
        </div>
      </Container>
      <Container className="my-10 md:mb-16">
        {posts.length === 0 && <NoData text="There is no lifestyle post found" />}
        <ArticleTileGrid articles={posts} />

        {totalPages > 1 && (
          <div className="mt-10 flex justify-center gap-2">
            {currentPage > 1 && (
              <Link href={`/lifestyle?page=${currentPage - 1}`} className="clc-btn-dark">
                Previous
              </Link>
            )}
            <span className="px-4 py-2 text-sm text-gray600">
              Page {currentPage} of {totalPages}
            </span>
            {currentPage < totalPages && (
              <Link href={`/lifestyle?page=${currentPage + 1}`} className="clc-btn">
                Next
              </Link>
            )}
          </div>
        )}
      </Container>
    </>
  );
}
