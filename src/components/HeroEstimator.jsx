import { useMemo, useState } from 'react';
import { ArrowDownRight } from 'lucide-react';
import {
  calculateEstimate,
  ESTIMATOR_TYPES,
  SCREEN_OPTIONS,
  TIMELINE_OPTIONS,
} from '../lib/estimator.js';

function OptionButton({ selected, onClick, children, className = '' }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`rounded-md border px-3 py-2 text-xs font-medium transition-colors ${
        selected
          ? 'border-accent bg-accent-subtle text-accent-text'
          : 'border-border bg-bg text-muted hover:border-border-strong hover:text-text'
      } ${className}`}
    >
      {children}
    </button>
  );
}

export function HeroEstimator({ onDiscussProject }) {
  const [typeId, setTypeId] = useState('web-app');
  const [screenId, setScreenId] = useState('medium');
  const [timelineId, setTimelineId] = useState('standard');

  const estimate = useMemo(
    () => calculateEstimate(typeId, screenId, timelineId),
    [typeId, screenId, timelineId]
  );

  const handleDiscuss = () => {
    onDiscussProject({
      projectType: estimate.type.formType,
      message: estimate.prefillMessage,
    });
  };

  return (
    <aside
      id="estimator"
      aria-labelledby="estimator-heading"
      className="surface-card rounded-xl p-5 sm:p-6"
    >
      <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-accent-text">
            Quick scope estimator
          </p>
          <h2
            id="estimator-heading"
            className="mt-1 font-display text-xl font-medium tracking-tight text-text"
          >
            Rough out a project
          </h2>
        </div>
        <span className="shrink-0 whitespace-nowrap rounded-full border border-border bg-surface-alt px-2.5 py-1 font-mono text-[11px] text-muted">
          No email needed
        </span>
      </div>

      <div className="mt-5 space-y-4">
        <fieldset>
          <legend className="mb-2 text-xs font-medium text-text">
            What are you building?
          </legend>
          <div className="grid grid-cols-2 gap-2">
            {ESTIMATOR_TYPES.map((item) => (
              <OptionButton
                key={item.id}
                selected={typeId === item.id}
                onClick={() => setTypeId(item.id)}
                className="text-left"
              >
                {item.label}
              </OptionButton>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-2 text-xs font-medium text-text">
            Pages, screens, or endpoints
          </legend>
          <div className="grid grid-cols-4 gap-2">
            {SCREEN_OPTIONS.map((item) => (
              <OptionButton
                key={item.id}
                selected={screenId === item.id}
                onClick={() => setScreenId(item.id)}
                className="font-mono tabular-nums"
              >
                {item.label}
              </OptionButton>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-2 text-xs font-medium text-text">
            Target pace
          </legend>
          <div className="grid grid-cols-3 gap-2">
            {TIMELINE_OPTIONS.map((item) => (
              <OptionButton
                key={item.id}
                selected={timelineId === item.id}
                onClick={() => setTimelineId(item.id)}
              >
                {item.label}
              </OptionButton>
            ))}
          </div>
        </fieldset>
      </div>

      <div
        aria-live="polite"
        className="mt-5 rounded-lg border border-border bg-surface-alt p-4"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
            Estimated delivery
          </span>
          <span className="font-display text-2xl font-medium tracking-tight text-accent-text tabular-nums">
            {estimate.rangeLabel}
          </span>
        </div>

        <p className="mt-2 text-xs leading-relaxed text-muted">
          {estimate.summaryNote} {estimate.timeline.note}
        </p>

        <ul
          aria-label="Suggested stack"
          className="mt-3 flex flex-wrap gap-1.5"
        >
          {estimate.stack.map((tech) => (
            <li
              key={tech}
              className="rounded border border-border bg-surface px-2 py-0.5 font-mono text-[11px] text-text"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>

      <button
        type="button"
        onClick={handleDiscuss}
        className="group mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-accent px-4 text-sm font-medium text-accent-fg transition-colors hover:bg-accent-hover"
      >
        <span>Discuss this project</span>
        <ArrowDownRight
          className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
          aria-hidden="true"
        />
      </button>
    </aside>
  );
}
