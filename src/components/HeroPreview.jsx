import { useRef, useState } from 'react';
import { Check, GitCommitHorizontal } from 'lucide-react';

const TABS = [
  { id: 'performance', label: 'Performance' },
  { id: 'uptime', label: 'Uptime' },
  { id: 'releases', label: 'Releases' },
];

// Realistic illustrative audit figures (clearly labeled as sample data in the footer)
const LIGHTHOUSE_SCORES = [
  { label: 'Performance', short: 'Perf', value: 98 },
  { label: 'Accessibility', short: 'A11y', value: 100 },
  { label: 'Best Practices', short: 'BP', value: 96 },
  { label: 'SEO', short: 'SEO', value: 100 },
];

const VITALS = [
  { metric: 'LCP', desc: 'Largest Contentful Paint', value: '1.1s', bar: 86 },
  { metric: 'INP', desc: 'Interaction to Next Paint', value: '48ms', bar: 91 },
  { metric: 'CLS', desc: 'Cumulative Layout Shift', value: '0.01', bar: 98 },
];

const UPTIME_DAYS = Array.from({ length: 28 }, (_, index) => {
  const day = index + 1;
  const degraded = day === 14 || day === 23;
  return {
    day,
    label: `Day ${day}`,
    uptime: day === 14 ? '99.12%' : day === 23 ? '99.78%' : '100.00%',
    latency: day === 14 ? '184ms' : day === 23 ? '129ms' : `${46 + ((day * 9) % 23)}ms`,
    status:
      day === 14
        ? 'Brief slow response (6m)'
        : day === 23
          ? 'Minor deploy blip (1m)'
          : 'Healthy',
    degraded,
  };
});

const LATENCY_TIERS = [
  { label: 'p50', value: '54ms' },
  { label: 'p95', value: '121ms' },
  { label: 'p99', value: '194ms' },
];

const BUILD_LOGS = [
  { time: '10:14:02', step: 'install', detail: '132 packages from lockfile', duration: '2.1s' },
  { time: '10:14:04', step: 'build', detail: 'vite bundle 57.6 kB gzip', duration: '4.3s' },
  { time: '10:14:09', step: 'check', detail: 'links and contrast verified', duration: '1.6s' },
  { time: '10:14:11', step: 'deploy', detail: 'edge alias updated', duration: '0.8s' },
];

const RELEASES = [
  { sha: 'b7e21c4', env: 'prod', note: 'fix(nav): return focus to toggle on esc', age: '3h ago' },
  { sha: '5f09a81', env: 'prod', note: 'feat(form): validate email field on blur', age: '2d ago' },
  { sha: '2d8c4f0', env: 'prev', note: 'chore(deps): bump vite to 6.4.6', age: '4d ago' },
];

