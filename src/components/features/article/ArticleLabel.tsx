import { HTMLProps, ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

interface ArticleLabelProps extends HTMLProps<HTMLSpanElement> {
  children: ReactNode;
}

export const ArticleLabel = ({ children, className, ...props }: ArticleLabelProps) => {
  return (
    <span
      className={twMerge(
        'rounded-[8.625px] bg-ink px-2.5 py-1 text-2xs font-semibold uppercase leading-none tracking-widest text-white',
        className,
      )}
      {...props}>
      {children}
    </span>
  );
};
