'use client';

import Image from 'next/image';
import Link from 'next/link';
import { createPortal } from 'react-dom';
import FollowUs from '../footer/FollowUs';

const links = [
  { href: '/', label: 'Home' },
  { href: 'https://eatropolis.co.nz/', label: 'Eatropolis', external: true },
  { href: '/food', label: 'Food' },
  { href: '/lifestyle', label: 'Lifestyle' },
  { href: '/events', label: 'Events' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/app', label: 'CHOWLUCKCARD' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Modal({ closeModal }: { closeModal: () => void }) {
  if (typeof document === 'undefined') return null;

  return createPortal(
    <div className="fixed inset-0 z-[80] flex flex-col bg-cream px-6 py-6">
      <div className="flex items-center justify-between">
        <Image src="/brand/header-logo.png" alt="Chow Luck Club" width={280} height={40} className="h-9 w-auto max-w-[16rem]" />
        <button type="button" onClick={closeModal} className="rounded-full p-2 text-ink" aria-label="Close menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
      <nav className="mt-10 flex flex-1 flex-col gap-4 overflow-y-auto">
        {links.map(link =>
          link.external ? (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeModal}
              className="text-3xl font-semibold text-ink hover:text-brand">
              {link.label}
            </a>
          ) : (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeModal}
              className="text-3xl font-semibold text-ink hover:text-brand">
              {link.label}
            </Link>
          ),
        )}
      </nav>
      <div className="pb-6">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-cocoa">Follow us</p>
        <FollowUs />
      </div>
    </div>,
    document.body,
  );
}
