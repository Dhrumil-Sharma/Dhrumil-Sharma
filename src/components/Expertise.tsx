import { BarChart3, Bot, Clapperboard, Code, LayoutGrid } from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolio';

function CategoryIcon({ icon }: { icon: SkillCategory['icon'] }) {
  switch (icon) {
    case 'code':
      return <Code className="w-4 h-4" aria-hidden="true" />;
    case 'bot':
      return <Bot className="w-4 h-4" aria-hidden="true" />;
    case 'bar-chart':
      return <BarChart3 className="w-4 h-4" aria-hidden="true" />;
    case 'layout-grid':
      return <LayoutGrid className="w-4 h-4" aria-hidden="true" />;
    case 'clapperboard':
      return <Clapperboard className="w-4 h-4" aria-hidden="true" />;
  }
}

export function Expertise() {
  return (
    <section
      id="expertise"
      className="border-b border-outline bg-surface py-section-mobile md:py-section"
    >
      <div className="reveal-item mx-auto max-w-[1200px] px-page-margin-mobile md:px-page-margin">
        <div className="mb-12 max-w-2xl">
          <span className="font-mono text-mono-sm uppercase tracking-widest text-primary">
            — Skills &amp; Expertise
          </span>
          <h2 className="mt-2 font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Tools, Technologies &amp; Areas I Explore.
          </h2>
          <p className="mt-3 font-body text-body-lg text-on-surface-muted text-pretty">
            Areas of hands-on learning, practical development, and ongoing technical exploration.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 rounded-lg border border-outline bg-surface-elevated overflow-hidden">
          {SKILL_CATEGORIES.map((category, idx) => {
            const borderClasses = category.spanFull
              ? 'border-t border-outline md:col-span-2'
              : idx === 0
                ? 'border-b border-outline md:border-r'
                : idx === 1
                  ? 'border-b border-outline'
                  : idx === 2
                    ? 'border-b md:border-b-0 border-outline md:border-r'
                    : '';

            return (
              <div key={category.id} className={`p-6 md:p-8 ${borderClasses}`}>
                <div className="flex items-center justify-between mb-5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded bg-primary-soft text-primary">
                    <CategoryIcon icon={category.icon} />
                  </span>
                  <span className="font-mono text-mono-sm text-on-surface-muted tabular-nums">
                    {category.countLabel}
                  </span>
                </div>
                <h3 className="font-title text-title-md text-on-surface mb-4">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="tag-motion rounded border border-outline bg-surface px-3 py-1.5 font-label text-label-md text-on-surface hover:border-primary/50 hover:bg-primary-soft/30 hover:text-on-primary-soft"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
