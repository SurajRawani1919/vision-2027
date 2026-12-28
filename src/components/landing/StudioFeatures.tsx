import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Download, ImagePlus, Move, Quote, ShieldCheck, WandSparkles, type LucideIcon } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';
import { MiniCanvasDemo } from './MiniCanvasDemo';
import { stockSrc } from '../../utils/assets';
import type { StockImageId } from '../../data/stockImages';
import { cn } from '../../utils/cn';

interface FeatureTileProps {
  icon: LucideIcon;
  title: string;
  text?: string;
  className?: string;
  children?: ReactNode;
  delay?: number;
}

function FeatureTile({ icon: Icon, title, text, className, children, delay = 0 }: FeatureTileProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'group relative flex flex-col overflow-hidden rounded-3xl border border-white/[0.06] bg-charcoal p-7 transition-[border-color] duration-500 hover:border-gold/30 sm:p-8',
        className,
      )}
    >
      <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gold/10 text-gold ring-1 ring-gold/25">
        <Icon className="h-5 w-5" aria-hidden />
      </span>
      <h3 className="mt-6 font-serif text-2xl text-ivory">{title}</h3>
      {text && <p className="mt-3 text-[15px] leading-relaxed text-sand">{text}</p>}
      {children}
    </motion.article>
  );
}

const UPLOAD_STACK: StockImageId[] = ['travel-roadtrip', 'family-friends', 'lifestyle-dining'];
const EXPORTS = [
  { ratio: '4:5', use: 'Instagram · LinkedIn' },
  { ratio: '9:16', use: 'Phone wallpaper' },
  { ratio: '16:9', use: 'Desktop wallpaper' },
];

export function StudioFeatures() {
  return (
    <section id="features" aria-labelledby="features-title" className="relative py-28 sm:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-1/3 -z-10 h-[28rem] w-[28rem] rounded-full bg-gold/[0.07] blur-[120px]"
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="features-title"
          eyebrow="The studio"
          title={
            <>
              A creative studio, <em>not a dashboard.</em>
            </>
          }
          description="Everything you need to turn ambitions into a board you will want to look at every single day."
        />

        <div className="mt-16 grid gap-5 lg:grid-cols-6">
          <FeatureTile
            icon={Move}
            title="Drag, resize & arrange"
            text="Move cards freely on a living canvas, snap them into balanced layouts or go fully freeform. Every position is remembered."
            className="lg:col-span-4 lg:row-span-2"
          >
            <div className="mt-8 flex-1">
              <MiniCanvasDemo />
            </div>
          </FeatureTile>

          <FeatureTile
            icon={ImagePlus}
            title="Your photos, your story"
            text="Upload JPG, PNG or WEBP images from your device and build a personal image library."
            className="lg:col-span-2"
            delay={0.1}
          >
            <div aria-hidden className="mt-6 flex -space-x-4">
              {UPLOAD_STACK.map((id, i) => (
                <img
                  key={id}
                  src={stockSrc(id, 'thumb')}
                  alt=""
                  className="h-16 w-16 rounded-2xl border-2 border-charcoal object-cover transition-transform duration-500 group-hover:-translate-y-1"
                  style={{ transitionDelay: `${i * 60}ms`, rotate: `${(i - 1) * 6}deg` }}
                />
              ))}
              <span className="grid h-16 w-16 place-items-center rounded-2xl border-2 border-dashed border-gold/40 bg-charcoal text-gold">
                <ImagePlus className="h-5 w-5" />
              </span>
            </div>
          </FeatureTile>

          <FeatureTile
            icon={ShieldCheck}
            title="Private by design"
            text="Auto-saved in your browser. No account, no server, no tracking. Your dreams stay yours."
            className="lg:col-span-2"
            delay={0.15}
          />

          <FeatureTile icon={Quote} title="Words that move you" className="lg:col-span-2" delay={0.05}>
            <blockquote className="mt-4 border-l-2 border-gold/60 pl-4 font-serif text-xl italic leading-snug text-ivory">
              “Small steps every day become the life you dreamed of.”
            </blockquote>
            <p className="mt-3 text-sm text-sand">Add your own quotes or pick from a curated collection.</p>
          </FeatureTile>

          <FeatureTile icon={Download} title="Export anywhere" className="lg:col-span-2" delay={0.1}>
            <ul className="mt-5 space-y-2.5">
              {EXPORTS.map((item) => (
                <li key={item.ratio} className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-ink/60 px-4 py-2.5">
                  <span className="font-serif text-lg text-gold">{item.ratio}</span>
                  <span className="text-sm text-sand">{item.use}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-stone">PNG · JPG · self-contained HTML</p>
          </FeatureTile>

          <FeatureTile
            icon={WandSparkles}
            title="AI scenes, optional"
            text="Connect your own image-generation service to create missing scenes, or simply upload and search. No hidden keys, no fake results."
            className="lg:col-span-2"
            delay={0.15}
          />
        </div>
      </div>
    </section>
  );
}
