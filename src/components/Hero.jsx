import { ArrowRight } from 'lucide-react';
import { HeroEstimator } from './HeroEstimator.jsx';

/*
 * Headline options:
 * 1. "We build web apps that stay up and hold up." (used - direct, grounded, memorable)
 * 2. "Software built cleanly enough to hand to your own team."
 */
export function Hero({ onDiscussProject }) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="border-b border-border"
    >
      <div className="mx-auto max-w-content px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-muted shadow-card">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-accent"
              />
              <span>Taking on new projects</span>
            </div>

            <h1
              id="hero-heading"
              className="mt-6 max-w-[14ch] text-balance font-display text-4xl font-semibold tracking-[-0.035em] text-text sm:text-5xl sm:leading-[1.06] lg:text-[56px]"
            >
              We build web apps that stay up and hold up.
            </h1>

            <p className="mt-5 max-w-[46ch] text-pretty text-base leading-relaxed text-muted sm:text-[17px]">
              TechBuddy Labs builds fast, readable web products for startups
              that want to ship early without inheriting a brittle codebase.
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
                className="inline-flex h-11 items-center justify-center rounded-md border border-border bg-surface px-5 text-sm font-medium text-text shadow-card transition-colors hover:border-border-strong hover:bg-surface-alt"
              >
                Explore Services
              </a>
            </div>

            <dl className="mt-10 grid max-w-sm grid-cols-2 gap-6 border-t border-border pt-5">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  Core stack
                </dt>
                <dd className="mt-1 text-sm font-medium text-text">
                  React, Node, APIs
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  Reply window
                </dt>
                <dd className="mt-1 text-sm font-medium text-text">
                  Within 1 business day
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-6">
            <HeroEstimator onDiscussProject={onDiscussProject} />
          </div>
        </div>
      </div>
    </section>
  );
}
