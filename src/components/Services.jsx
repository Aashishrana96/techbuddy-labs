import { ArrowUpRight } from 'lucide-react';

const SERVICES = [
  {
    number: '01',
    title: 'Web Application Engineering',
    description:
      'React and Next.js apps structured so your team can keep adding features months after launch.',
    tags: ['React', 'Next.js', 'TypeScript'],
    primary: true,
  },
  {
    number: '02',
    title: 'UI/UX Systems & Responsive Design',
    description:
      'Shared components, spacing tokens, and layouts tested on small phones before wide monitors.',
    tags: ['Design Tokens', 'Tailwind CSS', 'WCAG AA'],
  },
  {
    number: '03',
    title: 'API Integration & Backend Architecture',
    description:
      'REST and GraphQL endpoints, auth flows, and data models shaped around actual usage.',
    tags: ['Node.js', 'PostgreSQL', 'REST / GraphQL'],
  },
  {
    number: '04',
    title: 'Performance, Reliability & Maintenance',
    description:
      'Core Web Vitals fixes, dependency upgrades, and steady upkeep after launch.',
    tags: ['Web Vitals', 'CI/CD', 'Monitoring'],
  },
];

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-b border-border"
    >
      <div className="mx-auto max-w-content px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="max-w-xl">
          <p className="font-mono text-xs uppercase tracking-wider text-accent-text">
            01 / Services
          </p>
          <h2
            id="services-heading"
            className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-text sm:text-4xl"
          >
            What we take on.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">
            We stay focused on web engineering work we know inside out, from
            first component to production monitoring.
          </p>
        </div>

        <ol className="mt-12 divide-y divide-border border-y border-border">
          {SERVICES.map((service) => (
            <li
              key={service.number}
              className="group cursor-default transition-[border-color,background-color] duration-150 hover:bg-surface"
            >
              <div className="grid gap-4 py-7 transition-transform duration-200 ease-out group-hover:translate-x-0.5 sm:py-8 lg:grid-cols-12 lg:items-start lg:gap-8 lg:px-3">
                <div className="flex items-center justify-between lg:col-span-1 lg:block">
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      service.primary
                        ? 'font-semibold text-accent-text'
                        : 'text-muted'
                    }`}
                  >
                    {service.number}
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 text-muted transition-[color,transform] duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-text lg:hidden"
                  />
                </div>

                <div className="lg:col-span-6">
                  <h3 className="text-lg font-semibold tracking-tight text-text sm:text-xl">
                    {service.title}
                  </h3>
                  <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-muted sm:text-[15px]">
                    {service.description}
                  </p>
                </div>

                <div className="flex items-start justify-between gap-4 lg:col-span-5 lg:justify-end">
                  <ul
                    aria-label={`${service.title} technologies`}
                    className="flex flex-wrap gap-2 lg:justify-end"
                  >
                    {service.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded border border-border bg-bg px-2.5 py-1 font-mono text-[11px] font-medium text-muted transition-colors group-hover:border-border-strong"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="mt-1 hidden h-4 w-4 shrink-0 text-muted transition-[color,transform] duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-text lg:block"
                  />
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
