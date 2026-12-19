import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ExternalLink, Moon, Search, Sun, X } from 'lucide-react';

export function CommandPalette({ open, onClose, isDark, onToggleTheme }) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const dialogRef = useRef(null);
  const inputRef = useRef(null);
  const previousFocusRef = useRef(null);

  const actions = useMemo(
    () => [
      {
        id: 'estimator',
        label: 'Open project estimator',
        group: 'Jump',
        hint: '#estimator',
        icon: ArrowRight,
        run: () => {
          document.getElementById('estimator')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'services',
        label: 'Go to Services',
        group: 'Jump',
        hint: '#services',
        icon: ArrowRight,
        run: () => {
          document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'approach',
        label: 'Go to Approach',
        group: 'Jump',
        hint: '#approach',
        icon: ArrowRight,
        run: () => {
          document.getElementById('approach')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'contact',
        label: 'Open Contact form',
        group: 'Jump',
        hint: '#contact',
        icon: ArrowRight,
        run: () => {
          const section = document.getElementById('contact');
          section?.scrollIntoView({ behavior: 'smooth' });
          window.setTimeout(() => {
            document.getElementById('fullName')?.focus({ preventScroll: true });
          }, 250);
        },
      },
      {
        id: 'top',
        label: 'Back to top',
        group: 'Jump',
        hint: '#top',
        icon: ArrowRight,
        run: () => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        },
      },
      {
        id: 'theme',
        label: isDark ? 'Switch to light theme' : 'Switch to dark theme',
        group: 'Actions',
        hint: isDark ? 'Light' : 'Dark',
        icon: isDark ? Sun : Moon,
        run: onToggleTheme,
      },
      {
        id: 'github',
        label: 'View GitHub',
        group: 'Links',
        hint: 'github.com',
        icon: ExternalLink,
        run: () => {
          window.open('https://github.com/Aashishrana96/techbuddy-labs', '_blank', 'noopener,noreferrer');
        },
      },
    ],
    [isDark, onToggleTheme]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return undefined;

    previousFocusRef.current = document.activeElement;
    setQuery('');
    setActiveIndex(0);

    const frame = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          'button:not([disabled]), input:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  const runAction = (action) => {
    onClose();
    window.requestAnimationFrame(() => {
      action.run();
    });
  };

  const handleInputKeyDown = (event) => {
    if (filtered.length === 0) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((idx) => (idx + 1) % filtered.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((idx) => (idx - 1 + filtered.length) % filtered.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const target = filtered[activeIndex];
      if (target) runAction(target);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[90] flex items-start justify-center px-4 pt-[12vh] sm:pt-[15vh]"
      style={{ backgroundColor: 'var(--overlay)' }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="command-palette-title"
        className="w-full max-w-lg overflow-hidden rounded-xl border border-border-strong bg-surface shadow-dialog"
      >
        <div className="flex items-center gap-3 border-b border-border px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
          <label htmlFor="command-palette-input" className="sr-only">
            <span id="command-palette-title">Command palette</span>
          </label>
          <input
            ref={inputRef}
            id="command-palette-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder="Jump to a section or run a command..."
            autoComplete="off"
            className="w-full bg-transparent text-sm text-text placeholder:text-[var(--placeholder)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border bg-bg text-muted transition-colors hover:border-border-strong hover:text-text"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <ul
          aria-label="Available commands"
          className="max-h-72 overflow-y-auto p-2"
        >
          {filtered.length === 0 ? (
            <li className="px-3 py-8 text-center text-sm text-muted">
              No matching commands for &ldquo;{query}&rdquo;.
            </li>
          ) : (
            filtered.map((item, index) => {
              const Icon = item.icon;
              const isSelected = index === activeIndex;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => runAction(item)}
                    className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                      isSelected
                        ? 'bg-accent-subtle text-text'
                        : 'text-muted hover:bg-surface-alt hover:text-text'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon
                        className={`h-4 w-4 shrink-0 ${
                          isSelected ? 'text-accent-text' : 'text-muted'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="font-medium text-text">{item.label}</span>
                    </span>
                    <span className="font-mono text-[11px] text-muted">
                      {item.hint}
                    </span>
                  </button>
                </li>
              );
            })
          )}
        </ul>

        <div className="flex items-center justify-between border-t border-border bg-surface-alt px-4 py-2 font-mono text-[11px] text-muted">
          <span>Up/Down to move, Enter to select</span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  );
}
