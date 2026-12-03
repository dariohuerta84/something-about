import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Sun, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { EDITORIAL_EASE, runViewTransition } from './MotionPrimitives';

export interface NavItem {
  id: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'me', label: 'Me' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contacts', label: 'Contacts' },
  { id: 'direct', label: 'Direct' },
];

export function Navbar({
  isDark,
  onToggleTheme,
}: {
  isDark: boolean;
  onToggleTheme: () => void;
}) {
  const [activeId, setActiveId] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 28);

      const threshold = window.innerHeight * 0.36;
      let current = NAV_ITEMS[0].id;
      for (const { id } of NAV_ITEMS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= threshold) {
          current = id;
        }
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 70) {
        current = 'direct';
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -18, filter: 'blur(8px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: 0.65, delay: 0.12, ease: EDITORIAL_EASE }}
      className="fixed top-4 md:top-5 inset-x-0 z-50 px-4 pointer-events-none"
    >
      <div className="max-w-5xl mx-auto pointer-events-auto">
        <nav
          aria-label="Navegación principal"
          style={{
            backgroundColor: 'var(--nav-bg)',
            borderColor: 'var(--nav-border)',
          }}
          className={`rounded-full border backdrop-blur-xl transition-all duration-300 px-5 md:px-7 py-2.5 flex items-center justify-between ${
            scrolled ? 'shadow-xl shadow-black/20' : 'shadow-md shadow-black/10'
          }`}
        >
          {/* Brand: Something About. */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('home');
            }}
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-sm"
          >
            <span
              className="w-2 h-2 rotate-45 transition-transform duration-300 group-hover:rotate-90"
              style={{ backgroundColor: 'var(--accent-primary)' }}
              aria-hidden="true"
            />
            <span className="font-display font-extrabold tracking-tight text-[15px] md:text-[17px] text-[var(--ink-primary)]">
              {PROFILE.brand}
              <span style={{ color: 'var(--accent-primary)' }}>.</span>
            </span>
          </a>

          {/* Nav Items: Home · Me · Experience · Projects · Contacts · Direct */}
          <ul className="hidden md:flex items-center gap-0.5 lg:gap-1.5">
            {NAV_ITEMS.map((item) => {
              const active = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.id);
                    }}
                    className={`relative px-3 py-1.5 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-full ${
                      active
                        ? 'text-[var(--ink-primary)] font-semibold'
                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {item.label}
                    {active && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute left-3 right-3 -bottom-0.5 h-[2px]"
                        style={{ backgroundColor: 'var(--accent-primary)' }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => runViewTransition(onToggleTheme)}
              aria-label={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
              className="w-9 h-9 rounded-full flex items-center justify-center border border-[var(--hairline)] text-[var(--ink-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] transition-colors cursor-pointer"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
              className="md:hidden w-9 h-9 rounded-full flex items-center justify-center border border-[var(--hairline)] text-[var(--ink-primary)] hover:border-[var(--accent-primary)] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--hairline-strong)',
              }}
              className="md:hidden mt-2.5 rounded-2xl border backdrop-blur-xl p-3 shadow-2xl"
            >
              <ul className="divide-y divide-[var(--hairline)]">
                {NAV_ITEMS.map((item, idx) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.2 }}
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(item.id);
                      }}
                      className="block py-2.5 px-3 text-sm font-semibold text-[var(--ink-primary)] hover:text-[var(--accent-primary)]"
                    >
                      {item.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
