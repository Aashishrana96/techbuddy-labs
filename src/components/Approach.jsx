import { useRef, useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal.js';

const STEPS = [
  {
    id: '01',
    title: 'Discover',
    duration: 'Days 1-3',
    summary:
      'We talk through users, constraints, and technical risks so version one has a sharp boundary.',
    output: 'Short scope doc and milestone list',
    points: [
      'Walk through core user flows and edge cases',
      'Flag existing API, data, or hosting constraints early',
      'Write down what is out of scope for v1',
    ],
  },
  {
    id: '02',
    title: 'Design',
    duration: 'Week 1-2',
    summary:
      'We define layout grids, color tokens, and interactive states with mobile and keyboard access considered up front.',
    output: 'Design tokens and interactive prototype',
    points: [
      'Test contrast ratios across both dark and light themes',
      'Set typography scale and 8px spacing rhythm',
      'Sketch loading, error, and empty states before coding',
    ],
  },
  {
    id: '03',
    title: 'Build',
    duration: 'Weekly cycles',
    summary:
      'Work ships in small pull requests with working preview links so you can click through real software every week.',
    output: 'Reviewed repository and preview builds',
    points: [
      'Small PRs with clear intent and zero dead code',
      'Continuous builds checked at mobile, tablet, and desktop',
      'Direct Slack or email updates from the engineer building it',
    ],
  },
  {
    id: '04',
    title: 'Ship & Support',
    duration: 'Launch + handoff',
    summary:
      'Before release we check performance, links, and error handling. Afterwards we hand off clean docs or stay on call.',
    output: 'Launch checklist, docs, and support window',
    points: [
      'Verify metadata, favicons, robots.txt, and external links',
      'Run mobile and desktop Lighthouse audits before cutover',
      'Document setup, env vars, and deployment steps',
    ],
  },
];

export function Approach() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef([]);
  const { ref, visible } = useScrollReveal();

  const activeStep = STEPS[activeIndex];

  const handleKeyDown = (event, index) => {
    let next = index;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      next = (index + 1) % STEPS.length;
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      next = (index - 1 + STEPS.length) % STEPS.length;
    } else if (event.key === 'Home') {
      next = 0;
    } else if (event.key === 'End') {
      next = STEPS.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    setActiveIndex(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="border-b border-border bg-surface-alt"
    >
      <div
        ref={ref}
        className={`reveal mx-auto max-w-content px-4 py-16 sm:px-6 sm:py-24 lg:px-8 ${
          visible ? 'is-visible' : ''
        }`}
      >
        <div className="max-w-xl">
          <p className="font-mono text-xs uppercase tracking-wider text-accent-text">
            02 / Approach
          </p>
          <h2
            id="approach-heading"
            className="mt-3 font-display text-3xl font-medium tracking-[-0.025em] text-text sm:text-4xl"
          >
            How we work.
          </h2>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div
            role="tablist"
            aria-label="Work process steps"
            className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:col-span-4 lg:grid-cols-1 lg:gap-2"
          >
            {STEPS.map((step, index) => {
              const selected = index === activeIndex;
              return (
                <button
                  key={step.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  id={`approach-tab-${step.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`approach-panel-${step.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveIndex(index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  className={`flex min-h-[44px] items-baseline gap-3 rounded-lg border px-4 py-3.5 text-left transition-colors ${
                    selected
                      ? 'border-accent bg-surface text-text shadow-card'
                      : 'border-border bg-bg text-muted hover:border-border-strong hover:bg-surface hover:text-text'
                  }`}
                >
                  <span
                    className={`font-mono text-xs font-semibold tabular-nums ${
                      selected ? 'text-accent-text' : 'text-muted'
                    }`}
                  >
                    {step.id}
                  </span>
                  <span className="text-sm font-medium sm:text-[15px]">
                    {step.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            id={`approach-panel-${activeStep.id}`}
            role="tabpanel"
            aria-labelledby={`approach-tab-${activeStep.id}`}
            className="surface-card rounded-xl p-6 sm:p-8 lg:col-span-8"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-accent-text">
                  Step {activeStep.id} of 04
                </p>
                <h3 className="mt-1 font-display text-2xl font-medium tracking-tight text-text sm:text-3xl">
                  {activeStep.title}
                </h3>
              </div>
              <span
                aria-hidden="true"
                className="select-none font-display text-6xl font-medium leading-none tracking-tight text-border-strong tabular-nums sm:text-7xl"
              >
                {activeStep.id}
              </span>
            </div>

            <p className="mt-5 max-w-[60ch] text-pretty text-sm leading-relaxed text-text sm:text-base">
              {activeStep.summary}
            </p>

            <ul className="mt-5 space-y-2.5 text-sm text-muted">
              {activeStep.points.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <dl className="mt-6 grid gap-4 border-t border-border pt-5 sm:grid-cols-2">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  Typical cadence
                </dt>
                <dd className="mt-1 text-sm font-medium text-text">
                  {activeStep.duration}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  Output
                </dt>
                <dd className="mt-1 text-sm font-medium text-text">
                  {activeStep.output}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
