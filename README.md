# TechBuddy Labs Landing Page

I built this landing page for **TechBuddy Labs** as my Web Developer practical assessment submission. The goal was a calm, readable studio site with its own identity rather than a dark zinc SaaS template: warm off-white paper in light mode, warm charcoal in dark mode, Bricolage Grotesque paired with Inter, and real interactive tools that stay lightweight.

Live Preview: https://techbuddy-labs.vercel.app
GitHub Repository: https://github.com/Aashishrana96/techbuddy-labs

## Stack

- React 18 and Vite 6
- Tailwind CSS v3 backed by CSS custom property tokens
- `lucide-react` for UI icons
- `@fontsource-variable/inter` and `@fontsource-variable/bricolage-grotesque` (self-hosted, zero CDN requests)

## What Is Inside

- **Warm light and dark themes:** Dark by default (`#10100f` charcoal with warm `#f5f4ef` ink) and a readable paper light mode (`#f6f5f1` off-white, white elevated surfaces with hairline borders and soft shadows, `#18181b` ink, `#047857` emerald accent). An inline script in `index.html` applies the saved theme before React mounts so there is no flash.
- **Custom brand mark and editorial type:** Inter for UI copy paired with Bricolage Grotesque Variable for display headings, plus a custom inline SVG `BrandMark` shared with the favicon.
- **Interactive project estimator:** Pick a project type, rough screen/endpoint count, and pace to see a delivery estimate and suggested stack. Clicking **Discuss this project** scrolls to the Contact form and selects the matching Project Type (leaving Message blank for your own words).
- **Expandable Services accordion:** Four ruled rows (`01` to `04`) that expand one at a time with `aria-expanded` and `aria-controls` to show details, deliverables, and tags.
- **Interactive Approach panel:** Clickable process steps with arrow-key tab navigation, oversized step numbers, and per-step checkpoints.
- **Command palette (`Ctrl K` / `Cmd K`):** Jump to sections, toggle theme, or open the Contact form. Traps focus while open and closes with `Escape`.
- **Subtle scroll reveal:** `IntersectionObserver` fade/translate transitions that disable automatically under `prefers-reduced-motion`.
- **Accessible contact form with optional Formspree delivery:** Visible labels, `autocomplete`, `noValidate`, blur/submit validation, focus jump to the first invalid field, hidden honeypot (`_gotcha`), retryable inline error preserving input, spinner, `role="status"` confirmation card, and reset returning focus to Full Name.

## Local Setup

```bash
npm install
npm run dev      # local dev server
npm run build    # production build to dist/
npm run preview  # serve dist/ locally
```

## Connecting Real Email (Formspree)

The contact form reads `import.meta.env.VITE_FORM_ENDPOINT`. When unset, it falls back safely to a simulated ~1.2s submit so the demo never breaks.

1. Create a form at https://formspree.io and copy its endpoint URL (`https://formspree.io/f/<id>`).
2. Copy `.env.example` to `.env` (gitignored) and set your real URL:
   ```bash
   VITE_FORM_ENDPOINT=https://formspree.io/f/your_form_id
   ```
3. In Vercel, add `VITE_FORM_ENDPOINT` under **Project Settings -> Environment Variables** for **Production**, then redeploy so Vite bakes the variable into the bundle.

Never commit `.env` to git.

## Checking Links After Deploy

```bash
node scripts/check-links.mjs https://techbuddy-labs.vercel.app --source
```

## Project Structure

```text
├── public/
│   ├── favicon.svg
│   └── robots.txt
├── scripts/
│   └── check-links.mjs
├── src/
│   ├── components/
│   │   ├── Approach.jsx
│   │   ├── BrandMark.jsx
│   │   ├── CommandPalette.jsx
│   │   ├── ContactForm.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── HeroEstimator.jsx
│   │   ├── Navbar.jsx
│   │   ├── Services.jsx
│   │   └── ThemeToggle.jsx
│   ├── hooks/
│   │   ├── useScrollReveal.js
│   │   ├── useScrollSpy.js
│   │   └── useTheme.js
│   ├── lib/
│   │   ├── estimator.js
│   │   └── validation.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── index.html
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
├── README.md
└── SUBMISSION.txt
```
