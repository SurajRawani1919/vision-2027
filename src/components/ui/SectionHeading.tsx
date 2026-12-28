import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';
import { Reveal } from './Reveal';

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn('inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-gold', className)}>
      <span aria-hidden className="h-px w-8 bg-gold/60" />
      {children}
      <span aria-hidden className="h-px w-8 bg-gold/60" />
    </p>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: 'center' | 'left';
  className?: string;
  id?: string;
}

/** Section title. Wrap accent words in <em> to get gold italic serif. */
export function SectionHeading({ eyebrow, title, description, align = 'center', className, id }: SectionHeadingProps) {
  return (
    <Reveal className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center', className)}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2
        id={id}
        className="mt-5 text-balance font-serif text-4xl leading-[1.05] tracking-[-0.01em] text-ivory sm:text-5xl lg:text-[3.6rem] [&_em]:pr-[0.06em] [&_em]:italic [&_em]:text-gold-gradient"
      >
        {title}
      </h2>
      {description && <p className="mt-6 text-pretty text-lg leading-relaxed text-sand">{description}</p>}
    </Reveal>
  );
}
