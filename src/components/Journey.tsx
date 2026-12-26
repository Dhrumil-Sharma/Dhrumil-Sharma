import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { TIMELINE_MILESTONES } from '../data/portfolio';

export function Journey() {
  const listRef = useRef<HTMLOListElement>(null);
  const railWrapRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const firstDotRef = useRef<HTMLSpanElement>(null);
  const lastDotRef = useRef<HTMLSpanElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  const [activatedYears, setActivatedYears] = useState<Record<string, boolean>>({});
  const [expandedYears, setExpandedYears] = useState<Record<string, boolean>>({});

  // Keep the continuous rail anchored between first and last dot centers
  // and update progressive fill via GPU scaleY without React re-renders
  useEffect(() => {
    let rafId = 0;

    const updateRail = () => {
      rafId = 0;
      const list = listRef.current;
      const railWrap = railWrapRef.current;
      const fill = fillRef.current;
      const firstDot = firstDotRef.current;
      const lastDot = lastDotRef.current;
      if (!list || !railWrap || !fill || !firstDot || !lastDot) return;

      const listRect = list.getBoundingClientRect();
      const firstRect = firstDot.getBoundingClientRect();
      const lastRect = lastDot.getBoundingClientRect();

      const topOffset = firstRect.top + firstRect.height / 2 - listRect.top;
      const bottomOffset = listRect.bottom - (lastRect.top + lastRect.height / 2);

      railWrap.style.top = `${topOffset}px`;
      railWrap.style.bottom = `${Math.max(0, bottomOffset)}px`;

      const railRect = railWrap.getBoundingClientRect();
      if (railRect.height <= 0) return;

      const viewportAnchor = window.innerHeight * 0.68;
      const progress = Math.min(1, Math.max(0, (viewportAnchor - railRect.top) / railRect.height));
      fill.style.transform = `scaleY(${progress.toFixed(4)})`;
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateRail);
      }
    };

    const list = listRef.current;
    const resizeObserver = new ResizeObserver(scheduleUpdate);
    if (list) resizeObserver.observe(list);

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    updateRail();

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Reveal milestones once and keep completed dot states permanently active
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      const allActive: Record<string, boolean> = {};
      TIMELINE_MILESTONES.forEach((m) => {
        allActive[m.year] = true;
      });
      setActivatedYears(allActive);
      return;
    }

    // Immediately activate any milestone already visible at or above the viewport on mount
    const vh = window.innerHeight;
    const initiallyVisible: Record<string, boolean> = {};
    const toObserve: HTMLLIElement[] = [];

    itemRefs.current.forEach((el) => {
      if (!el) return;
      const year = el.dataset.year;
      if (year && el.getBoundingClientRect().top < vh * 0.96) {
        initiallyVisible[year] = true;
      } else {
        toObserve.push(el);
      }
    });

    if (Object.keys(initiallyVisible).length > 0) {
      setActivatedYears((prev) => ({ ...prev, ...initiallyVisible }));
    }

    if (toObserve.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const year = (entry.target as HTMLElement).dataset.year;
            if (year) {
              setActivatedYears((prev) => (prev[year] ? prev : { ...prev, [year]: true }));
              observer.unobserve(entry.target);
            }
          }
        });
      },
      { rootMargin: '0px 0px -24px 0px', threshold: 0.01 }
    );

    toObserve.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const toggleYear = (year: string) => {
    setExpandedYears((prev) => ({
      ...prev,
      [year]: !prev[year],
    }));
  };

  return (
    <section
      id="journey"
      className="border-b border-outline bg-surface py-section-mobile md:py-section"
    >
      <div className="mx-auto max-w-[1200px] px-page-margin-mobile md:px-page-margin">
        <div className="mb-12 max-w-2xl">
          <span className="font-mono text-mono-sm uppercase tracking-widest text-primary">
            My Journey
          </span>
          <h2 className="mt-2 font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Every Step Builds Something Bigger.
          </h2>
          <p className="mt-3 font-body text-body-lg text-on-surface-muted text-pretty">
            A journey shaped by curiosity, experimentation, learning and building.
          </p>
        </div>

        <ol ref={listRef} className="relative space-y-6 md:space-y-8">
          {/* Shared continuous vertical rail centered strictly inside column 1 */}
          <div
            ref={railWrapRef}
            className="pointer-events-none absolute left-0 top-[35px] bottom-[35px] w-[28px] md:w-[40px] flex justify-center"
            aria-hidden="true"
          >
            <div className="relative h-full w-px bg-outline">
              <div
                ref={fillRef}
                className="h-full w-full bg-primary origin-top will-change-transform"
                style={{ transform: 'scaleY(0)' }}
              />
            </div>
          </div>

          {TIMELINE_MILESTONES.map((item, index) => {
            const isActivated = Boolean(activatedYears[item.year]);
            const isExpanded = Boolean(expandedYears[item.year]);
            const isFirst = index === 0;
            const isLast = index === TIMELINE_MILESTONES.length - 1;

            return (
              <li
                key={item.year}
                data-year={item.year}
                ref={(el) => {
                  itemRefs.current[index] = el;
                }}
                className="grid grid-cols-[28px_minmax(0,1fr)] md:grid-cols-[40px_minmax(0,1fr)] gap-x-4 md:gap-x-6 items-start"
              >
                {/* Column 1: Dedicated centered marker track */}
                <div className="relative z-10 flex justify-center pt-[28px]">
                  <span
                    ref={isFirst ? firstDotRef : isLast ? lastDotRef : undefined}
                    aria-hidden="true"
                    className={`block h-[14px] w-[14px] rounded-full border-2 transition-[background-color,border-color,transform,box-shadow] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      item.isCurrent && isActivated
                        ? 'border-primary bg-primary scale-100 ring-4 ring-primary/15'
                        : isActivated
                          ? 'border-primary bg-surface-elevated scale-100 ring-4 ring-primary/10'
                          : 'border-outline-strong bg-surface-elevated scale-[0.88]'
                    }`}
                  />
                </div>

                {/* Column 2: Consistent aligned milestone content card */}
                <article
                  className={`reveal-item ${isActivated ? 'is-visible' : ''} rounded-md border bg-surface-elevated p-6 ${
                    item.isCurrent
                      ? 'border-primary shadow-sm'
                      : 'border-outline hover:border-outline-strong hover:shadow-sm'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-3 py-0.5 font-mono text-mono-sm text-on-primary-soft tabular-nums">
                      {item.badge}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleYear(item.year)}
                      aria-expanded={isExpanded}
                      className="font-label text-label-md text-primary transition-colors duration-150 hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {isExpanded ? 'Key Takeaway −' : 'Key Takeaway +'}
                    </button>
                  </div>

                  <h3 className="font-headline text-headline-md text-on-surface">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-body text-body-md text-on-surface-muted text-pretty">
                    {item.description}
                  </p>

                  {isExpanded && (
                    <div className="takeaway-enter mt-3.5 rounded bg-surface p-3.5 border border-outline font-body text-body-sm text-on-surface-muted">
                      {item.takeaway}
                    </div>
                  )}

                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.tags.map((tag) => {
                      const isHighlight = tag === item.highlightedTag;
                      return (
                        <span
                          key={tag}
                          className={`tag-motion rounded-full border px-3 py-1 font-label text-label-md ${
                            isHighlight
                              ? 'border-primary/20 bg-primary-soft text-on-primary-soft'
                              : 'border-outline bg-surface text-on-surface-muted hover:border-primary/50 hover:bg-primary-soft/30 hover:text-primary'
                          }`}
                        >
                          {tag}
                        </span>
                      );
                    })}
                  </div>
                </article>
              </li>
            );
          })}
        </ol>

        {/* Timeline Ending */}
        <div className="mt-12 rounded-md border border-outline bg-surface-elevated p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors duration-200 hover:border-outline-strong">
          <div>
            <h3 className="font-title text-title-md text-on-surface">
              The journey doesn&apos;t stop here.
            </h3>
            <p className="mt-1 font-body text-body-md text-on-surface-muted">
              I&apos;m always exploring what&apos;s next, learning something new and building something meaningful.
            </p>
          </div>
          <a
            href="#contact"
            className="group inline-flex shrink-0 items-center gap-2 font-label text-label-lg text-primary transition-colors duration-200 hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm whitespace-nowrap"
          >
            <span>Start a conversation</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
