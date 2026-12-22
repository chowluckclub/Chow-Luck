'use client';

import Image from 'next/image';
import Link from 'next/link';

import facebook from './facebook.png';
import instagram from './instagram.png';
import tiktok from './tiktok.png';
import youtube from './youtube.png';

const FOLLOW_LINKS = [
  { href: 'https://www.facebook.com/chowluckclub', src: facebook, alt: 'Facebook' },
  { href: 'https://www.tiktok.com/@chowluckclub', src: tiktok, alt: 'TikTok' },
  { href: 'https://www.instagram.com/chowluckclub', src: instagram, alt: 'Instagram' },
  { href: 'https://www.youtube.com/@chowluckclub', src: youtube, alt: 'YouTube' },
];

const V2Footer = () => {
  return (
    <footer className="mt-16 bg-ink text-white">
      <div className="mx-auto grid max-w-8xl gap-10 px-4 py-12 md:grid-cols-2 lg:grid-cols-4 lg:py-16">
        <div>
          <Image
            src="/brand/footer-logo.png"
            alt="Chow Luck Club"
            width={220}
            height={122}
            className="h-24 w-auto md:h-28"
          />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/80">
            Auckland food, events, and local stories from Chow Luck Club.
          </p>
        </div>
        <div>
          <h5 className="mb-4 text-lg font-semibold text-brand">Explore</h5>
          <ul className="space-y-2 text-sm text-white/85">
            <li>
              <Link href="/food" className="hover:text-brand">
                Food
              </Link>
            </li>
            <li>
              <Link href="/lifestyle" className="hover:text-brand">
                Lifestyle
              </Link>
            </li>
            <li>
              <Link href="/gallery" className="hover:text-brand">
                Gallery
              </Link>
            </li>
            <li>
              <Link href="/events" className="hover:text-brand">
                Events
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-brand">
                About Us
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h5 className="mb-4 text-lg font-semibold text-brand">Contact</h5>
          <ul className="space-y-3 text-sm text-white/85">
            <li>2/138 Hurstmere Road, Takapuna, Auckland, 0622, New Zealand</li>
            <li>
              <a href="tel:+64274830668" className="hover:text-brand">
                +64 27 483 0668
              </a>
            </li>
            <li>
              <a href="mailto:info@chowluckclub.com" className="hover:text-brand">
                info@chowluckclub.com
              </a>
            </li>
            <li>
              <Link href="/advertising" className="hover:text-brand">
                Advertising
              </Link>
            </li>
            <li>
              <Link href="/policy" className="hover:text-brand">
                Editorial Policy
              </Link>
            </li>
          </ul>
        </div>
        <div className="flex flex-col gap-5">
          <div>
            <h5 className="mb-4 text-lg font-semibold text-brand">Follow us</h5>
            <div className="flex items-center gap-3">
              {FOLLOW_LINKS.map(link => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-6 w-6 items-center justify-center">
                  <Image
                    src={link.src}
                    width={24}
                    height={24}
                    alt={link.alt}
                    className="h-6 w-6 brightness-0 invert"
                  />
                </a>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a href="https://apps.apple.com/nz/app/chowluckcard/id6744236704">
              <Image
                src="/appstore-white.svg"
                width={126}
                height={42}
                alt="Download on the App Store"
                className="h-[42px] w-auto"
              />
            </a>
            <a href="https://play.google.com/store/apps/details?id=com.chowluckclub.clcs">
              <Image
                src="/googleplay-white.svg"
                width={142}
                height={42}
                alt="Get it on Google Play"
                className="h-[42px] w-auto"
              />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-8xl flex-col items-center justify-between gap-3 px-4 py-4 text-sm text-white/70 md:flex-row">
          <span>{`© Chow Luck Club ${new Date().getFullYear()}`}</span>
          <Link href="/terms" className="hover:text-brand">
            T&Cs / Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default V2Footer;
