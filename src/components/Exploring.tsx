import { useState, type KeyboardEvent, type PointerEvent } from 'react';
import { EXPLORE_TOPICS } from '../data/portfolio';

export function Exploring() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeTopic = EXPLORE_TOPICS[activeIndex];

  // Desktop hover switches topic automatically without requiring a click;
  // touch devices ignore pointer enter and rely on tap (onClick).
  const handlePointerEnter = (e: PointerEvent<HTMLButtonElement>, idx: number) => {
    if (e.pointerType === 'mouse' && idx !== activeIndex) {
      setActiveIndex(idx);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((idx + 1) % EXPLORE_TOPICS.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((idx - 1 + EXPLORE_TOPICS.length) % EXPLORE_TOPICS.length);
    } else if (e.key === 'Home') {
      e.preventDefault();
      setActiveIndex(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setActiveIndex(EXPLORE_TOPICS.length - 1);
    }
  };

  return (
    <section
      id="exploring"
      className="bg-navy text-on-navy py-section-mobile md:py-section"
    >
      <div className="mx-auto max-w-[1200px] px-page-margin-mobile md:px-page-margin">
        <div className="mb-12 max-w-2xl">
          <span className="font-mono text-mono-sm uppercase tracking-widest text-on-navy-muted">
            — Currently Exploring
          </span>
          <h2 className="mt-2 font-headline text-headline-lg-mobile md:text-headline-lg text-on-navy text-balance">
            Curiosity Never Stops.
          </h2>
          <p className="mt-3 font-body text-body-lg text-on-navy-muted text-pretty">
            Currently exploring the possibilities of emerging technology.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Selectable / Hoverable List (retains last hovered topic on leave) */}
          <div
            className="lg:col-span-6 flex flex-col justify-center divide-y divide-navy-outline border-t border-b border-navy-outline"
            role="tablist"
            aria-label="Emerging technology focus areas"
          >
            {EXPLORE_TOPICS.map((topic, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={topic.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`explore-panel-${topic.id}`}
                  onPointerEnter={(e) => handlePointerEnter(e, idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className={`flex w-full items-center justify-between py-4 px-3 rounded-sm text-left transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer ${
                    isActive ? 'bg-navy-surface/60' : 'hover:bg-navy-surface/30'
                  }`}
                >
                  <span className="flex items-center gap-4">
                    <span
                      className={`font-mono text-mono-sm tabular-nums transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isActive ? 'text-blue-400' : 'text-on-navy-muted'
                      }`}
                    >
                      {topic.number}
                    </span>
                    <span
                      className={`font-title text-title-md transition-[color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isActive
                          ? 'text-on-navy translate-x-1'
                          : 'text-on-navy-muted'
                      }`}
                    >
                      {topic.label}
                    </span>
                  </span>

                  {/* Active bar animates independently via GPU scaleX + opacity */}
                  <span
                    aria-hidden="true"
                    className={`h-0.5 w-8 rounded-full bg-primary origin-right transition-[transform,opacity] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Height-stabilized Dark Terminal Info Panel */}
          <div
            id={`explore-panel-${activeTopic.id}`}
            role="tabpanel"
            className="lg:col-span-6 rounded-lg border border-navy-outline bg-navy-surface p-6 md:p-8 flex flex-col justify-between min-h-[300px] md:min-h-[320px]"
          >
            <div className="flex items-center justify-between shrink-0">
              <span className="font-mono text-mono-sm text-on-navy-muted">~/explore</span>
              <span className="inline-flex items-center gap-2 font-mono text-mono-sm text-on-navy-muted">
                <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
                <span>in progress</span>
              </span>
            </div>

            {/* Keyed transition wrapper animates opacity + subtle lift without shifting outer panel height */}
            <div key={activeTopic.id} className="explore-content-enter my-8 min-h-[176px] sm:min-h-[152px] flex flex-col justify-center">
              <p className="font-mono text-mono-sm text-on-navy-muted">
                &gt; explore(&quot;
                <span className="text-blue-400">{activeTopic.cmd}</span>
                &quot;)
              </p>
              <h3 className="mt-3 font-headline text-headline-md text-on-navy text-balance">
                {activeTopic.title}
              </h3>
              <p className="mt-3 font-body text-body-md text-on-navy-muted text-pretty">
                {activeTopic.description}
              </p>
            </div>

            {/* 6-Segment Progress Bar */}
            <div className="grid grid-cols-6 gap-2 shrink-0" aria-hidden="true">
              {EXPLORE_TOPICS.map((topic, idx) => (
                <span
                  key={topic.id}
                  className={`h-1 rounded-full transition-colors duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    idx === activeIndex ? 'bg-primary' : 'bg-navy-outline'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
