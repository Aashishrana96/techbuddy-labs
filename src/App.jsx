import { useTheme } from './hooks/useTheme.js';
import { Navbar } from './components/Navbar.jsx';
import { Hero } from './components/Hero.jsx';
import { Services } from './components/Services.jsx';
import { Approach } from './components/Approach.jsx';
import { ContactForm } from './components/ContactForm.jsx';
import { Footer } from './components/Footer.jsx';

export default function App() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="flex min-h-screen flex-col bg-bg text-text">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar isDark={isDark} onToggleTheme={toggleTheme} />

      <main id="main-content" className="flex-1">
        <Hero />
        <Services />
        <Approach />
        <ContactForm />
      </main>

      <Footer />
    </div>
  );
}
