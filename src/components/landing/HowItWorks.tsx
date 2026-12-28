import { motion } from 'framer-motion';
import { Download, LayoutGrid, PenLine, Target, type LucideIcon } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';

interface Step {
  n: string;
  icon: LucideIcon;
  title: string;
  text: string;
}

const STEPS: Step[] = [
  {
    n: '01',
    icon: Target,
    title: 'Choose your focus',
    text: 'Pick the life areas that matter most in 2027, from career and finances to travel, family and personal growth.',
  },
  {
    n: '02',
    icon: PenLine,
    title: 'Define your goals',
    text: 'Give each goal a title, a personal description, the achievement you are chasing, a caption that moves you and a target date.',
  },
  {
    n: '03',
    icon: LayoutGrid,
    title: 'Design your board',
    text: 'Drag, resize and style photo cards on a living canvas. Add your own pictures, quotes and decorative touches.',
  },
  {
    n: '04',
    icon: Download,
    title: 'Export & share',
    text: 'Download a crisp PNG or JPG sized for Instagram, LinkedIn, your phone or your desktop, or a self-contained HTML page.',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="how-title"
          eyebrow="How it works"
          title={
            <>
              From a dream to a <em>design</em> in four steps.
            </>
          }
          description="No blank-canvas paralysis. VISION 2027 guides you from intention to a finished board you will want to look at every day."
        />

        <div className="relative mt-20">
          {/* Gold thread connecting the steps on wide screens */}
          <span
            aria-hidden
            className="absolute left-[12%] right-[12%] top-[3.25rem] hidden h-px bg-linear-to-r from-transparent via-gold/40 to-transparent lg:block"
          />
          <ol className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, i) => (
              <motion.li
                key={step.n}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -80px 0px' }}
                transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="group relative flex h-full flex-col rounded-3xl border border-white/[0.06] bg-charcoal p-8 transition-[translate,border-color,box-shadow] duration-500 hover:-translate-y-1 hover:border-gold/35 hover:shadow-[0_30px_60px_-30px_rgba(212,175,55,0.25)]"
              >
                <div className="flex items-start justify-between">
                  <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-gold/10 text-gold ring-1 ring-gold/25 transition-colors duration-500 group-hover:bg-gold group-hover:text-ink">
                    <step.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="font-serif text-5xl italic leading-none text-gold/20 transition-colors duration-500 group-hover:text-gold/50">
                    {step.n}
                  </span>
                </div>
                <h3 className="mt-10 font-serif text-2xl text-ivory">{step.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-sand">{step.text}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
