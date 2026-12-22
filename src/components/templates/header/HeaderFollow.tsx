'use client';

import { Popover, PopoverButton, PopoverPanel } from '@headlessui/react';
import Image from 'next/image';

import facebook from '../footer/facebook.png';
import instagram from '../footer/instagram.png';
import tiktok from '../footer/tiktok.png';
import youtube from '../footer/youtube.png';

const FOLLOW_LINKS = [
  { href: 'https://www.facebook.com/chowluckclub', src: facebook, alt: 'Facebook' },
  { href: 'https://www.tiktok.com/@chowluckclub', src: tiktok, alt: 'TikTok' },
  { href: 'https://www.instagram.com/chowluckclub', src: instagram, alt: 'Instagram' },
  { href: 'https://www.youtube.com/@chowluckclub', src: youtube, alt: 'YouTube' },
];

const HeaderFollow = () => {
  return (
    <Popover className="relative">
      {({ open }) => (
        <>
          <PopoverButton
            className={`inline-flex h-8 w-8 items-center justify-center rounded-full transition ${
              open ? 'bg-brand text-ink' : 'text-ink hover:bg-white hover:text-brand'
            }`}
            aria-label="Follow us on social media">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M19 8v6M22 11h-6" />
            </svg>
          </PopoverButton>
          <PopoverPanel
            transition
            anchor="bottom"
            className="z-50 mt-3 rounded-2xl border border-gray200 bg-white p-3 shadow-lg">
            <p className="mb-2 text-2xs font-semibold uppercase tracking-widest text-cocoa">Follow us</p>
            <div className="flex items-center gap-3">
              {FOLLOW_LINKS.map(link => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-brand/15"
                  aria-label={link.alt}>
                  <Image src={link.src} width={20} height={20} alt="" className="h-5 w-5" />
                </a>
              ))}
            </div>
          </PopoverPanel>
        </>
      )}
    </Popover>
  );
};

export default HeaderFollow;
