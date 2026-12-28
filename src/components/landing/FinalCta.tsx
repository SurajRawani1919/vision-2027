import { ArrowRight } from 'lucide-react';
import { ButtonLink } from '../ui/Button';
import { Eyebrow } from '../ui/SectionHeading';
import { Reveal } from '../ui/Reveal';
import { stockSrc } from '../../utils/assets';

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="relative isolate overflow-hidden py-32 sm:py-44">
      <img
        src={stockSrc('inspire-summit')}
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-20 h-full w-full object-cover opacity-35"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-b from-ink via-ink/70 to-ink" />
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 -z-10 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/15 blur-[110px]"
      />

      <Reveal className="mx-auto max-w-3xl px-5 text-center">
        <Eyebrow>Begin today</Eyebrow>
        <h2 id="cta-title" className="mt-6 font-serif text-5xl leading-[1.02] tracking-[-0.015em] text-ivory sm:text-6xl lg:text-7xl">
          Your 2027 is waiting
          <br />
          to be <em className="text-gold-gradient pr-[0.06em] italic">designed.</em>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-sand">
          A few focused minutes are all it takes to go from a blank page to a board you will be proud to share.
        </p>
        <div className="mt-10 flex justify-center">
          <ButtonLink href="#/goals" size="lg">
            Create My Vision Board
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </ButtonLink>
        </div>
        <p className="mt-6 text-xs uppercase tracking-[0.24em] text-stone">Free · No sign-up · Stays in your browser</p>
      </Reveal>
    </section>
  );
}
