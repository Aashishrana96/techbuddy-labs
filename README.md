# TechBuddy Labs Landing Page

I built this landing page for **TechBuddy Labs** as my Web Developer practical assessment submission. The goal was a calm, readable studio site that holds up under inspection from other engineers: clean markup, working keyboard controls, solid contrast in both themes, and no broken links or filler.

Live Preview: `<LIVE_URL_AFTER_DEPLOY>` (to be filled after deploy)
GitHub Repository: https://github.com/Aashishrana96/techbuddy-labs

## Stack

- React 18 and Vite 6
- Tailwind CSS v3 backed by CSS custom property tokens
- `lucide-react` for UI icons
- `@fontsource-variable/inter` (self-hosted Inter Variable, so there are no external font requests)

## Decisions and Features

- **Design restraint:** No gradients, glow effects, glassmorphism, or stock images. Services sit in a numbered ruled list (`01` to `04`) with hairline dividers instead of four identical cards, and the Approach section uses an asymmetric two-column layout so sections do not repeat the same rhythm.
- **No-flash theming:** Dark mode is the default. An inline script in `index.html` checks `localStorage` inside `try/catch` before React mounts, sets the `dark` class and `color-scheme`, and keeps `theme-color` in sync. In light mode I used `#047857` instead of `#059669` so accent text and button labels pass WCAG AA contrast.
- **Navigation:** Sticky header with a scroll-spy active indicator, `scroll-margin-top` on section anchors, and a hairline border that appears after scrolling. On mobile, opening the menu moves focus to the first link, `Escape` closes it and returns focus to the toggle button, and clicking a link closes it.
- **Hero preview widget:** Plain HTML/CSS mock telemetry panel with sample data (`Performance`, `Uptime`, `Releases`), keyboard arrow navigation across tabs, and interactive uptime bars.
- **Contact form:** Visible labels, `autocomplete` attributes, `noValidate`, blur/submit validation linked via `aria-describedby` and `aria-invalid`, focus jump to the first invalid field, ~1.2s simulated async submit with a spinner, and a `role="status"` success message. Replacing `submitInquiry` in `src/components/ContactForm.jsx` with a `fetch` call wires it to Formspree or any backend endpoint in one line.
- **Accessibility and motion:** Skip-to-content link, `:focus-visible` outlines, semantic landmarks, one `<h1>`, and global `prefers-reduced-motion` handling.

## Local Setup

```bash
npm install
npm run dev      # local dev server
npm run build    # production build to dist/
npm run preview  # serve dist/ locally
```

## Checking Links After Deploy

I included a small zero-dependency crawler script you can run against any local or live URL:

```bash
node scripts/check-links.mjs https://your-deployed-url.vercel.app
```

It checks every `<a href>`, `<link href>`, and internal `#id` target, reports non-2xx/3xx responses, and exits non-zero if anything fails.

## Project Structure

```text
├── public/
│   └── favicon.svg
├── scripts/
│   └── check-links.mjs
├── src/
│   ├── components/
│   │   ├── Approach.jsx
│   │   ├── ContactForm.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── HeroPreview.jsx
│   │   ├── Navbar.jsx
│   │   ├── Services.jsx
│   │   └── ThemeToggle.jsx
│   ├── hooks/
│   │   ├── useScrollSpy.js
│   │   └── useTheme.js
│   ├── lib/
│   │   └── validation.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
├── README.md
└── SUBMISSION.txt
```

## Deployment

### Vercel
1. Push this repo to `https://github.com/Aashishrana96/techbuddy-labs`.
2. Import the repository at https://vercel.com/new.
3. Keep the auto-detected Vite settings (`npm run build` and `dist`), then deploy.
4. Confirm the final live URL and update it in `README.md` and `SUBMISSION.txt`.

### Netlify
1. Import the GitHub repository in Netlify.
2. Use build command `npm run build` and publish directory `dist`.
3. Deploy and verify every link against the live URL with `node scripts/check-links.mjs <url>`.
