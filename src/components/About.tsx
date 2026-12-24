import { Terminal } from 'lucide-react';

export function About() {
  return (
    <section
      id="about"
      className="border-b border-outline bg-surface-elevated py-section-mobile md:py-section"
    >
      <div className="reveal-item mx-auto max-w-[1200px] px-page-margin-mobile md:px-page-margin">
        <div className="mb-10 max-w-2xl">
          <span className="font-mono text-mono-sm uppercase tracking-widest text-primary">
            About Me
          </span>
          <h2 className="mt-2 font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            More Than Just Writing Code.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5 font-body text-body-lg text-on-surface-muted text-pretty">
            <p>
              I&apos;m someone who genuinely enjoys exploring how technology works and how it can solve everyday problems.
            </p>
            <p>
              My journey began with curiosity about programming and gradually evolved into web development, real-world projects and exploring artificial intelligence.
            </p>
            <p>
              I enjoy working across different areas of technology, learning new tools and transforming concepts into practical digital experiences.
            </p>
            <p className="text-on-surface">
              For me, development is not just about writing code. It&apos;s about understanding problems, thinking critically and building something useful.
            </p>
          </div>

          <div className="lg:col-span-5">
            <aside className="rounded-md border border-outline bg-surface p-6">
              <header className="mb-5 flex items-center justify-between border-b border-outline pb-4">
                <div>
                  <h3 className="font-title text-title-md text-on-surface">Profile Snapshot</h3>
                  <p className="font-body text-body-sm text-on-surface-muted">
                    Identity &amp; Focus
                  </p>
                </div>
                <Terminal className="w-5 h-5 text-primary" aria-hidden="true" />
              </header>

              <dl className="space-y-4">
                <div className="flex flex-col gap-0.5">
                  <dt className="font-mono text-mono-sm text-on-surface-muted">NAME</dt>
                  <dd className="font-label text-label-lg text-on-surface">Dhrumil Sharma</dd>
                </div>
                <div className="flex flex-col gap-0.5 border-t border-outline pt-3">
                  <dt className="font-mono text-mono-sm text-on-surface-muted">ROLE</dt>
                  <dd className="font-label text-label-lg text-on-surface">
                    Creative Developer &amp; Builder
                  </dd>
                </div>
                <div className="flex flex-col gap-0.5 border-t border-outline pt-3">
                  <dt className="font-mono text-mono-sm text-on-surface-muted">INTERESTS</dt>
                  <dd className="font-body text-body-md text-on-surface">
                    Web Development, AI, Automation, Technology
                  </dd>
                </div>
                <div className="flex flex-col gap-0.5 border-t border-outline pt-3">
                  <dt className="font-mono text-mono-sm text-on-surface-muted">CURRENT FOCUS</dt>
                  <dd className="font-body text-body-md text-primary">
                    Exploring and building with AI
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
