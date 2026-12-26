import { useState } from 'react';
import { ArrowRight, ExternalLink, MapPin, Search, Store, Truck } from 'lucide-react';
import type { CaseStudyData } from '../data/portfolio';
import { CASE_STUDIES } from '../data/portfolio';

interface ProjectsProps {
  onOpenCaseStudy: (study: CaseStudyData) => void;
}

type StoreCategory = 'Grocery' | 'Pharmacy' | 'Bakery';

const DEMO_STORES: { category: StoreCategory; name: string; subtitle: string }[] = [
  { category: 'Grocery', name: 'Neighbourhood Grocer', subtitle: 'Fresh produce · Daily needs' },
  { category: 'Pharmacy', name: 'Corner Pharmacy', subtitle: 'Health · Essentials' },
  { category: 'Bakery', name: 'Local Bakery', subtitle: 'Breads · Snacks' },
];

const PANCHAL_SCREENSHOTS = [
  {
    id: 'home',
    label: 'Home',
    src: '/assets/aistudio/Screenshot_2026-12-26_at_2.41.27_PM_d2356bf0.png',
    alt: 'Panchal SK & Associates live website homepage showing strategic accounting, finance, and advisory hero section',
  },
  {
    id: 'about',
    label: 'About',
    src: '/assets/aistudio/Screenshot_2026-12-26_at_2.42.05_PM_ec8f32e6.png',
    alt: 'Panchal SK & Associates website About page featuring firm overview and Ahmedabad to United Kingdom advisory presence',
  },
  {
    id: 'certificates',
    label: 'Trust Centre',
    src: '/assets/aistudio/Screenshot_2026-12-26_at_2.45.00_PM_b0b3d2de.png',
    alt: 'Panchal SK & Associates website Trust Centre showcasing firm certifications and credentials',
  },
] as const;

