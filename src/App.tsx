import { useEffect, useState } from 'react';
import { About } from './components/About';
import { CaseStudyModal } from './components/CaseStudyModal';
import { Contact } from './components/Contact';
import { CustomCursor } from './components/CustomCursor';
import { Experience } from './components/Experience';
import { Expertise } from './components/Expertise';
import { Exploring } from './components/Exploring';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Journey } from './components/Journey';
import { Projects } from './components/Projects';
import { ScrollProgress } from './components/ScrollProgress';
import type { CaseStudyData } from './data/portfolio';

const OBSERVED_SECTIONS = ['home', 'about', 'journey', 'projects', 'expertise', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [activeStudy, setActiveStudy] = useState<CaseStudyData | null>(null);

  // Track active navigation link smoothly
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-30% 0px -60% 0px' }
    );

    OBSERVED_SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // One-shot calm reveal observer for non-timeline content blocks
  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>('.reveal-item')).filter(
      (el) => !el.closest('#journey')
    );

    if (targets.length === 0) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );

    targets.forEach((el) => revealObserver.observe(el));

    return () => revealObserver.disconnect();
  }, []);

  return (
    <>
      <CustomCursor />
      <ScrollProgress />
      <Header activeSection={activeSection} />
      <main>
        <Hero />
        <About />
        <Journey />
        <Projects onOpenCaseStudy={setActiveStudy} />
        <Expertise />
        <Experience />
        <Exploring />
        <Contact />
      </main>
      <Footer />
      <CaseStudyModal study={activeStudy} onClose={() => setActiveStudy(null)} />
    </>
  );
}
