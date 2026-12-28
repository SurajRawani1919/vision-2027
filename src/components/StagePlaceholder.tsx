import type { ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Logo } from './ui/Logo';
import { ButtonLink } from './ui/Button';
import { Eyebrow } from './ui/SectionHeading';

interface StagePlaceholderProps {
  step: string;
  title: ReactNode;
  description: string;
  milestone: string;
  children?: ReactNode;
}

/**
 * Stand-in for pages built in later milestones, so every link in the
 * app leads somewhere honest and has a working way back.
 */
export function StagePlaceholder({ step, title, description, milestone, children }: StagePlaceholderProps) {
  return (
    <div className="relative min-h-[100svh] overflow-hidden bg-ink">
      <div aria-hidden className="bg-grid-lines absolute inset-0 opacity-60" style={{ maskImage: 'radial-gradient(ellipse at top, black, transparent 70%)', WebkitMaskImage: 'radial-gradient(ellipse at top, black, transparent 70%)' }} />
      <div aria-hidden className="absolute left-1/2 top-40 h-96 w-96 -translate-x-1/2 rounded-full bg-gold/10 blur-[110px]" />

      <header className="relative mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#/" aria-label="VISION 2027 home" className="rounded-lg">
          <Logo />
        </a>
        <ButtonLink href="#/" variant="ghost" size="sm">
          <ArrowLeft className="h-4 w-4" /> Home
        </ButtonLink>
      </header>

      <main className="relative mx-auto flex max-w-2xl flex-col items-center px-5 pb-24 pt-20 text-center sm:pt-28">
        <Eyebrow>{step}</Eyebrow>
        <h1 className="mt-6 font-serif text-5xl leading-[1.05] text-ivory sm:text-6xl [&_em]:pr-[0.06em] [&_em]:italic [&_em]:text-gold-gradient">
          {title}
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-sand">{description}</p>
        {children}
        <p className="mt-10 rounded-full border border-gold/25 bg-gold/[0.06] px-4 py-2 text-xs font-medium tracking-[0.12em] text-gold-light">
          {milestone}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="#/">
            <ArrowLeft className="h-4 w-4" /> Back to home
          </ButtonLink>
          <ButtonLink href="#inspiration" variant="subtle">
            Explore inspiration
          </ButtonLink>
        </div>
      </main>
    </div>
  );
}
