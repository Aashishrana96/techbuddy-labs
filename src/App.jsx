import { useCallback, useEffect, useState } from 'react';
import { useTheme } from './hooks/useTheme.js';
import { Navbar } from './components/Navbar.jsx';
import { Hero } from './components/Hero.jsx';
import { Services } from './components/Services.jsx';
import { Approach } from './components/Approach.jsx';
import { ContactForm } from './components/ContactForm.jsx';
import { Footer } from './components/Footer.jsx';
import { CommandPalette } from './components/CommandPalette.jsx';

export default function App() {
  const { isDark, toggleTheme } = useTheme();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [formPrefill, setFormPrefill] = useState(null);

  const openPalette = useCallback(() => setPaletteOpen(true), []);
  const closePalette = useCallback(() => setPaletteOpen(false), []);

  const handleDiscussProject = useCallback((payload) => {
    setFormPrefill({ ...payload, nonce: Date.now() });
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-bg text-text">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onOpenPalette={openPalette}
      />

      <main id="main-content" className="flex-1">
        <Hero onDiscussProject={handleDiscussProject} />
        <Services />
        <Approach />
        <ContactForm prefill={formPrefill} />
      </main>

      <Footer />

      <CommandPalette
        open={paletteOpen}
        onClose={closePalette}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />
    </div>
  );
}
