import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { ButtonLink } from '../ui/Button';
import { CollageWall } from './CollageWall';

const STATS = [
  { value: '8', label: 'Life categories' },
  { value: '5', label: 'Signature themes' },
  { value: '100%', label: 'Private by design' },
];

const PARTICLES = [
  { left: '8%', top: '22%', size: 6, delay: '0s' },
  { left: '18%', top: '72%', size: 4, delay: '1.4s' },
  { left: '86%', top: '16%', size: 7, delay: '0.6s' },
  { left: '92%', top: '58%', size: 4, delay: '2.2s' },
  { left: '74%', top: '84%', size: 5, delay: '3s' },
  { left: '30%', top: '12%', size: 3, delay: '1.8s' },
];

const ease = [0.22, 1, 0.36, 1] as const;
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 26 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease },
});

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden pb-24 pt-28"
    >
      <CollageWall />

      {/* Readability layers: centre vignette, edge fades, drafting grid, gold glow. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 62% 58% at 50% 48%, rgba(16,16,16,0.97) 0%, rgba(16,16,16,0.86) 42%, rgba(16,16,16,0.5) 76%, rgba(16,16,16,0.72) 100%)',
        }}
      />
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-40 bg-linear-to-b from-ink to-transparent" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-56 bg-linear-to-t from-ink via-ink/80 to-transparent" />
      <div
        aria-hidden
        className="bg-grid-lines absolute inset-0 -z-10"
        style={{
          maskImage: 'radial-gradient(ellipse at center, black 25%, transparent 72%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 25%, transparent 72%)',
        }}
      />
      <div
        aria-hidden
        className="absolute left-1/2 top-[47%] -z-10 h-[30rem] w-[30rem] animate-glow rounded-full bg-gold/20 blur-[120px] sm:h-[38rem] sm:w-[38rem]"
        style={{ transform: 'translate(-50%, -50%)' }}
      />
      {PARTICLES.map((p, i) => (
        <span
          key={i}
          aria-hidden
          className="absolute -z-10 animate-float rounded-full bg-gold/70 shadow-[0_0_12px_rgba(212,175,55,0.8)]"
          style={{ left: p.left, top: p.top, width: p.size, height: p.size, animationDelay: p.delay }}
        />
      ))}

      <div className="relative mx-auto max-w-5xl px-5 text-center">
        <motion.p
          {...rise(0.1)}
          className="inline-flex items-center gap-3 rounded-full border border-gold/30 bg-gold/[0.07] px-4 py-1.5 text-[10px] font-semibold tracking-[0.3em] text-gold backdrop-blur-sm sm:text-[11px]"
        >
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-gold" />
          THE 2027 VISION BOARD CHALLENGE
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-gold" />
        </motion.p>

        <motion.h1
          id="hero-title"
          {...rise(0.25)}
          className="mt-8 font-serif text-[clamp(3.1rem,10vw,7.6rem)] font-semibold leading-[0.95] tracking-[-0.025em] text-ivory"
        >
          <span className="block">Your Future</span>
          <span className="block">
            <em className="text-gold-gradient pr-[0.08em] italic">Starts</em> Here.
          </span>
        </motion.h1>

        <motion.p {...rise(0.45)} className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-sand sm:text-xl">
          Turn your dreams into something you can see.
        </motion.p>
        <motion.p {...rise(0.55)} className="mt-2 font-serif text-base italic text-gold-light/90 sm:text-lg">
          Dream it. Design it. Make it happen.
        </motion.p>

        <motion.div {...rise(0.7)} className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <ButtonLink href="#/goals" size="lg" className="w-full sm:w-auto">
            Create My Vision Board
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </ButtonLink>
          <ButtonLink href="#inspiration" variant="subtle" size="lg" className="w-full sm:w-auto">
            Explore Inspiration
          </ButtonLink>
        </motion.div>

        <motion.dl
          {...rise(0.9)}
          className="mx-auto mt-16 grid max-w-2xl grid-cols-3 divide-x divide-white/10"
        >
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse items-center gap-2 px-2">
              <dt className="text-[9px] font-medium uppercase tracking-[0.24em] text-stone sm:text-[11px]">
                {stat.label}
              </dt>
              <dd className="font-serif text-3xl text-gold sm:text-4xl">{stat.value}</dd>
            </div>
          ))}
        </motion.dl>
      </div>

      <a
        href="#how-it-works"
        className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 rounded-lg p-2 text-[10px] font-medium tracking-[0.3em] text-stone transition-colors hover:text-gold"
      >
        SCROLL
        <ChevronDown aria-hidden className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  );
}
