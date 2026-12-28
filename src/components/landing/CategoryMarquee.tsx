import { CATEGORIES } from '../../data/categories';

const words = CATEGORIES.map((c) => c.shortTitle);

/** An endless, editorial ribbon of the life areas. */
export function CategoryMarquee() {
  return (
    <section aria-label="Life areas you can plan for" className="relative overflow-hidden border-y border-white/[0.06] bg-charcoal/60 py-6">
      <p className="sr-only">Plan for: {CATEGORIES.map((c) => c.title).join(', ')}.</p>
      <div aria-hidden className="flex w-max animate-marquee">
        {[...words, ...words, ...words, ...words].map((word, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap px-5 font-serif text-2xl italic text-ivory/80 sm:text-3xl">
            {word}
            <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
          </span>
        ))}
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-linear-to-r from-ink to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-linear-to-l from-ink to-transparent" />
    </section>
  );
}
