import Link from 'next/link';
import { notFound } from 'next/navigation';

import { ArticleTileGrid } from '@src/components/features/article';
import NoData from '@src/components/features/noData';
import { Container } from '@src/components/shared/container';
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
      <Container className="navMargin flex flex-col items-center">
        <h1>Lifestyle</h1>
        <p>{totalPosts} results</p>
      </Container>
      <Container className="my-8 md:mb-10 lg:mb-16">
        {posts.length === 0 && <NoData text="There is no lifestyle post found" />}
        <ArticleTileGrid className="md:grid-cols-2 lg:grid-cols-3" articles={posts} />

        {totalPages > 1 && (
          <div className="flex justify-center mt-8 gap-2">
            {currentPage > 1 && (
              <Link
                href={`/lifestyle?page=${currentPage - 1}`}
                className="px-4 py-2 border rounded hover:bg-gray-100">
                Previous
              </Link>
            )}
            <span className="px-4 py-2">
              Page {currentPage} of {totalPages}
            </span>
            {currentPage < totalPages && (
              <Link
                href={`/lifestyle?page=${currentPage + 1}`}
                className="px-4 py-2 border rounded hover:bg-gray-100">
                Next
              </Link>
            )}
          </div>
        )}
      </Container>
    </>
  );
}