export function HeroPreview() {
  const [activeTab, setActiveTab] = useState('performance');
  const [selectedDay, setSelectedDay] = useState(UPTIME_DAYS[UPTIME_DAYS.length - 1]);
  const tabRefs = useRef([]);

  const handleTabKeyDown = (event, index) => {
    let nextIndex = index;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % TABS.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + TABS.length) % TABS.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = TABS.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    setActiveTab(TABS[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <div
      className="theme-surface w-full overflow-hidden rounded-lg border border-border bg-surface"
      aria-label="Sample deployment and performance dashboard preview"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-alt px-4 py-2.5">
        <div className="flex items-center gap-2 font-mono text-xs text-muted">
          <span className="truncate text-text">client-portal</span>
          <span aria-hidden="true">/</span>
          <span>main</span>
        </div>
        <div className="inline-flex items-center gap-1.5 rounded-full border border-accent-border bg-accent-subtle px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent-text">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-accent"
          />
          <span>Healthy</span>
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Preview metrics"
        className="flex border-b border-border px-2 sm:px-4"
      >
        {TABS.map((tab, index) => {
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              id={`preview-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`preview-panel-${tab.id}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={(e) => handleTabKeyDown(e, index)}
              className={`relative px-3 py-2.5 text-xs font-medium transition-colors ${
                isSelected ? 'text-text' : 'text-muted hover:text-text'
              }`}
            >
              {tab.label}
              {isSelected && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-3 bottom-0 h-[1.5px] bg-accent"
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="p-4 sm:p-5">
        <div
          id="preview-panel-performance"
          role="tabpanel"
          aria-labelledby="preview-tab-performance"
          hidden={activeTab !== 'performance'}
          className="space-y-5"
        >
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {LIGHTHOUSE_SCORES.map((score) => (
              <div
                key={score.label}
                className="rounded-md border border-border bg-bg p-3 transition-colors hover:border-border-strong"
              >
                <div className="font-mono text-2xl font-semibold tracking-tight text-accent-text tabular-nums">
                  {score.value}
                </div>
                <div className="mt-1 text-[11px] font-medium text-muted">
                  <span className="hidden sm:inline">{score.label}</span>
                  <span className="sm:hidden">{score.short}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-3 border-t border-border pt-4">
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-muted">
              <span>Core Web Vitals</span>
              <span>Sample p75</span>
            </div>
            {VITALS.map((item) => (
              <div key={item.metric} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-semibold text-text">
                      {item.metric}
                    </span>
                    <span className="hidden text-muted sm:inline">
                      {item.desc}
                    </span>
                  </div>
                  <span className="font-mono font-medium text-text tabular-nums">
                    {item.value}
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-alt">
                  <div
                    className="h-full rounded-full bg-accent"
                    style={{ width: `${item.bar}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-border pt-3.5">
            <div className="space-y-1.5 font-mono text-[11px] leading-relaxed">
              {BUILD_LOGS.slice(1).map((log) => (
                <div
                  key={log.time}
                  className="flex items-center gap-2.5 text-muted"
                >
                  <span className="hidden shrink-0 tabular-nums sm:inline">
                    {log.time}
                  </span>
                  <Check
                    className="h-3 w-3 shrink-0 text-accent-text"
                    aria-hidden="true"
                  />
                  <span className="shrink-0 font-medium text-text">
                    {log.step}
                  </span>
                  <span className="min-w-0 flex-1 truncate">{log.detail}</span>
                  <span className="shrink-0 tabular-nums">{log.duration}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div
          id="preview-panel-uptime"
          role="tabpanel"
          aria-labelledby="preview-tab-uptime"
          hidden={activeTab !== 'uptime'}
          className="space-y-5"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <div className="font-mono text-2xl font-semibold tracking-tight text-text tabular-nums">
                99.94%
              </div>
              <div className="mt-0.5 text-xs text-muted">
                Sample 28-day availability
              </div>
            </div>
            <div className="rounded border border-border bg-bg px-2.5 py-1 font-mono text-[11px] text-muted tabular-nums">
              {selectedDay.label}:{' '}
              <span className="text-text">{selectedDay.uptime}</span>,{' '}
              {selectedDay.latency}
            </div>
          </div>

          <div>
            <div
              className="grid grid-cols-[repeat(14,minmax(0,1fr))] gap-1 sm:flex sm:items-end"
              role="group"
              aria-label="Daily uptime bars"
            >
              {UPTIME_DAYS.map((entry) => {
                const isSelected = selectedDay.day === entry.day;
                return (
                  <button
                    key={entry.day}
                    type="button"
                    onMouseEnter={() => setSelectedDay(entry)}
                    onFocus={() => setSelectedDay(entry)}
                    onClick={() => setSelectedDay(entry)}
                    aria-label={`${entry.label}: ${entry.uptime}, ${entry.status}`}
                    className={`h-8 flex-1 rounded-sm transition-transform hover:-translate-y-0.5 ${
                      entry.degraded
                        ? 'bg-border-strong'
                        : 'bg-accent hover:bg-accent-hover'
                    } ${isSelected ? 'ring-1 ring-text ring-offset-2 ring-offset-surface' : ''}`}
                  />
                );
              })}
            </div>
            <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-muted">
              <span>28 days ago</span>
              <span>{selectedDay.status}</span>
              <span>Today</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5 border-t border-border pt-4">
            {LATENCY_TIERS.map((tier) => (
              <div
                key={tier.label}
                className="rounded-md border border-border bg-bg p-3"
              >
                <div className="font-mono text-base font-semibold text-text tabular-nums">
                  {tier.value}
                </div>
                <div className="mt-1 text-[11px] text-muted">
                  {tier.label} response
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          id="preview-panel-releases"
          role="tabpanel"
          aria-labelledby="preview-tab-releases"
          hidden={activeTab !== 'releases'}
          className="space-y-4"
        >
          <div className="divide-y divide-border rounded-md border border-border bg-bg">
            {RELEASES.map((rel) => (
              <div
                key={rel.sha}
                className="flex flex-col gap-1 px-3.5 py-3 transition-colors hover:bg-surface-alt sm:flex-row sm:items-center sm:justify-between sm:gap-3"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <GitCommitHorizontal
                    className="h-3.5 w-3.5 shrink-0 text-accent-text"
                    aria-hidden="true"
                  />
                  <span className="shrink-0 font-mono text-xs font-medium text-text tabular-nums">
                    {rel.sha}
                  </span>
                  <span className="truncate text-xs text-muted">
                    {rel.note}
                  </span>
                </div>
                <div className="flex shrink-0 items-center gap-2 pl-5 sm:pl-0">
                  <span className="rounded border border-border px-1.5 py-0.5 font-mono text-[10px] uppercase text-muted">
                    {rel.env}
                  </span>
                  <span className="font-mono text-[11px] text-muted tabular-nums">
                    {rel.age}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-md border border-border bg-bg p-3.5 font-mono text-[11px]">
            <div className="mb-2 flex items-center justify-between text-muted">
              <span>Latest build log</span>
              <span className="tabular-nums">total 8.8s</span>
            </div>
            <div className="space-y-1.5">
              {BUILD_LOGS.map((log) => (
                <div key={log.time} className="flex items-center gap-2 text-muted">
                  <span className="hidden shrink-0 tabular-nums sm:inline">
                    {log.time}
                  </span>
                  <Check
                    className="h-3 w-3 shrink-0 text-accent-text"
                    aria-hidden="true"
                  />
                  <span className="shrink-0 text-text">{log.step}</span>
                  <span className="min-w-0 flex-1 truncate">{log.detail}</span>
                  <span className="shrink-0 tabular-nums">{log.duration}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-border bg-surface-alt px-4 py-2 font-mono text-[11px] text-muted">
        <span>Sample data only</span>
        <span className="tabular-nums">env: demo</span>
      </div>
    </div>
  );
}
