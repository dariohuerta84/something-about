import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Download,
  Globe,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { getPrimaryCvUrl, PROFILE, PROJECTS } from '../data/portfolioData';
import { LANG_OPTIONS, useLanguage } from '../i18n/LanguageContext';
import { getTranslations } from '../i18n/translations';
import { EDITORIAL_EASE, runViewTransition } from './MotionPrimitives';

export interface NavItem {
  id: 'home' | 'me' | 'experience' | 'projects' | 'contacts' | 'direct';
  label: string;
  accentBg: string;
  accentText: string;
  dotColor: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', accentBg: '#2f7df6', accentText: '#ffffff', dotColor: '#2f7df6' },
  { id: 'me', label: 'Me', accentBg: '#38bdf8', accentText: '#061322', dotColor: '#38bdf8' },
  { id: 'experience', label: 'Experience', accentBg: '#19b880', accentText: '#06140f', dotColor: '#19b880' },
  { id: 'projects', label: 'Projects', accentBg: '#8b5cf6', accentText: '#ffffff', dotColor: '#8b5cf6' },
  { id: 'contacts', label: 'Contacts', accentBg: '#e5484d', accentText: '#ffffff', dotColor: '#e5484d' },
  { id: 'direct', label: 'Direct', accentBg: '#e2be63', accentText: '#091324', dotColor: '#e2be63' },
];

