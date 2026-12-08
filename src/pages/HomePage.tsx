import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';
import { About } from '../sections/About';
import { Contacts } from '../sections/Contacts';
import { Hero } from '../sections/Hero';
import { Portfolio } from '../sections/Portfolio';
import { Process } from '../sections/Process';
import { Services } from '../sections/Services';
import { Stats } from '../sections/Stats';
import { scrollToSection } from '../utils/scroll';

export function HomePage() {
  const location = useLocation();
  usePageMeta(siteConfig.urlTitle, siteConfig.description);

  useEffect(() => {
    const sectionId = (location.state as { scrollTo?: string } | null)?.scrollTo;
    if (!sectionId) return;
    const frame = window.requestAnimationFrame(() => scrollToSection(sectionId));
    return () => window.cancelAnimationFrame(frame);
  }, [location.key, location.state]);

  return (
    <>
      <Hero />
      <Stats />
      <Portfolio />
      <Services />
      <About />
      <Process />
      <Contacts />
    </>
  );
}
