export const ESTIMATOR_TYPES = [
  { id: 'web-app', label: 'Web App', formType: 'Web App', baseWeeks: [4, 6] },
  { id: 'landing', label: 'Landing Page', formType: 'Landing Page', baseWeeks: [1, 2] },
  { id: 'api', label: 'API/Backend', formType: 'API/Backend', baseWeeks: [3, 5] },
  { id: 'redesign', label: 'Redesign', formType: 'Redesign', baseWeeks: [2, 4] },
];

export const SCREEN_OPTIONS = [
  { id: 'small', label: '1-3', desc: 'Compact scope', addWeeks: [0, 0] },
  { id: 'medium', label: '4-8', desc: 'Core product', addWeeks: [1, 2] },
  { id: 'large', label: '9-15', desc: 'Multi-flow', addWeeks: [3, 4] },
  { id: 'xl', label: '16+', desc: 'Full platform', addWeeks: [5, 7] },
];

export const TIMELINE_OPTIONS = [
  { id: 'relaxed', label: 'Flexible', factor: 1.15, note: 'Steady weekly milestones with extra review buffer.' },
  { id: 'standard', label: 'Standard', factor: 1.0, note: 'Balanced pace for build, testing, and feedback.' },
  { id: 'focused', label: 'Focused', factor: 0.85, note: 'Prioritizes version-one features to hit a tight target date.' },
];

const STACK_BY_TYPE = {
  'web-app': ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
  landing: ['React', 'Vite', 'Tailwind CSS', 'Self-hosted fonts'],
  api: ['Node.js', 'PostgreSQL', 'REST / GraphQL', 'Automated tests'],
  redesign: ['Design tokens', 'React', 'Tailwind CSS', 'WCAG AA audit'],
};

const NOTE_BY_TYPE = {
  'web-app': 'Covers architecture, UI states, responsive QA, and launch handoff.',
  landing: 'Covers layout, responsive build, metadata, and performance tuning.',
  api: 'Covers schema design, typed endpoints, auth boundaries, and documentation.',
  redesign: 'Covers token refresh, component cleanup, accessibility fixes, and migration.',
};

export function calculateEstimate(typeId, screenId, timelineId) {
  const type = ESTIMATOR_TYPES.find((item) => item.id === typeId) || ESTIMATOR_TYPES[0];
  const screens = SCREEN_OPTIONS.find((item) => item.id === screenId) || SCREEN_OPTIONS[1];
  const timeline = TIMELINE_OPTIONS.find((item) => item.id === timelineId) || TIMELINE_OPTIONS[1];

  const rawMin = (type.baseWeeks[0] + screens.addWeeks[0]) * timeline.factor;
  const rawMax = (type.baseWeeks[1] + screens.addWeeks[1]) * timeline.factor;

  const minWeeks = Math.max(1, Math.round(rawMin));
  const maxWeeks = Math.max(minWeeks + 1, Math.round(rawMax));

  const stack = STACK_BY_TYPE[type.id] || STACK_BY_TYPE['web-app'];
  const summaryNote = NOTE_BY_TYPE[type.id] || NOTE_BY_TYPE['web-app'];

  return {
    type,
    screens,
    timeline,
    rangeLabel: `${minWeeks}-${maxWeeks} weeks`,
    stack,
    summaryNote,
    prefillMessage: `Project scope from estimator:\n- Type: ${type.label}\n- Screens / endpoints: ${screens.label} (${screens.desc.toLowerCase()})\n- Pace: ${timeline.label} (${minWeeks}-${maxWeeks} weeks rough estimate)\n\nAdditional context: `,
  };
}
