import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react';
import { cn } from '../../utils/cn';

export type ButtonVariant = 'primary' | 'outline' | 'subtle' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface StyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'bg-gold text-ink shadow-[0_10px_30px_-10px_rgba(212,175,55,0.65)] hover:bg-gold-light hover:shadow-[0_16px_40px_-12px_rgba(212,175,55,0.8)] hover:-translate-y-0.5 active:translate-y-0',
  outline: 'border border-gold/50 text-gold-light hover:border-gold hover:bg-gold/10',
  subtle:
    'border border-white/12 bg-white/[0.03] text-ivory backdrop-blur-sm hover:border-white/25 hover:bg-white/[0.07]',
  ghost: 'text-sand hover:bg-white/5 hover:text-ivory',
};

const SIZES: Record<ButtonSize, string> = {
  sm: 'h-10 px-4 text-sm',
  md: 'h-12 px-6 text-[15px]',
  lg: 'h-14 px-8 text-base',
};

export function buttonClasses({ variant = 'primary', size = 'md', className }: StyleProps = {}) {
  return cn(
    'group inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-xl font-medium tracking-wide transition-all duration-300 disabled:pointer-events-none disabled:opacity-50',
    VARIANTS[variant],
    SIZES[size],
    className,
  );
}

export function Button({ variant, size, className, type = 'button', ...props }: ButtonHTMLAttributes<HTMLButtonElement> & StyleProps) {
  return <button type={type} className={buttonClasses({ variant, size, className })} {...props} />;
}

export function ButtonLink({ variant, size, className, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & StyleProps) {
  return <a className={buttonClasses({ variant, size, className })} {...props} />;
}
