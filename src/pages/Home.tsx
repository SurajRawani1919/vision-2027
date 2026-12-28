import { useEffect } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Hero } from '../components/landing/Hero';
import { CategoryMarquee } from '../components/landing/CategoryMarquee';
import { HowItWorks } from '../components/landing/HowItWorks';
import { StudioFeatures } from '../components/landing/StudioFeatures';
import { ThemeShowcase } from '../components/landing/ThemeShowcase';
import { Gallery } from '../components/landing/Gallery';
import { FinalCta } from '../components/landing/FinalCta';
import { useHashRoute } from '../hooks/useHashRoute';

export default function Home() {
  const { section } = useHashRoute();

  // Arriving from another page with a section link (e.g. #inspiration).
  useEffect(() => {
    if (!section) return;
    const timer = window.setTimeout(() => {
      document.getElementById(section)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [section]);

  return (
    <>
      <a
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('main')?.focus();
        }}
        className="sr-only z-[60] rounded-lg bg-gold px-4 py-2 font-medium text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <CategoryMarquee />
        <HowItWorks />
        <StudioFeatures />
        <ThemeShowcase />
        <Gallery />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
