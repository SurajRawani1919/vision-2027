import { useRef, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';
import { ButtonLink } from '../ui/Button';
import { ExampleBoard } from '../board/ExampleBoard';
import { THEMES, THEME_IDS } from '../../data/themes';
import { BUILDER_BOARD } from '../../data/exampleBoards';
import type { ThemeId } from '../../types/vision';
import { cn } from '../../utils/cn';

/** Live theme switcher: the same board, restyled in one click. */
export function ThemeShowcase() {
  const [active, setActive] = useState<ThemeId>('luxury');
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = THEME_IDS.length - 1;
    const next =
      event.key === 'ArrowDown' || event.key === 'ArrowRight'
        ? index === last ? 0 : index + 1
        : event.key === 'ArrowUp' || event.key === 'ArrowLeft'
          ? index === 0 ? last : index - 1
          : event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? last
              : null;
    if (next === null) return;
    event.preventDefault();
    setActive(THEME_IDS[next]);
    optionRefs.current[next]?.focus();
  };

  const theme = THEMES[active];

  return (
    <section id="themes" aria-labelledby="themes-title" className="relative overflow-hidden border-y border-white/[0.06] bg-ink-soft py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="themes-title"
          eyebrow="Signature themes"
          title={
            <>
              Five moods. <em>One vision.</em>
            </>
          }
          description="Switch the whole feel of your board in a click. Your goals, photos and captions stay exactly where they are."
        />

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
          <div role="radiogroup" aria-label="Board theme" className="flex flex-col gap-3">
            {THEME_IDS.map((id, index) => {
              const t = THEMES[id];
              const selected = id === active;
              return (
                <button
                  key={id}
                  ref={(el) => {
                    optionRefs.current[index] = el;
                  }}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(id)}
                  onKeyDown={(e) => onKeyDown(e, index)}
                  className={cn(
                    'group flex w-full items-center gap-5 rounded-2xl border p-4 text-left transition-all duration-300 sm:p-5',
                    selected
                      ? 'border-gold/60 bg-gold/[0.06] shadow-[0_20px_50px_-30px_rgba(212,175,55,0.5)]'
                      : 'border-white/[0.06] bg-charcoal/60 hover:border-white/20',
                  )}
                >
                  <span
                    aria-hidden
                    className="grid h-14 w-14 shrink-0 place-items-center rounded-xl text-2xl ring-1 ring-white/10"
                    style={{ background: t.colors.background, color: t.colors.accent, fontFamily: t.fonts.heading, fontWeight: t.headingWeight }}
                  >
                    Aa
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2 font-serif text-lg text-ivory sm:text-xl">
                      {t.name}
                      {selected && <Check className="h-4 w-4 text-gold" aria-hidden />}
                    </span>
                    <span className="mt-1 block text-sm text-sand">{t.description}</span>
                  </span>
                  <span aria-hidden className="hidden shrink-0 -space-x-1.5 sm:flex">
                    {t.swatches.map((color) => (
                      <span key={color} className="h-5 w-5 rounded-full ring-2 ring-charcoal" style={{ background: color }} />
                    ))}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative mx-auto w-full max-w-[520px]">
            <div aria-hidden className="absolute -inset-10 -z-10 rounded-full bg-gold/10 blur-[90px]" />
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <ExampleBoard
                  spec={BUILDER_BOARD}
                  themeId={active}
                  quality="full"
                  className="rounded-2xl shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)] ring-1 ring-white/10"
                />
              </motion.div>
            </AnimatePresence>
            <div className="mt-6 flex flex-col items-center justify-between gap-4 sm:flex-row">
              <p className="text-sm text-sand" aria-live="polite">
                <span className="text-ivory">{theme.name}</span> · {theme.mood}
              </p>
              <ButtonLink href={`#/goals?theme=${active}`} variant="outline" size="sm">
                Start with this theme <ArrowRight className="h-4 w-4" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
