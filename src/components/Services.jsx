import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal.js';

const SERVICES = [
  {
    id: '01',
    title: 'Web Application Engineering',
    summary:
      'React and Next.js apps structured so your team can keep shipping months after launch.',
    details:
      'We focus on predictable data flow, small composable modules, and clear state boundaries. Instead of burying business logic inside UI templates, we separate concerns so future hires can read and extend the app safely.',
    deliverables: [
      'Component architecture and routing setup',
      'Core feature build with responsive layouts',
      'Automated validation and release checks',
    ],
    tags: ['React', 'Next.js', 'TypeScript'],
  },
  {
    id: '02',
    title: 'UI/UX Systems & Responsive Design',
    summary:
      'Shared components, spacing tokens, and layouts tested on small phones before wide monitors.',
    details:
      'Good design systems remove guesswork for both engineers and designers. We establish color, spacing, and typography tokens in CSS variables, then ship reusable primitives with keyboard focus states and verified contrast built in.',
    deliverables: [
      'CSS token system supporting light and dark themes',
      'Reusable accessible component set',
      'Viewport QA across 375px, 768px, and desktop',
    ],
    tags: ['Design Tokens', 'Tailwind CSS', 'WCAG AA'],
  },
  {
    id: '03',
    title: 'API Integration & Backend Architecture',
    summary:
      'REST and GraphQL endpoints, auth flows, and data models shaped around actual usage.',
    details:
      'We build predictable API contracts with clear error responses, input validation at the boundary, and database schemas that match how your product queries data. No premature microservices when a single clean service handles the load.',
    deliverables: [
      'API contract design and input validation',
      'Database migrations and query indexing',
      'Webhook, third-party, and auth integration',
    ],
    tags: ['Node.js', 'PostgreSQL', 'REST / GraphQL'],
  },
  {
    id: '04',
    title: 'Performance, Reliability & Maintenance',
    summary:
      'Core Web Vitals fixes, dependency upgrades, and steady upkeep after launch.',
    details:
      'Most slow apps have a handful of measurable bottlenecks: bloated bundles, unoptimized assets, or layout shifts on font load. We profile what users actually wait on, fix the root causes, and leave behind simple monitoring and runbooks.',
    deliverables: [
      'Bundle, font, and Core Web Vitals audit',
      'Dependency hygiene and CI build checks',
      'Post-launch bug fixes and documentation',
    ],
    tags: ['Web Vitals', 'CI/CD', 'Monitoring'],
  },
];

export function Services() {
  const [openId, setOpenId] = useState('01');
  const { ref, visible } = useScrollReveal();

  const toggleItem = (id) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-b border-border"
    >
      <div
        ref={ref}
        className={`reveal mx-auto max-w-content px-4 py-16 sm:px-6 sm:py-24 lg:px-8 ${
          visible ? 'is-visible' : ''
        }`}
      >
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-wider text-accent-text">
              01 / Services
            </p>
            <h2
              id="services-heading"
              className="mt-3 text-balance font-display text-3xl font-medium tracking-[-0.025em] text-text sm:text-4xl"
            >
              What we take on.
            </h2>
          </div>
          <p className="text-pretty text-sm leading-relaxed text-muted sm:text-[15px] lg:col-span-5 lg:text-right">
            Select any row to inspect how we work and what you receive at
            handoff.
          </p>
        </div>

        <div className="mt-12 divide-y divide-border border-y border-border">
          {SERVICES.map((service) => {
            const isOpen = openId === service.id;
            const triggerId = `service-trigger-${service.id}`;
            const panelId = `service-panel-${service.id}`;

            return (
              <div
                key={service.id}
                className={`border-l-2 transition-colors ${
                  isOpen
                    ? 'border-l-accent bg-surface shadow-card'
                    : 'border-l-transparent hover:bg-surface'
                }`}
              >
                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(service.id)}
                    className="grid w-full grid-cols-[auto_1fr_auto] items-start gap-4 px-2 py-6 text-left transition-colors sm:items-center sm:gap-6 sm:px-4 sm:py-7 lg:grid-cols-[88px_1fr_auto]"
                  >
                    <span
                      className={`font-display text-3xl font-medium leading-none tracking-tight tabular-nums sm:text-4xl ${
                        isOpen ? 'text-accent-text' : 'text-muted'
                      }`}
                    >
                      {service.id}
                    </span>

                    <div className="min-w-0">
                      <span className="block font-display text-lg font-medium tracking-tight text-text sm:text-xl">
                        {service.title}
                      </span>
                      <span className="mt-1.5 block max-w-[62ch] text-pretty text-sm leading-relaxed text-muted">
                        {service.summary}
                      </span>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border transition-colors sm:mt-0 ${
                        isOpen
                          ? 'border-accent bg-accent-subtle text-accent-text'
                          : 'border-border bg-bg text-muted'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  hidden={!isOpen}
                  className="px-2 pb-7 sm:px-4 sm:pb-8 lg:pl-[128px]"
                >
                  <div className="grid gap-6 border-t border-border pt-5 lg:grid-cols-12 lg:gap-8">
                    <div className="lg:col-span-7">
                      <p className="text-sm leading-relaxed text-text">
                        {service.details}
                      </p>
                      <ul
                        aria-label={`${service.title} technologies`}
                        className="mt-4 flex flex-wrap gap-2"
                      >
                        {service.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded border border-border bg-surface-alt px-2.5 py-1 font-mono text-[11px] font-medium text-text"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="lg:col-span-5">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                        Typical deliverables
                      </p>
                      <ul className="mt-2.5 space-y-2 text-sm text-muted">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
