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

  // Deterministic scroll-spy for active navigation state (zero flicker, exact top/bottom handling)
  useEffect(() => {
    let rafId = 0;

    const computeActiveSection = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const winHeight = window.innerHeight;

      // Always keep Home active at or near the very top of the page
      if (scrollY <= 80) {
        setActiveSection((prev) => (prev === 'home' ? prev : 'home'));
        return;
      }

      // Always highlight Contact when scrolled to the bottom of the page
      if (scrollY + winHeight >= docHeight - 24) {
        setActiveSection((prev) => (prev === 'contact' ? prev : 'contact'));
        return;
      }

      const headerEl = document.querySelector('header');
      const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 65;
      const activationLine = headerHeight + 120;

      let current = 'home';
      for (const id of OBSERVED_SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= activationLine) {
          current = id;
        } else {
          break;
        }
      }

      setActiveSection((prev) => (prev === current ? prev : current));
    };

    const scheduleCompute = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(computeActiveSection);
      }
    };

    window.addEventListener('scroll', scheduleCompute, { passive: true });
    window.addEventListener('resize', scheduleCompute, { passive: true });
    window.addEventListener('hashchange', scheduleCompute);
    computeActiveSection();

    return () => {
      window.removeEventListener('scroll', scheduleCompute);
      window.removeEventListener('resize', scheduleCompute);
      window.removeEventListener('hashchange', scheduleCompute);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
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

    // Immediately reveal any element already in or above the viewport on mount
    // so fast jumps or tall sections never get stuck invisible
    const remaining: HTMLElement[] = [];
    const vh = window.innerHeight;
    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.96) {
        el.classList.add('is-visible');
      } else {
        remaining.push(el);
      }
    });

    if (remaining.length === 0) return;

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -24px 0px', threshold: 0.01 }
    );

    remaining.forEach((el) => revealObserver.observe(el));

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
