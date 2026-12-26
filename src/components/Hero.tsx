import { ArrowDown, ArrowDownRight } from 'lucide-react';
import { HeroCodeEditor } from './HeroCodeEditor';

export function Hero() {
  return (
    <section id="home" className="border-b border-outline bg-surface">
      <div className="mx-auto max-w-[1200px] px-page-margin-mobile md:px-page-margin pt-16 pb-12 md:pt-24 md:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-10">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col items-start gap-6">
            <span className="font-mono text-mono-sm uppercase tracking-widest text-primary">
              HELLO, I&apos;M DHRUMIL SHARMA
            </span>

            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Building ideas into meaningful digital experiences.
            </h1>

            <p className="max-w-prose font-body text-body-lg text-on-surface-muted text-pretty">
              I&apos;m a creative developer exploring the intersection of web development, software, and artificial intelligence. I enjoy learning, experimenting and building solutions that make a difference.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="group btn-motion inline-flex items-center justify-center gap-2 rounded bg-primary px-6 py-3 text-on-primary font-label text-label-lg whitespace-nowrap shrink-0 hover:bg-primary-hover hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <span>Explore My Work</span>
                <ArrowDownRight
                  className="w-4 h-4 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#contact"
                className="btn-motion inline-flex items-center justify-center gap-2 rounded border border-outline bg-surface-elevated px-6 py-3 text-on-surface font-label text-label-lg whitespace-nowrap shrink-0 hover:border-outline-strong hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <span>Let&apos;s Connect</span>
              </a>
            </div>

            <div className="flex items-center gap-2.5 pt-2">
              <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
              <span className="font-body text-body-sm text-on-surface-muted">
                Currently learning, building &amp; exploring.
              </span>
            </div>
          </div>

          {/* Right Column: Live Animated Code Editor */}
          <HeroCodeEditor />
        </div>

        {/* Subtle Scroll Indicator */}
        <div className="mt-14 flex justify-center">
          <a
            href="#about"
            className="inline-flex items-center gap-2 font-mono text-mono-sm text-on-surface-muted transition-colors duration-150 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
