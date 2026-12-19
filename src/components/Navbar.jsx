import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useScrollSpy } from '../hooks/useScrollSpy.js';
import { ThemeToggle } from './ThemeToggle.jsx';

const NAV_LINKS = [
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'approach', label: 'Approach', href: '#approach' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

const SECTION_IDS = NAV_LINKS.map((item) => item.id);

function BrandMark() {
  return (
    <svg
      width="24"
      height="24"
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
        strokeWidth="1.5"
      />
      <path
        d="M9.5 11.5h13M16 11.5v10"
        stroke="var(--text)"
        strokeWidth="2.5"
        strokeLinecap="square"
      />
      <circle cx="22.5" cy="21" r="2.5" fill="var(--accent)" />
    </svg>
  );
}

export function Navbar({ isDark, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeId = useScrollSpy(SECTION_IDS, 128);

  const menuButtonRef = useRef(null);
  const firstMobileLinkRef = useRef(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      wasOpenRef.current = true;
      firstMobileLinkRef.current?.focus();

      const onKeyDown = (event) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          setMobileOpen(false);
        }
      };

      const onResize = () => {
        if (window.innerWidth >= 768) {
          setMobileOpen(false);
        }
      };

      document.addEventListener('keydown', onKeyDown);
      window.addEventListener('resize', onResize, { passive: true });
      return () => {
        document.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('resize', onResize);
      };
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      menuButtonRef.current?.focus();
    }
    return undefined;
  }, [mobileOpen]);

  const closeMobileMenu = () => setMobileOpen(false);

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-bg transition-colors ${
        scrolled || mobileOpen
          ? 'border-b border-border'
          : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-content items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 rounded-md py-1 text-[15px] font-semibold tracking-tight text-text transition-colors hover:text-text"
        >
          <BrandMark />
          <span>TechBuddy Labs</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'true' : undefined}
                className={`relative rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-text'
                    : 'text-muted hover:text-text'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 bottom-1 h-[1.5px] bg-accent"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
          <a
            href="#contact"
            className="inline-flex h-9 items-center justify-center rounded-md bg-accent px-4 text-sm font-medium text-accent-fg transition-colors hover:bg-accent-hover"
          >
            Start a Project
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-surface text-text transition-colors hover:border-border-strong"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile"
        hidden={!mobileOpen}
        className="border-t border-border bg-bg md:hidden"
      >
        <div className="mx-auto flex max-w-content flex-col gap-1 px-4 py-4 sm:px-6">
          {NAV_LINKS.map((item, index) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                ref={index === 0 ? firstMobileLinkRef : undefined}
                href={item.href}
                onClick={closeMobileMenu}
                aria-current={isActive ? 'true' : undefined}
                className={`flex items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-surface text-text border border-border'
                    : 'text-muted hover:bg-surface hover:text-text border border-transparent'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-accent"
                  />
                )}
              </a>
            );
          })}
          <div className="mt-2 pt-3 border-t border-border">
            <a
              href="#contact"
              onClick={closeMobileMenu}
              className="flex h-10 w-full items-center justify-center rounded-md bg-accent px-4 text-sm font-medium text-accent-fg transition-colors hover:bg-accent-hover"
            >
              Start a Project
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
