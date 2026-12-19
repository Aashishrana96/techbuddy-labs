import { ArrowRight } from 'lucide-react';
import { HeroPreview } from './HeroPreview.jsx';

/*
 * Headline options:
 * 1. "We build web apps that stay up and hold up." (used - plain, concrete, confident)
 * 2. "Dependable web products, engineered to last."
 */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="border-b border-border"
    >
      <div className="mx-auto max-w-content px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8 lg:pb-28 lg:pt-24">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-muted">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-accent"
              />
              <span>Taking on new projects</span>
            </div>

            <h1
              id="hero-heading"
              className="mt-5 max-w-[14ch] text-4xl font-semibold tracking-[-0.035em] text-text sm:text-5xl sm:leading-[1.06] lg:text-[52px]"
            >
              We build web apps that stay up and hold up.
            </h1>

            <p className="mt-5 max-w-[48ch] text-base leading-relaxed text-muted sm:text-[17px]">
              TechBuddy Labs builds web products that load fast and make sense
              to the people using them. Most of our clients are startups that
              want to ship quickly without inheriting a messy codebase.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#contact"
                className="group inline-flex h-11 items-center justify-center gap-2 rounded-md bg-accent px-5 text-sm font-medium text-accent-fg transition-colors hover:bg-accent-hover"
              >
                <span>Work With Us</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href="#services"
                className="inline-flex h-11 items-center justify-center rounded-md border border-border bg-surface px-5 text-sm font-medium text-text transition-colors hover:border-border-strong hover:bg-surface-alt"
              >
                Explore Services
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-border pt-5 font-mono text-xs text-muted">
              <span>
                Focus: <span className="text-text">React, Node, APIs</span>
              </span>
              <span>
                Typical reply: <span className="text-text">1 business day</span>
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <HeroPreview />
          </div>
        </div>
      </div>
    </section>
  );
}
