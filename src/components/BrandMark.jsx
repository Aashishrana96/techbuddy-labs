export function BrandMark({ size = 26 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        x="0.75"
        y="0.75"
        width="30.5"
        height="30.5"
        rx="6.25"
        fill="var(--surface)"
        stroke="var(--border-strong)"
        strokeWidth="1.25"
      />
      <path d="M8.5 11.5L12.75 7.25v17.5L8.5 20.5v-9Z" fill="var(--text)" />
      <path
        d="M15.5 8h7.75v3.5H15.5V8Zm0 6.5h5.25a3.25 3.25 0 0 1 0 6.5H15.5v-6.5Z"
        stroke="var(--text)"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <circle cx="22" cy="23.5" r="2.25" fill="var(--accent)" />
    </svg>
  );
}
