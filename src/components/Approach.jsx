const STEPS = [
  {
    number: '01',
    title: 'Discover',
    description:
      'We talk through users, constraints, and technical risks so everyone agrees on what version one needs to do.',
    deliverable: 'Short scope doc',
  },
  {
    number: '02',
    title: 'Design',
    description:
      'We define layout grids, color tokens, and states with mobile and keyboard access considered up front.',
    deliverable: 'UI spec & tokens',
  },
  {
    number: '03',
    title: 'Build',
    description:
      'Work ships in small pull requests with working preview links so you can test real software every week.',
    deliverable: 'Reviewed codebase',
  },
  {
    number: '04',
    title: 'Ship & Support',
    description:
      'Before launch we check performance, links, and alerts. Afterwards we hand off clean docs or stay on call.',
    deliverable: 'Launch checklist & handoff',
  },
];

export function Approach() {
  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="border-b border-border bg-surface"
    >
      <div className="mx-auto max-w-content px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-wider text-accent-text">
              02 / Approach
            </p>
            <h2
              id="approach-heading"
              className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-text sm:text-4xl"
            >
              How we work.
            </h2>
            <p className="mt-3 max-w-[36ch] text-sm leading-relaxed text-muted sm:text-[15px]">
              Four plain steps. You always know what is being built and what
              comes next.
            </p>
          </div>

          <div className="lg:col-span-8">
            <ol className="divide-y divide-border border-y border-border">
              {STEPS.map((step) => (
                <li
                  key={step.number}
                  className="grid gap-3 py-6 sm:grid-cols-12 sm:gap-6 sm:py-7"
                >
                  <div className="flex items-baseline gap-3 sm:col-span-4">
                    <span className="font-mono text-xs font-semibold text-accent-text tabular-nums">
                      {step.number}
                    </span>
                    <h3 className="text-lg font-semibold tracking-tight text-text">
                      {step.title}
                    </h3>
                  </div>

                  <div className="sm:col-span-8">
                    <p className="text-sm leading-relaxed text-muted sm:text-[15px]">
                      {step.description}
                    </p>
                    <p className="mt-2.5 font-mono text-[11px] text-text">
                      Output: <span className="text-muted">{step.deliverable}</span>
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
