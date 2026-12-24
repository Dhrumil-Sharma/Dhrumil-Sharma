import { ArrowUp, Linkedin } from 'lucide-react';
import { CONTACT_INFO, FOOTER_NAV_ITEMS } from '../data/portfolio';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-outline bg-surface py-12">
      <div className="mx-auto max-w-[1200px] px-page-margin-mobile md:px-page-margin">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-outline">
          <div>
            <span className="font-headline text-label-lg tracking-wide text-on-surface">
              DHRUMIL SHARMA
            </span>
            <p className="mt-1 font-body text-body-sm text-on-surface-muted">
              Building. Learning. Exploring.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
            {FOOTER_NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="font-label text-label-md text-on-surface-muted hover:text-on-surface transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={CONTACT_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex items-center gap-1.5 font-label text-label-md text-on-surface-muted hover:text-primary transition-colors"
            >
              <Linkedin className="w-4 h-4" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="font-label text-label-md text-on-surface-muted hover:text-primary transition-colors"
            >
              {CONTACT_INFO.email}
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-body text-body-sm text-on-surface-muted">
            © 2026 Dhrumil Sharma. All rights reserved.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-1.5 font-label text-label-md text-on-surface-muted hover:text-primary transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp
              className="w-3.5 h-3.5 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
