'use client';

import React from 'react';
import Lightbox from 'yet-another-react-lightbox';

import { CtfImage } from '@src/components/features/contentful';
import { Container } from '@src/components/shared/container';
import { ImageFieldsFragment } from '@src/lib/__generated/sdk';

export default function GalleryDetail({ gallery }: { gallery: any }) {
  const slides = gallery.imagesCollection.items.map((image: ImageFieldsFragment) => {
    return {
      src: image.url,
    };
  });
  const [index, setIndex] = React.useState(-1);

  return (
    <Container className="my-5 md:mb-10 lg:mb-16">
      <h1 className="h3 mb-2 text-gray800 md:mb-3 text-center block">{gallery.title}</h1>
      <div className="grid grid-cols-12 gap-5 mt-3">
        {gallery.imagesCollection.items.map((image: any, imageIndex: number) => (
          <div key={imageIndex} className="col-span-12 xl:col-span-4 lg:col-span-4 sm:col-span-6 overflow-hidden">
            <CtfImage
              nextImageProps={{
                className: 'object-cover aspect-[16/10] w-full rounded-md cursor-pointer hover:scale-105',
                onClick: () => setIndex(imageIndex),
              }}
              {...image}
            />
          </div>
        ))}
        <Lightbox index={index} slides={slides} open={index >= 0} close={() => setIndex(-1)} />
      </div>
    </Container>
  );
}
