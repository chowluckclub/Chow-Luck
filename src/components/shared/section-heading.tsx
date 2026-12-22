import Link from 'next/link';

interface SectionHeadingProps {
  title: string;
  href?: string;
  linkLabel?: string;
}

export function SectionHeading({ title, href, linkLabel = 'View all' }: SectionHeadingProps) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4 border-b-[0.75px] border-ink pb-3">
      <h2 className="text-2xl uppercase md:text-3xl">{title}</h2>
      {href ? (
        <Link href={href} className="text-sm font-semibold text-cocoa hover:text-brand">
          {linkLabel}
        </Link>
      ) : null}
    </div>
  );
}
