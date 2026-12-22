'use client';

import { Popover, PopoverButton, PopoverPanel } from '@headlessui/react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

import Search from '@src/components/features/Search';
import HamburgerMenu from './hamburgerMenu';

const navLinkClass = (active: boolean) =>
  `text-sm font-semibold tracking-wide transition ${
    active ? 'text-cocoa' : 'text-ink hover:text-brand'
  }`;

const Header = () => {
  const [isSearchModalOpen, setSearchModalOpen] = useState(false);
  const pathname = usePathname();
  const blogsActive = pathname === '/food' || pathname === '/lifestyle';

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-gray200 bg-cream/95 backdrop-blur">
      <div className="mx-auto flex h-[4.75rem] max-w-8xl items-center justify-between gap-4 px-4 md:h-[5.5rem]">
        <Link href="/" className="flex shrink-0 items-center" aria-label="Chow Luck Club home">
          <Image
            src="/brand/logo-lockup.png"
            alt="Chow Luck Club"
            width={168}
            height={93}
            className="h-12 w-auto md:h-16"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          <Link href="/" className={navLinkClass(pathname === '/')}>
            Home
          </Link>
          <Popover className="relative">
            {({ open, close }) => (
              <>
                <PopoverButton className={`flex items-center gap-1 ${navLinkClass(blogsActive)}`}>
                  Stories
                  <svg
                    className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </PopoverButton>
                <PopoverPanel
                  transition
                  anchor="bottom"
                  className="z-50 mt-3 min-w-40 rounded-2xl border border-gray200 bg-white p-2 shadow-lg">
                  <Link
                    href="/food"
                    onClick={close}
                    className={`block rounded-xl px-3 py-2 text-sm font-semibold ${
                      pathname === '/food' ? 'bg-brand/15 text-cocoa' : 'text-ink hover:bg-gray100'
                    }`}>
                    Food
                  </Link>
                  <Link
                    href="/lifestyle"
                    onClick={close}
                    className={`block rounded-xl px-3 py-2 text-sm font-semibold ${
                      pathname === '/lifestyle' ? 'bg-brand/15 text-cocoa' : 'text-ink hover:bg-gray100'
                    }`}>
                    Lifestyle
                  </Link>
                </PopoverPanel>
              </>
            )}
          </Popover>
          <Link href="/about" className={navLinkClass(pathname === '/about')}>
            About
          </Link>
          <Link href="/gallery" className={navLinkClass(pathname === '/gallery')}>
            Gallery
          </Link>
          <Link href="/events" className={navLinkClass(pathname === '/events')}>
            Events
          </Link>
          <Link href="/app" className={navLinkClass(pathname === '/app')}>
            App
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSearchModalOpen(true)}
            className="rounded-full p-2 text-ink hover:bg-white"
            aria-label="Search articles">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" />
            </svg>
          </button>
          <Link href="/contact" className="clc-btn hidden md:inline-flex">
            Contact
          </Link>
          <HamburgerMenu />
        </div>
      </div>
      <Search isOpen={isSearchModalOpen} closeModal={() => setSearchModalOpen(false)} />
    </header>
  );
};

export default Header;
