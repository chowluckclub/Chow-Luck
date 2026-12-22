import Image from 'next/image';

import facebook from '../footer/facebook.png';
import instagram from '../footer/instagram.png';
import tiktok from '../footer/tiktok.png';
import youtube from '../footer/youtube.png';

const FOLLOW_LINKS = [
  { href: 'https://www.facebook.com/chowluckclub', src: facebook, alt: 'Facebook' },
  { href: 'https://www.instagram.com/chowluckclub', src: instagram, alt: 'Instagram' },
  { href: 'https://www.tiktok.com/@chowluckclub', src: tiktok, alt: 'TikTok' },
];

const HeaderFollow = () => {
  return (
    <nav
      aria-label="Social media"
      className="absolute right-0 top-full flex items-center gap-3 rounded-l-[18px] bg-black px-3 py-3 text-white">
      {FOLLOW_LINKS.map(link => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={link.alt}
          className="inline-flex h-6 w-6 items-center justify-center">
          <Image src={link.src} width={24} height={24} alt="" className="h-6 w-6 brightness-0 invert" />
        </a>
      ))}
      <a
        href="https://t.me/chowluckclub"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Telegram"
        className="inline-flex h-6 w-6 items-center justify-center">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M21.5 4.5 3.7 11.3c-1.2.5-1.2 1.1-.2 1.4l4.6 1.4 1.8 5.4c.2.7.1.9.8.9.5 0 .7-.2 1-.5l2.2-2.1 4.6 3.4c.8.5 1.4.2 1.6-.8l2.9-13.6c.3-1.2-.4-1.7-1.5-1.3ZM9.4 13.8l8.6-5.4c.4-.3.8-.1.5.2l-7 6.3-.3 2.8-1.8-3.9Z" />
        </svg>
      </a>
      <a
        href="https://www.youtube.com/@chowluckclub"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="YouTube"
        className="inline-flex h-6 w-6 items-center justify-center">
        <Image src={youtube} width={24} height={24} alt="" className="h-6 w-6 brightness-0 invert" />
      </a>
    </nav>
  );
};

export default HeaderFollow;
