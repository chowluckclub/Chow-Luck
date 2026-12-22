'use client';

import { EffectFade, Pagination, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import Image from 'next/image';

const HERO_SLIDES = [
  { src: '/brand/hero/01.jpg', alt: 'Chow Luck Club hero 1' },
  { src: '/brand/hero/02.jpg', alt: 'Chow Luck Club hero 2' },
  { src: '/brand/hero/03.jpg', alt: 'Chow Luck Club hero 3' },
  { src: '/brand/hero/04.jpg', alt: 'Chow Luck Club hero 4' },
  { src: '/brand/hero/05.jpg', alt: 'Chow Luck Club hero 5' },
  { src: '/brand/hero/06.jpg', alt: 'Chow Luck Club hero 6' },
  { src: '/brand/hero/07.jpg', alt: 'Chow Luck Club hero 7' },
];

const Banner = () => {
  return (
    <Swiper
      loop
      speed={700}
      effect="fade"
      fadeEffect={{ crossFade: true }}
      autoplay={{
        delay: 4000,
        disableOnInteraction: false,
      }}
      pagination
      modules={[EffectFade, Pagination, Autoplay]}>
      {HERO_SLIDES.map((slide, index) => (
        <SwiperSlide key={slide.src} className="overflow-hidden rounded-3xl">
          <div className="relative h-[180px] sm:h-[220px] md:h-[380px] lg:h-[520px]">
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              sizes="100vw"
              className="object-cover"
              priority={index === 0}
            />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default Banner;
