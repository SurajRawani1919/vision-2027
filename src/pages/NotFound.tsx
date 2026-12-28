import { ArrowLeft } from 'lucide-react';
import { ButtonLink } from '../components/ui/Button';
import { Logo } from '../components/ui/Logo';

export default function NotFound() {
  return (
    <main className="relative grid min-h-[100svh] place-items-center overflow-hidden bg-ink px-5 text-center">
      <div aria-hidden className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/10 blur-[110px]" />
      <div className="relative">
        <a href="#/" aria-label="VISION 2027 home" className="inline-block rounded-lg">
          <Logo />
        </a>
        <p className="mt-12 font-serif text-8xl italic text-gold-gradient">404</p>
        <h1 className="mt-4 font-serif text-3xl text-ivory">This page isn't on the board.</h1>
        <p className="mx-auto mt-3 max-w-md text-sand">The link may be outdated. Let's get you back to designing your future.</p>
        <ButtonLink href="#/" className="mt-8">
          <ArrowLeft className="h-4 w-4" /> Back to home
        </ButtonLink>
      </div>
    </main>
  );
}
