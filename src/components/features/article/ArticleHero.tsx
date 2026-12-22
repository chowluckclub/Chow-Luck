'use client';

import { useContentfulInspectorMode } from '@contentful/live-preview/react';
import Image from 'next/image';
import { twMerge } from 'tailwind-merge';

import { ArticleLabel } from '@src/components/features/article/ArticleLabel';
import { CtfImage } from '@src/components/features/contentful';
import { FormatDate } from '@src/components/shared/format-date';
import { PageBlogPostFieldsFragment } from '@src/lib/__generated/sdk';
import ArticleSocialShare from './ArticleSocialShare';

const LOCAL_ARTICLE_COVERS: Record<string, { src: string; alt: string; width: number; height: number }> = {
  'eatropolis-brings-the-best-of-aucklands-food-scene-under-one-roof': {
    src: '/brand/eatropolis-cover.jpg',
    alt: 'Eatropolis entrance at Shed 10',
    width: 1024,
    height: 682,
  },
};

interface ArticleHeroProps {
  article: PageBlogPostFieldsFragment;
  isFeatured?: boolean;
  isReversedLayout?: boolean;
}

export const ArticleHero = ({
  article,
  isFeatured,
  isReversedLayout = false,
}: ArticleHeroProps) => {
  const inspectorProps = useContentfulInspectorMode({ entryId: article.sys.id });
  const { title, shortDescription, publishedDate, slug } = article;
  const category = article.blogPostType || article.cuisineType?.filter(Boolean)[0] || 'Story';
  const localCover = slug ? LOCAL_ARTICLE_COVERS[slug] : undefined;

  return (
    <div
      className={twMerge(
        'overflow-hidden rounded-3xl bg-white shadow-sm',
        isReversedLayout ? 'lg:grid lg:grid-cols-2' : 'lg:grid lg:grid-cols-2',
      )}>
      <div
        className={twMerge('bg-gray200', isReversedLayout ? 'lg:order-2' : '')}
        {...inspectorProps({ fieldId: 'featuredImage' })}>
        {localCover ? (
          <Image
            src={localCover.src}
            alt={localCover.alt}
            width={localCover.width}
            height={localCover.height}
            priority
            className="h-full min-h-[240px] w-full object-cover lg:min-h-[420px]"
          />
        ) : (
          article.featuredImage && (
            <CtfImage
              nextImageProps={{
                className: 'h-full min-h-[240px] w-full object-cover lg:min-h-[420px]',
                priority: true,
                sizes: undefined,
              }}
              {...article.featuredImage}
            />
          )
        )}
      </div>

      <div className="flex flex-col justify-center px-5 py-6 lg:px-12 lg:py-12">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="clc-chip">{category}</span>
          {isFeatured ? <ArticleLabel>Featured</ArticleLabel> : null}
        </div>
        <h1 className="text-3xl md:text-4xl" {...inspectorProps({ fieldId: 'title' })}>
          {title}
        </h1>
        {shortDescription && (
          <p className="mt-4 text-gray600" {...inspectorProps({ fieldId: 'shortDescription' })}>
            {shortDescription}
          </p>
        )}
        <div className="mt-5 flex flex-wrap items-center gap-2 text-sm text-gray500">
          {article.author?.name ? <span>{article.author.name}</span> : null}
          {article.author?.name && publishedDate ? <span aria-hidden="true">·</span> : null}
          <span {...inspectorProps({ fieldId: 'publishedDate' })}>
            <FormatDate date={publishedDate} />
          </span>
        </div>
        <div className="mt-6">
          <ArticleSocialShare title={title || ''} slug={slug || ''} />
        </div>
      </div>
    </div>
  );
};
