'use client';

import Link from 'next/link';
import React from 'react';
import Lightbox from 'yet-another-react-lightbox';

import { CtfImage } from '@src/components/features/contentful';
import NoData from '@src/components/features/noData';
import { Container } from '@src/components/shared/container';
import { ImageFieldsFragment } from '@src/lib/__generated/sdk';

export default function GalleryIndex({ gallery }: { gallery: any[] }) {
  const [index, setIndex] = React.useState(-1);
  const [slides, setSlides] = React.useState([]);
  const [isOpen, setIsOpen] = React.useState(false);

  const handleSetSlides = (item: any, imageIndex: number) => {
    if (!item.imagesCollection) return;
    const images = item.imagesCollection.items.map((image: ImageFieldsFragment) => {
      return {
        src: image.url,
      };
    });
    setSlides(images);
    setIndex(imageIndex);
    setIsOpen(true);
  };

  const handleSliderClose = () => {
    setIndex(-1);
    setIsOpen(false);
    setSlides([]);
  };

  return (
    <>
      <Container className="pt-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="clc-chip mb-4">Photos</p>
          <h1>Gallery</h1>
          <p className="mt-3">{gallery.length} collections from around Auckland.</p>
        </div>
      </Container>
      <Container className="my-10 md:mb-16">
        {gallery.length > 0 ? (
          <div className="grid grid-cols-12 gap-5">
            {gallery.map((item: any, itemIndex: number) => {
              return (
                <div key={itemIndex} className="col-span-12 cursor-pointer overflow-hidden rounded-3xl bg-white p-5 shadow-sm">
                  <p className="mb-4 text-center text-xl font-semibold text-ink">
                    {item.title}
                  </p>
                  <div className="grid grid-cols-12 gap-5">
                    {item.imagesCollection.items.slice(0, 4).map((image: any, imageKey: number) => {
                      return (
                        <div
                          key={imageKey}
                          className="rounded-lg aspect-[16/10] overflow-hidden col-span-12  xl:col-span-3 lg:col-span-3 sm:col-span-4 relative">
                          <CtfImage
                            nextImageProps={{
                              className: 'object-cover aspect-[16/10] w-full hover:scale-105',
                              onClick: () => handleSetSlides(item, imageKey),
                            }}
                            {...image}
                          />
                          {imageKey === 3 && item.imagesCollection.items.length > 4 && (
                            <div
                              role="button"
                              tabIndex={0}
                              onClick={() => handleSetSlides(item, imageKey)}
                              className="absolute bg-colorBlack opacity-80 top-0 left-0 w-full h-full flex items-center justify-center text-colorWhite">
                              <span className="text-2xl font-semibold">+{item.imagesCollection.items.length - 4}</span>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                  <div className="text-center text-lg mt-5">
                    <Link
                      href={`/gallery/${item.slug}`}
                      className="clc-btn">
                      View All
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <NoData text="Check back soon as we update our gallery with fresh dining experiences from around Auckland" />
        )}
      </Container>
      <Lightbox index={index} slides={slides} open={isOpen} close={handleSliderClose} />
    </>
  );
}
