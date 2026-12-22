'use client';

import { useContentfulInspectorMode } from '@contentful/live-preview/react';
import Image from 'next/image';
import Link from 'next/link';
import { HTMLProps } from 'react';
import { twMerge } from 'tailwind-merge';

import { CtfImage } from '@src/components/features/contentful';
import { FormatDate } from '@src/components/shared/format-date';
import { PageBlogPostFieldsFragment } from '@src/lib/__generated/sdk';
import { rewriteCompanyContactText } from '@src/lib/companyContact';

import { getLocalArticleCover } from './localArticleCovers';

interface ArticleTileProps extends HTMLProps<HTMLDivElement> {
  article: PageBlogPostFieldsFragment;
}

const categoryLabel = (article: PageBlogPostFieldsFragment) => {
  if (article.blogPostType) {
    return article.blogPostType;
  }
  if (article.cuisineType?.filter(Boolean).length) {
    return article.cuisineType.filter(Boolean)[0];
  }
  return 'Story';
};

export const ArticleTile = ({ article, className }: ArticleTileProps) => {
  const { title, publishedDate } = article;
  const inspectorProps = useContentfulInspectorMode({ entryId: article.sys.id });
  const localCover = getLocalArticleCover(article.slug);
  const coverClassName =
    'aspect-[16/10] w-full object-cover transition duration-300 group-hover:scale-[1.03]';

  return (
    <Link className="group flex flex-col" href={`/${article.slug}`}>
      <article className={twMerge('flex h-full flex-col', className)}>
        {localCover || article.featuredImage ? (
          <div
            className="overflow-hidden rounded-2xl bg-gray200"
            {...inspectorProps({ fieldId: 'featuredImage' })}>
            {localCover ? (
              <Image
                src={localCover.src}
                alt={localCover.alt}
                width={localCover.width}
                height={localCover.height}
                className={coverClassName}
              />
            ) : (
              article.featuredImage && (
                <CtfImage
                  nextImageProps={{
                    className: coverClassName,
                  }}
                  {...article.featuredImage}
                />
              )
            )}
          </div>
        ) : null}
        <div className="flex flex-1 flex-col pt-4">
          <span className="clc-chip w-fit">{categoryLabel(article)}</span>
          {title && (
            <h3
              className="mt-3 text-xl font-semibold leading-snug text-ink group-hover:text-cocoa"
              {...inspectorProps({ fieldId: 'title' })}>
              {title}
            </h3>
          )}
          {article.shortDescription ? (
            <p className="mt-2 line-clamp-2 text-sm text-gray600 md:text-base">
              {rewriteCompanyContactText(article.shortDescription)}
            </p>
          ) : null}
          <div className="mt-3 flex items-center gap-2 text-sm text-gray500">
            {article.author?.name ? <span>{article.author.name}</span> : null}
            {article.author?.name && publishedDate ? <span aria-hidden="true">·</span> : null}
            <span {...inspectorProps({ fieldId: 'publishedDate' })}>
              <FormatDate date={publishedDate} />
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
};
