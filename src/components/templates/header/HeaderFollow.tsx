import Image from 'next/image';

import facebook from '../footer/facebook.png';
import instagram from '../footer/instagram.png';
import tiktok from '../footer/tiktok.png';
import youtube from '../footer/youtube.png';

const FOLLOW_LINKS = [
  { href: 'https://www.facebook.com/chowluckclub', src: facebook, alt: 'Facebook' },
  { href: 'https://www.instagram.com/chowluckclub', src: instagram, alt: 'Instagram' },
  { href: 'https://www.tiktok.com/@chowluckclub', src: tiktok, alt: 'TikTok' },
  { href: 'https://www.youtube.com/@chowluckclub', src: youtube, alt: 'YouTube' },
];

const HeaderFollow = () => {
  return (
    <nav
      aria-label="Social media"
      className="absolute right-0 top-full flex items-center gap-3 rounded-l-[18px] bg-brand px-3 py-3 text-ink">
      {FOLLOW_LINKS.map(link => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={link.alt}
          className="inline-flex h-6 w-6 items-center justify-center">
          <Image src={link.src} width={24} height={24} alt="" className="h-6 w-6" />
        </a>
      ))}
    </nav>
  );
};

export default HeaderFollow;
