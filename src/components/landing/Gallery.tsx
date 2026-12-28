import { useCallback, useMemo, useState, type KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Expand, X } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';
import { ButtonLink } from '../ui/Button';
import { Dialog } from '../ui/Dialog';
import { ExampleBoard } from '../board/ExampleBoard';
import { EXAMPLE_BOARDS } from '../../data/exampleBoards';
import { THEMES } from '../../data/themes';
import { FORMATS } from '../../data/formats';
import { useMediaQuery } from '../../hooks/useMediaQuery';

/** Split board indexes into columns, always filling the shortest one. */
function masonry(count: number) {
  const cols = Array.from({ length: count }, () => ({ height: 0, items: [] as number[] }));
  EXAMPLE_BOARDS.forEach((board, index) => {
    const { width, height } = FORMATS[board.format];
    const target = cols.reduce((best, col) => (col.height < best.height - 0.001 ? col : best), cols[0]);
    target.items.push(index);
    target.height += height / width + 0.15; // + caption
  });
  return cols.map((col) => col.items);
}

/** "Explore Inspiration": example boards with a full-size lightbox. */
export function Gallery() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const close = useCallback(() => setOpenIndex(null), []);
  const step = (delta: number) =>
    setOpenIndex((i) => (i === null ? i : (i + delta + EXAMPLE_BOARDS.length) % EXAMPLE_BOARDS.length));

  const onDialogKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') step(1);
    if (event.key === 'ArrowLeft') step(-1);
  };

  const wide = useMediaQuery('(min-width: 1024px)');
  const medium = useMediaQuery('(min-width: 640px)');
  const columns = useMemo(() => masonry(wide ? 3 : medium ? 2 : 1), [wide, medium]);

  const board = openIndex === null ? null : EXAMPLE_BOARDS[openIndex];

  return (
    <section id="inspiration" aria-labelledby="inspiration-title" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="inspiration-title"
          eyebrow="Explore inspiration"
          title={
            <>
              Boards that make the future <em>feel close.</em>
            </>
          }
          description="Five example boards across every theme and export format. Open one to see it full size, then start your own in the same style."
        />

        {/* Masonry: each board goes into the currently shortest column. */}
        <div className="mt-16 flex items-start gap-6">
          {columns.map((items, col) => (
            <div key={col} className="flex min-w-0 flex-1 flex-col gap-10">
              {items.map((index) => {
                const spec = EXAMPLE_BOARDS[index];
                const theme = THEMES[spec.themeId];
                const format = FORMATS[spec.format];
                return (
                  <motion.figure
                    key={spec.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '0px 0px -60px 0px' }}
                    transition={{ duration: 0.8, delay: col * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(index)}
                      aria-label={`Open ${spec.name}, ${theme.name} theme, ${format.ratioLabel} ${format.label}`}
                      className="group relative block w-full overflow-hidden rounded-2xl text-left ring-1 ring-white/10 transition-[box-shadow,translate] duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-25px_rgba(212,175,55,0.35)] hover:ring-gold/50"
                    >
                      <ExampleBoard spec={spec} />
                      <span className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/25" />
                      <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-ink/80 px-3 py-1.5 text-xs font-medium text-ivory opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                        <Expand className="h-3.5 w-3.5" aria-hidden /> View board
                      </span>
                    </button>
                    <figcaption className="mt-4 flex items-baseline justify-between gap-4 px-1">
                      <span className="font-serif text-xl text-ivory">{spec.name}</span>
                      <span className="shrink-0 text-xs uppercase tracking-[0.2em] text-stone">
                        {theme.shortName} · {format.ratioLabel}
                      </span>
                    </figcaption>
                  </motion.figure>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <Dialog
        open={board !== null}
        onClose={close}
        labelledBy="lightbox-title"
        onKeyDown={onDialogKey}
        className="max-h-[94vh] w-full max-w-6xl overflow-y-auto rounded-3xl border border-white/10 bg-charcoal p-4 shadow-2xl sm:p-6"
      >
        {board && (
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-center">
            <div
              className="mx-auto w-full"
              style={{ maxWidth: `calc(80vh * ${FORMATS[board.format].width / FORMATS[board.format].height})` }}
            >
              <ExampleBoard key={board.id} spec={board} quality="full" className="rounded-xl ring-1 ring-white/10" />
            </div>

            <div className="flex flex-col gap-5 lg:pr-2">
              <div className="flex items-start justify-between gap-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">
                  {THEMES[board.themeId].name}
                </p>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close preview"
                  className="-mr-1 -mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10 text-ivory transition-colors hover:border-gold/50"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <h3 id="lightbox-title" className="-mt-2 font-serif text-3xl leading-tight text-ivory">
                {board.name}
              </h3>
              <p className="text-[15px] leading-relaxed text-sand">{board.description}</p>
              <dl className="grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-xl border border-white/[0.06] bg-ink/60 p-3">
                  <dt className="text-xs uppercase tracking-[0.2em] text-stone">Format</dt>
                  <dd className="mt-1 text-ivory">
                    {FORMATS[board.format].ratioLabel} · {FORMATS[board.format].label}
                  </dd>
                </div>
                <div className="rounded-xl border border-white/[0.06] bg-ink/60 p-3">
                  <dt className="text-xs uppercase tracking-[0.2em] text-stone">Goals</dt>
                  <dd className="mt-1 text-ivory">{board.tiles.filter((t) => t.kind === 'goal').length} visual goals</dd>
                </div>
              </dl>
              <ButtonLink
                data-autofocus
                href={`#/goals?theme=${board.themeId}&format=${board.format}`}
                onClick={close}
                className="w-full"
              >
                Create a board like this <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  className="inline-flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-sand transition-colors hover:text-ivory"
                >
                  <ArrowLeft className="h-4 w-4" /> Previous
                </button>
                <span className="text-xs text-stone">
                  {(openIndex ?? 0) + 1} / {EXAMPLE_BOARDS.length}
                </span>
                <button
                  type="button"
                  onClick={() => step(1)}
                  className="inline-flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-sand transition-colors hover:text-ivory"
                >
                  Next <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </Dialog>
    </section>
  );
}
