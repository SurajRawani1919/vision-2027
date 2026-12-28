import { cn } from '../../utils/cn';

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        'relative grid h-9 w-9 shrink-0 place-items-center rounded-[10px] bg-linear-to-br from-[#F3DC8C] via-gold to-gold-deep text-ink shadow-[0_6px_20px_-6px_rgba(212,175,55,0.7)]',
        className,
      )}
    >
      <span className="font-serif text-lg font-semibold leading-none">V</span>
    </span>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-3', className)}>
      <LogoMark />
      <span className="text-[13px] font-semibold tracking-[0.32em] text-ivory">
        VISION <span className="text-gold">2027</span>
      </span>
    </span>
  );
}