export function Projects({ onOpenCaseStudy }: ProjectsProps) {
  const [selectedCategory, setSelectedCategory] = useState<StoreCategory>('Grocery');
  const [activeScreenshotIdx, setActiveScreenshotIdx] = useState(0);
  const activeScreenshot = PANCHAL_SCREENSHOTS[activeScreenshotIdx];

  return (
    <section
      id="projects"
      className="border-b border-outline bg-surface-elevated py-section-mobile md:py-section"
    >
      <div className="mx-auto max-w-[1200px] px-page-margin-mobile md:px-page-margin">
        <div className="reveal-item mb-12 max-w-2xl">
          <span className="font-mono text-mono-sm uppercase tracking-widest text-primary">
            — Featured Projects
          </span>
          <h2 className="mt-2 font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Things I&apos;ve Built.
          </h2>
          <p className="mt-3 font-body text-body-lg text-on-surface-muted text-pretty">
            Some ideas, experiments and real-world projects I&apos;ve worked on.
          </p>
        </div>

        <div className="space-y-10">
          {/* PROJECT 01: DhrukyMart (Visual Left, Content Right) */}
          <article className="reveal-item card-project-motion grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-lg border border-outline bg-surface-elevated shadow-sm">
            {/* Left Visual Preview */}
            <div className="lg:col-span-6 relative flex flex-col justify-end bg-surface arch-grid p-8 pt-16 border-b lg:border-b-0 lg:border-r border-outline min-h-[380px] overflow-hidden">
              <span className="absolute top-5 left-5 z-10 rounded-full border border-outline bg-surface-elevated px-3 py-1 font-mono text-mono-sm uppercase tracking-wider text-on-surface-muted">
                Concept Preview
              </span>

              <div className="card-project-preview relative mx-auto flex items-center justify-center gap-4 w-full max-w-md">
                {/* Mobile App Mockup Frame */}
                <div className="w-60 rounded-t-3xl border-x-4 border-t-4 border-on-surface bg-surface-elevated p-3.5 shadow-lg">
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="font-headline text-label-md text-on-surface">DhrukyMart</span>
                    <span className="inline-flex items-center gap-1 font-body text-body-sm text-on-surface-muted">
                      <MapPin className="w-3 h-3" aria-hidden="true" />
                      Nearby
                    </span>
                  </div>
                  <div className="flex items-center gap-2 rounded border border-outline bg-surface px-2.5 py-1.5 mb-2.5">
                    <Search className="w-3 h-3 text-on-surface-muted" aria-hidden="true" />
                    <span className="font-body text-body-sm text-on-surface-muted">
                      Search local stores
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 mb-3" role="tablist" aria-label="Store categories">
                    {(['Grocery', 'Pharmacy', 'Bakery'] as StoreCategory[]).map((cat) => {
                      const active = selectedCategory === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setSelectedCategory(cat)}
                          className={`rounded-full px-2.5 py-0.5 font-label text-label-md transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                            active
                              ? 'bg-primary-soft text-on-primary-soft'
                              : 'border border-outline bg-surface text-on-surface-muted hover:border-primary hover:text-primary'
                          }`}
                        >
                          {cat}
                        </button>
                      );
                    })}
                  </div>
                  <div className="space-y-2 mb-3">
                    {DEMO_STORES.map((store) => {
                      const isHighlighted = store.category === selectedCategory;
                      return (
                        <button
                          key={store.name}
                          type="button"
                          onClick={() => setSelectedCategory(store.category)}
                          className={`w-full flex items-center gap-2.5 rounded border p-2 text-left transition-colors cursor-pointer ${
                            isHighlighted
                              ? 'border-primary/40 bg-primary-soft/30'
                              : 'border-outline bg-surface opacity-75 hover:opacity-100'
                          }`}
                        >
                          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded bg-primary-soft text-primary">
                            <Store className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                          <div>
                            <p className="font-label text-label-md text-on-surface leading-tight">
                              {store.name}
                            </p>
                            <p className="font-body text-body-sm text-on-surface-muted leading-tight">
                              {store.subtitle}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex items-center justify-between rounded bg-navy px-3 py-2 text-on-navy">
                    <span className="font-label text-label-md">Multi-store cart</span>
                    <span className="font-label text-label-md">Checkout</span>
                  </div>
                </div>

                {/* Floating Delivery Partner Card */}
                <div className="hidden sm:block mb-3 rounded border border-outline bg-surface-elevated p-3 shadow-md w-40">
                  <span className="block font-mono text-mono-sm uppercase text-on-surface-muted">
                    Delivery Partner
                  </span>
                  <div className="mt-1.5 flex items-center gap-1.5 font-label text-label-md text-on-surface">
                    <Truck className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                    <span>Pickup → Drop</span>
                  </div>
                  <div className="mt-2 grid grid-cols-3 gap-1">
                    <span className="h-1 rounded-full bg-primary" />
                    <span
                      className={`h-1 rounded-full transition-colors ${
                        selectedCategory === 'Grocery' ? 'bg-outline' : 'bg-primary'
                      }`}
                    />
                    <span
                      className={`h-1 rounded-full transition-colors ${
                        selectedCategory === 'Bakery' ? 'bg-primary' : 'bg-outline'
                      }`}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Case Study Content */}
            <div className="lg:col-span-6 p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-mono-sm uppercase tracking-wider text-on-surface-muted">
                    Startup Concept / Hyperlocal Delivery Platform
                  </span>
                  <span className="font-mono text-mono-sm text-primary tabular-nums">01</span>
                </div>

                <h3 className="mt-3 font-headline text-headline-lg text-on-surface">
                  DhrukyMart
                </h3>
                <p className="mt-1 font-body text-body-sm text-on-surface-muted">
                  Role — Founder / Project Builder · Concept stage — not an operational business.
                </p>

                <p className="mt-4 font-body text-body-md text-on-surface-muted text-pretty">
                  A hyperlocal delivery platform concept designed to connect customers with local stores through a unified digital experience, empowering neighbourhood businesses with technology while making shopping more convenient.
                </p>

                <div className="mt-6">
                  <span className="block font-mono text-mono-sm uppercase tracking-wider text-on-surface-muted mb-3">
                    Key Concepts
                  </span>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 font-body text-body-sm text-on-surface">
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
                      Local merchant integration
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
                      Multi-store shopping experience
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
                      Customer ordering experience
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
                      Delivery partner workflow
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
                      Local business enablement
                    </li>
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {['Product Concept', 'Hyperlocal', 'Marketplace', 'UX Flows'].map((tag) => (
                    <span
                      key={tag}
                      className="tag-motion rounded border border-outline bg-surface px-2.5 py-1 font-mono text-mono-sm text-on-surface-muted hover:border-primary/40 hover:bg-primary-soft/25 hover:text-on-surface"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <footer className="mt-8 pt-4">
                <button
                  type="button"
                  onClick={() => onOpenCaseStudy(CASE_STUDIES.dhrukymart)}
                  className="group btn-motion inline-flex items-center gap-2 rounded bg-navy px-5 py-2.5 font-label text-label-lg text-on-navy hover:bg-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                >
                  <span>View Case Study</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </footer>
            </div>
          </article>

          {/* PROJECT 02: Panchal SK & Associates (Content Left, Visual Right) */}
          <article className="reveal-item card-project-motion grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-lg border border-outline bg-surface-elevated shadow-sm">
            {/* Left Case Study Content */}
            <div className="lg:col-span-6 p-8 lg:p-10 flex flex-col justify-between order-2 lg:order-1">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-mono-sm uppercase tracking-wider text-on-surface-muted">
                    Professional Website / Client Project
                  </span>
                  <span className="font-mono text-mono-sm text-primary tabular-nums">02</span>
                </div>

                <h3 className="mt-3 font-headline text-headline-lg text-on-surface">
                  Panchal SK &amp; Associates
                </h3>

                <p className="mt-4 font-body text-body-md text-on-surface-muted text-pretty">
                  Worked on a professional digital presence for Panchal SK &amp; Associates, an accounting and advisory firm. The project focused on presenting professional services through a clean, trustworthy and structured website experience.
                </p>

                <div className="mt-6">
                  <span className="block font-mono text-mono-sm uppercase tracking-wider text-on-surface-muted mb-3">
                    Key Focus
                  </span>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 font-body text-body-sm text-on-surface">
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
                      Professional website presentation
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
                      Business branding
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
                      Service communication
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
                      Responsive website experience
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
                      User-friendly navigation
                    </li>
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {['Client Project', 'Web Development', 'Responsive Design', 'Branding'].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="tag-motion rounded border border-outline bg-surface px-2.5 py-1 font-mono text-mono-sm text-on-surface-muted hover:border-primary/40 hover:bg-primary-soft/25 hover:text-on-surface"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>
              </div>

              <footer className="mt-8 pt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenCaseStudy(CASE_STUDIES.panchal)}
                  className="group btn-motion inline-flex items-center gap-2 rounded bg-navy px-5 py-2.5 font-label text-label-lg text-on-navy hover:bg-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>View Case Study</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>

                <a
                  href="https://panchalsk-uk.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group btn-motion inline-flex items-center gap-2 rounded border border-outline bg-surface-elevated px-5 py-2.5 font-label text-label-lg text-on-surface hover:border-primary/60 hover:bg-primary-soft/30 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap shrink-0"
                >
                  <span>Open Project</span>
                  <ExternalLink
                    className="w-4 h-4 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </footer>
            </div>

            {/* Right Visual Preview: Real Website Screenshots */}
            <div className="lg:col-span-6 relative flex flex-col justify-center gap-3.5 bg-surface arch-grid p-5 sm:p-6 lg:p-7 border-b lg:border-b-0 lg:border-l border-outline order-1 lg:order-2 overflow-hidden">
              {/* Subtle Browser Window Frame */}
              <div className="w-full rounded-lg border border-outline bg-surface-elevated shadow-md overflow-hidden">
                <div className="flex items-center justify-between gap-3 border-b border-outline bg-surface px-3.5 py-2">
                  <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-outline-strong" />
                    <span className="h-2.5 w-2.5 rounded-full bg-outline-strong" />
                    <span className="h-2.5 w-2.5 rounded-full bg-outline-strong" />
                  </div>
                  <span className="font-mono text-[11px] text-on-surface-muted truncate">
                    panchalsk-uk.vercel.app
                  </span>
                  <span className="font-mono text-[11px] text-on-surface-muted whitespace-nowrap shrink-0">
                    {activeScreenshot.label}
                  </span>
                </div>

                <div className="relative w-full aspect-[2880/1699] bg-surface-elevated overflow-hidden">
                  <img
                    key={activeScreenshot.id}
                    src={activeScreenshot.src}
                    alt={activeScreenshot.alt}
                    referrerPolicy="no-referrer"
                    className="card-project-preview screenshot-fade-in block w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              {/* Supporting Screenshot Selector Strip */}
              <div
                className="grid grid-cols-3 gap-2.5"
                role="tablist"
                aria-label="Panchal SK & Associates website screenshots"
              >
                {PANCHAL_SCREENSHOTS.map((shot, idx) => {
                  const isActive = idx === activeScreenshotIdx;
                  return (
                    <button
                      key={shot.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveScreenshotIdx(idx)}
                      className={`group rounded-md border overflow-hidden bg-surface-elevated text-left transition-[border-color,opacity,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                        isActive
                          ? 'border-primary ring-2 ring-primary/15 opacity-100'
                          : 'border-outline opacity-75 hover:opacity-100 hover:border-outline-strong'
                      }`}
                    >
                      <div className="w-full aspect-[2880/1699] overflow-hidden bg-surface">
                        <img
                          src={shot.src}
                          alt={`${shot.label} preview thumbnail`}
                          referrerPolicy="no-referrer"
                          className="block w-full h-full object-cover object-top transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                        />
                      </div>
                      <span
                        className={`block px-2 py-1 font-mono text-[11px] truncate transition-colors ${
                          isActive ? 'text-primary' : 'text-on-surface-muted group-hover:text-on-surface'
                        }`}
                      >
                        {shot.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