export function Navbar({
  isDark,
  onToggleTheme,
}: {
  isDark: boolean;
  onToggleTheme: () => void;
}) {
  const { lang, setLang } = useLanguage();
  const t = getTranslations(lang);

  const [activeId, setActiveId] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [query, setQuery] = useState('');
  const langMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const threshold = window.innerHeight * 0.36;
      let current: string = NAV_ITEMS[0].id;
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

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setPaletteOpen(false);
        setLangOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    setPaletteOpen(false);
    setQuery('');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const quickEntries = useMemo(() => {
    const base = [
      ...NAV_ITEMS.map((item) => ({
        id: `sec-${item.id}`,
        title: item.label,
        subtitle: t.nav.hints[item.id],
        tag: t.nav.sectionTag,
        action: () => scrollToSection(item.id),
      })),
      ...PROJECTS.map((p) => {
        const lp = t.projects.items[p.id];
        return {
          id: `proj-${p.id}`,
          title: p.title,
          subtitle: lp?.subtitle ?? p.subtitle,
          tag: lp?.categoryLabel ?? p.categoryLabel,
          action: () => scrollToSection('projects'),
        };
      }),
      {
        id: 'act-cv',
        title: t.nav.cvActionTitle,
        subtitle: t.nav.cvActionSub,
        tag: 'PDF',
        action: () => {
          setPaletteOpen(false);
          window.open(getPrimaryCvUrl(lang), '_blank', 'noopener,noreferrer');
        },
      },
    ];
    const q = query.trim().toLowerCase();
    if (!q) return base.slice(0, 9);
    return base.filter(
      (e) =>
        e.title.toLowerCase().includes(q) ||
        e.subtitle.toLowerCase().includes(q) ||
        e.tag.toLowerCase().includes(q)
    );
  }, [query, t, lang]);

  const currentLangObj = LANG_OPTIONS.find((o) => o.code === lang) ?? LANG_OPTIONS[0];

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
        style={{
          backgroundColor: 'var(--nav-bg)',
          borderColor: 'var(--nav-border)',
        }}
        className="fixed top-0 inset-x-0 z-50 border-b-2 backdrop-blur-md"
      >
        <div className="max-w-6xl mx-auto px-4 md:px-8 h-14 flex items-center justify-between gap-2.5">
          {/* Left: Brand + Tactile Ctrl+K Trigger */}
          <div className="flex items-center gap-3">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('home');
              }}
              className="flex items-center gap-2 group focus:outline-none"
            >
              <span
                className="w-3 h-3 border-2 border-[#091324] transition-transform duration-200 group-hover:rotate-45"
                style={{ backgroundColor: 'var(--accent-ochre)' }}
                aria-hidden="true"
              />
              <span className="font-brutal uppercase tracking-tight text-[13px] sm:text-[15px] whitespace-nowrap text-[var(--ink-primary)]">
                {PROFILE.brand}
                <span style={{ color: 'var(--accent-bright)' }}>.</span>
              </span>
            </a>

            <span className="hidden xl:inline-block h-4 w-[1.5px] bg-[var(--hairline-strong)]" />

            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Ctrl+K"
              className="hidden xl:inline-flex items-center gap-1.5 text-[11px] font-mono-tech text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer transition-colors"
            >
              <span className="brutal-kbd">Ctrl</span>
              <span className="brutal-kbd">K</span>
              <span className="ml-0.5 text-[11px] text-[var(--ink-tertiary)]">{t.nav.searchLabel}</span>
            </button>
          </div>

          {/* Center: Clean Sharp Color-Coded Nav Items */}
          <ul className="hidden md:flex items-center gap-1.5">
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
                    style={
                      active
                        ? {
                            backgroundColor: item.accentBg,
                            color: item.accentText,
                          }
                        : undefined
                    }
                    className={`relative inline-flex items-center gap-1.5 px-2.5 py-1 font-mono-tech text-xs font-bold uppercase tracking-[0.06em] transition-all duration-150 ${
                      active
                        ? 'border-2 border-[#091324] shadow-[2px_2px_0px_var(--brutal-shadow)] -translate-y-0.5'
                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] border-2 border-transparent hover:border-[var(--brutal-border)] hover:bg-[var(--bg-elevated)]'
                    }`}
                  >
                    {!active && (
                      <span
                        className="w-1.5 h-1.5 shrink-0 border border-[#091324]/40"
                        style={{ backgroundColor: item.dotColor }}
                        aria-hidden="true"
                      />
                    )}
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right: Language Switcher (EN/FR/PT/ES) + Emerald Live Chip + CV + Theme */}
          <div className="flex items-center gap-2">
            {/* Neo-Brutalist Language Switcher (Default: EN) */}
            <div ref={langMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setLangOpen((o) => !o)}
                aria-expanded={langOpen}
                aria-label={t.nav.langLabel}
                className="h-8 px-2.5 inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-bold uppercase border-2 border-[var(--brutal-border)] bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-[2px_2px_0px_var(--brutal-shadow)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:border-[var(--accent-emerald)] transition-all cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5 text-[var(--accent-emerald-bright)]" />
                <span>{currentLangObj.short}</span>
                <ChevronDown
                  className={`w-3 h-3 transition-transform ${langOpen ? 'rotate-180' : ''}`}
                />
              </button>

              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -6, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.96 }}
                    transition={{ duration: 0.16, ease: EDITORIAL_EASE }}
                    className="absolute right-0 mt-2 w-40 brutal-card overflow-hidden z-[60]"
                    role="menu"
                  >
                    {LANG_OPTIONS.map((opt) => {
                      const selected = opt.code === lang;
                      return (
                        <button
                          key={opt.code}
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            setLang(opt.code);
                            setLangOpen(false);
                          }}
                          className={`w-full px-3 py-2 flex items-center justify-between text-left font-mono-tech text-xs font-bold transition-colors cursor-pointer ${
                            selected
                              ? 'bg-[var(--accent-emerald)] text-[#06140f]'
                              : 'text-[var(--ink-primary)] hover:bg-[var(--accent-soft)]'
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <span className="w-6">{opt.short}</span>
                            <span className="font-sans font-semibold text-xs">{opt.label}</span>
                          </span>
                          {selected && <Check className="w-3.5 h-3.5" strokeWidth={2.8} />}
                        </button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Harmonized Emerald CV Pill — Language-Matched PDF */}
            <a
              href={getPrimaryCvUrl(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 h-8 px-2.5 font-mono-tech text-[11px] font-extrabold uppercase tracking-[0.05em] bg-[var(--accent-emerald)] text-[#06140f] border-2 border-[#091324] shadow-[2px_2px_0px_var(--brutal-shadow)] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-transform"
            >
              <Download className="w-3 h-3" strokeWidth={2.6} />
              CV
            </a>

            <button
              type="button"
              onClick={() => runViewTransition(onToggleTheme)}
              aria-label={isDark ? t.nav.themeToLight : t.nav.themeToDark}
              className="w-9 h-9 sm:w-8 sm:h-8 flex items-center justify-center border-2 border-[var(--brutal-border)] bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-[2px_2px_0px_var(--brutal-shadow)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:border-[var(--accent-ochre)] transition-all cursor-pointer"
            >
              {isDark ? <Sun className="w-4 h-4 sm:w-3.5 sm:h-3.5" /> : <Moon className="w-4 h-4 sm:w-3.5 sm:h-3.5" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
              className="md:hidden w-9 h-9 flex items-center justify-center border-2 border-[var(--brutal-border)] bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-[2px_2px_0px_var(--brutal-shadow)] cursor-pointer"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--brutal-border)',
              }}
              className="md:hidden border-t-2 px-4 py-3 shadow-2xl space-y-3"
            >
              <ul className="grid grid-cols-2 gap-2">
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
                        style={
                          active
                            ? {
                                backgroundColor: item.accentBg,
                                color: item.accentText,
                                borderColor: '#091324',
                              }
                            : { borderLeftWidth: '4px', borderLeftColor: item.dotColor }
                        }
                        className={`block py-2.5 px-3 font-mono-tech text-xs font-bold uppercase border-2 ${
                          active
                            ? 'shadow-[2px_2px_0px_var(--brutal-shadow)]'
                            : 'border-[var(--brutal-border)] text-[var(--ink-primary)] bg-[var(--bg-canvas)]'
                        }`}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>

              {/* Mobile Quick Actions: Full-width Language-Matched CV Download + Quick Search */}
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[var(--hairline)]">
                <a
                  href={getPrimaryCvUrl(lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="brutal-btn brutal-btn-emerald py-2.5 px-3 font-mono-tech text-xs uppercase"
                >
                  <Download className="w-3.5 h-3.5" strokeWidth={2.5} />
                  CV PDF
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setPaletteOpen(true);
                  }}
                  className="brutal-btn py-2.5 px-3 font-mono-tech text-xs uppercase bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                >
                  <Search className="w-3.5 h-3.5" />
                  {t.nav.searchLabel}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Ctrl+K Quick-Jump Command Modal */}
      <AnimatePresence>
        {paletteOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPaletteOpen(false)}
            className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-xs flex items-start justify-center pt-24 px-4"
            role="dialog"
            aria-modal="true"
            aria-label="Quick search"
          >
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl brutal-card overflow-hidden"
            >
              <div className="px-4 py-3 border-b-2 border-[var(--brutal-border)] flex items-center gap-3 bg-[var(--bg-elevated)]">
                <Search className="w-4 h-4 text-[var(--accent-emerald-bright)] shrink-0" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.nav.searchPlaceholder}
                  className="w-full bg-transparent text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-tertiary)] focus:outline-none font-mono-tech"
                />
                <button
                  type="button"
                  onClick={() => setPaletteOpen(false)}
                  className="brutal-kbd cursor-pointer"
                >
                  ESC
                </button>
              </div>
              <div className="max-h-80 overflow-y-auto divide-y divide-[var(--hairline)]">
                {quickEntries.map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={entry.action}
                    className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-[var(--accent-soft)] transition-colors cursor-pointer group"
                  >
                    <div className="min-w-0">
                      <p className="font-display font-bold text-sm text-[var(--ink-primary)] group-hover:text-[var(--accent-bright)] truncate">
                        {entry.title}
                      </p>
                      <p className="text-xs text-[var(--ink-secondary)] truncate">
                        {entry.subtitle}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="brutal-kbd">{entry.tag}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[var(--ink-tertiary)] group-hover:text-[var(--accent-bright)] group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </button>
                ))}
                {quickEntries.length === 0 && (
                  <p className="p-6 text-center font-mono-tech text-xs text-[var(--ink-tertiary)]">
                    {t.nav.noResults} &ldquo;{query}&rdquo;
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
