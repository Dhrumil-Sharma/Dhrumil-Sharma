import { Award, Briefcase } from 'lucide-react';

export function Experience() {
  return (
    <section
      id="experience"
      className="border-b border-outline bg-surface-elevated py-section-mobile md:py-section"
    >
      <div className="reveal-item mx-auto max-w-[1200px] px-page-margin-mobile md:px-page-margin">
        <div className="mb-12 max-w-2xl">
          <span className="font-mono text-mono-sm uppercase tracking-widest text-primary">
            — Experience &amp; Achievements
          </span>
          <h2 className="mt-2 font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Where Learning Met the Real World.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Column 1: Experience */}
          <div>
            <div className="flex items-center gap-2.5 border-b border-on-surface pb-3 mb-6">
              <Briefcase className="w-4 h-4 text-primary" aria-hidden="true" />
              <h3 className="font-mono text-mono-sm uppercase tracking-widest text-on-surface">
                Experience
              </h3>
            </div>
            <div className="divide-y divide-outline">
              <div className="grid grid-cols-12 gap-4 py-5">
                <span className="col-span-3 sm:col-span-2 font-mono text-mono-sm text-primary pt-0.5 tabular-nums">
                  2024
                </span>
                <div className="col-span-9 sm:col-span-10">
                  <h4 className="font-title text-title-md text-on-surface">
                    Real-world client website projects
                  </h4>
                  <p className="mt-1 font-body text-body-md text-on-surface-muted text-pretty">
                    Designing and developing websites for real clients — from understanding requirements to shipping working sites.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-12 gap-4 py-5 border-b border-outline">
                <span className="col-span-3 sm:col-span-2 font-mono text-mono-sm text-primary pt-0.5 tabular-nums">
                  2025
                </span>
                <div className="col-span-9 sm:col-span-10">
                  <h4 className="font-title text-title-md text-on-surface">
                    Hackathons &amp; technology programmes
                  </h4>
                  <p className="mt-1 font-body text-body-md text-on-surface-muted text-pretty">
                    Taking part in hackathons and programmes to think creatively, collaborate and build new ideas.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Recognition */}
          <div>
            <div className="flex items-center gap-2.5 border-b border-on-surface pb-3 mb-6">
              <Award className="w-4 h-4 text-primary" aria-hidden="true" />
              <h3 className="font-mono text-mono-sm uppercase tracking-widest text-on-surface">
                Recognition
              </h3>
            </div>
            <div className="divide-y divide-outline">
              <div className="grid grid-cols-12 gap-4 py-5 border-b border-outline">
                <span className="col-span-3 sm:col-span-2 font-mono text-mono-sm text-primary pt-0.5 tabular-nums">
                  2025
                </span>
                <div className="col-span-9 sm:col-span-10">
                  <h4 className="font-title text-title-md text-on-surface">
                    Selected as a Google Ambassador
                  </h4>
                  <p className="mt-1 font-body text-body-md text-on-surface-muted text-pretty">
                    Selected to represent Google as an ambassador.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
