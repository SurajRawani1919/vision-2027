import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { MousePointer2 } from 'lucide-react';
import type { StockImageId } from '../../data/stockImages';
import { stockSrc } from '../../utils/assets';
import { cn } from '../../utils/cn';

type SlotId = 'A' | 'B' | 'C' | 'D';
type CardId = 'career' | 'travel' | 'yoga' | 'family';

/** Positions in % of the mini canvas. */
const SLOTS: Record<SlotId, { left: number; top: number; width: number; height: number }> = {
  A: { left: 3, top: 5, width: 45, height: 58 },
  B: { left: 51, top: 5, width: 46, height: 37 },
  C: { left: 51, top: 46, width: 22, height: 49 },
  D: { left: 75, top: 46, width: 22, height: 49 },
};

const CARDS: Array<{ id: CardId; image: StockImageId; label: string }> = [
  { id: 'career', image: 'career-ai', label: 'Career' },
  { id: 'travel', image: 'travel-coast', label: 'Travel' },
  { id: 'yoga', image: 'fitness-yoga', label: 'Wellness' },
  { id: 'family', image: 'family-dinner', label: 'Family' },
];

/** Each step swaps two cards; `active` is the one being "dragged". */
const STEPS: Array<{ pos: Record<CardId, SlotId>; active: CardId }> = [
  { pos: { career: 'A', travel: 'B', yoga: 'C', family: 'D' }, active: 'yoga' },
  { pos: { career: 'B', travel: 'A', yoga: 'C', family: 'D' }, active: 'travel' },
  { pos: { career: 'B', travel: 'A', yoga: 'D', family: 'C' }, active: 'family' },
  { pos: { career: 'A', travel: 'B', yoga: 'D', family: 'C' }, active: 'career' },
];

const spring = { type: 'spring', stiffness: 120, damping: 20, mass: 0.9 } as const;

/** A looping, decorative demo of rearranging cards on the canvas. */
export function MiniCanvasDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: '-10% 0px' });
  const reduceMotion = useReducedMotion();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!inView || reduceMotion) return;
    const id = window.setInterval(() => setStep((s) => (s + 1) % STEPS.length), 2600);
    return () => window.clearInterval(id);
  }, [inView, reduceMotion]);

  const current = STEPS[step];
  const activeSlot = SLOTS[current.pos[current.active]];

  return (
    <div
      ref={ref}
      aria-hidden
      className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/[0.06] bg-ink"
      style={{
        backgroundImage: 'radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1.4px)',
        backgroundSize: '18px 18px',
      }}
    >
      {CARDS.map((card) => {
        const slot = SLOTS[current.pos[card.id]];
        const active = card.id === current.active;
        return (
          <motion.div
            key={card.id}
            className={cn(
              'absolute overflow-hidden rounded-xl border',
              active ? 'z-10 border-gold shadow-[0_20px_40px_-12px_rgba(212,175,55,0.45)]' : 'z-0 border-white/10',
            )}
            initial={false}
            animate={{
              left: `${slot.left}%`,
              top: `${slot.top}%`,
              width: `${slot.width}%`,
              height: `${slot.height}%`,
              scale: active ? 1.02 : 1,
            }}
            transition={spring}
          >
            <img src={stockSrc(card.image, 'thumb')} alt="" className="h-full w-full object-cover" draggable={false} />
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/10 to-transparent" />
            <span className="absolute bottom-2 left-2.5 text-[9px] font-semibold uppercase tracking-[0.22em] text-gold-light sm:bottom-3 sm:left-3 sm:text-[10px]">
              {card.label}
            </span>
            {active &&
              ['-left-1 -top-1', '-right-1 -top-1', '-bottom-1 -left-1', '-bottom-1 -right-1'].map((pos) => (
                <span key={pos} className={cn('absolute h-2 w-2 rounded-[2px] border border-ink bg-gold', pos)} />
              ))}
          </motion.div>
        );
      })}

      <div className="absolute bottom-[5%] left-[3%] z-0 flex h-[27%] w-[45%] flex-col justify-center rounded-xl border border-gold/25 bg-charcoal px-4">
        <span className="font-serif text-sm italic text-ivory sm:text-lg">“Make it happen.”</span>
        <span className="mt-1 text-[9px] uppercase tracking-[0.24em] text-stone">Daily reminder</span>
      </div>

      <motion.div
        className="absolute z-20 text-ivory drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]"
        initial={false}
        animate={{ left: `${activeSlot.left + activeSlot.width * 0.55}%`, top: `${activeSlot.top + activeSlot.height * 0.45}%` }}
        transition={{ ...spring, delay: 0.05 }}
      >
        <MousePointer2 className="h-5 w-5 fill-ivory" />
      </motion.div>
    </div>
  );
}
