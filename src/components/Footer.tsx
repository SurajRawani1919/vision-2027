import { Logo } from './ui/Logo';

const EXPLORE = [
  { href: '#/goals', label: 'Create a vision board' },
  { href: '#how-it-works', label: 'How it works' },
  { href: '#themes', label: 'Themes' },
  { href: '#inspiration', label: 'Inspiration gallery' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/[0.06] bg-ink-soft">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-6 font-serif text-xl italic text-ivory">Your Future, Your Story.</p>
          <p className="mt-3 text-sm leading-relaxed text-sand">
            VISION 2027 turns personal and professional ambitions into a beautiful visual board: photographs,
            captions, goal cards and words that keep you moving.
          </p>
        </div>

        <div>
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">Explore</h3>
          <ul className="mt-5 space-y-3">
            {EXPLORE.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-sm text-sand transition-colors hover:text-ivory">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">The project</h3>
          <p className="mt-5 text-sm leading-relaxed text-sand">
            Created for the <span className="text-ivory">2027 Vision Board Challenge</span>. Built with React,
            TypeScript, Tailwind CSS, Framer Motion, dnd-kit and Zustand.
          </p>
        </div>

        <div>
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">Privacy</h3>
          <p className="mt-5 text-sm leading-relaxed text-sand">
            No accounts, no servers, no tracking. Your goals and photos are saved only in this browser.
          </p>
        </div>
      </div>

      <div className="border-t border-white/[0.06]">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-xs text-stone sm:px-8 md:flex-row md:items-center md:justify-between">
          <p>© {year} VISION 2027. Dream it. Design it. Make it happen.</p>
          <p>
            Photography: project author &amp; contributors on{' '}
            <a
              href="https://unsplash.com/license"
              target="_blank"
              rel="noreferrer"
              className="underline decoration-white/20 underline-offset-2 transition-colors hover:text-sand"
            >
              Unsplash
            </a>
            . Fonts via Fontsource (SIL OFL).
          </p>
        </div>
      </div>
    </footer>
  );
}
