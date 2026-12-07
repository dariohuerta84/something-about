import { useEffect, useState } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import { LanguageProvider } from './i18n/LanguageContext';
import { Navbar } from './components/Navbar';
import { ScrollBackdrop } from './components/ScrollBackdrop';
import { HeroSection } from './components/HeroSection';
import { MeSection } from './components/MeSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ContactsSection } from './components/ContactsSection';
import {
  EDITORIAL_EASE,
  SymmetricalSectionDivider,
} from './components/MotionPrimitives';
import { PROFILE } from './data/portfolioData';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    const saved = window.localStorage.getItem('something-about-theme');
    return saved ? saved === 'dark' : true;
  });
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('something-about-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShowIntro(false);
      return;
    }
    const timer = setTimeout(() => setShowIntro(false), 680);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (CSS.supports('animation-timeline', 'scroll()')) return;
    const bar = document.getElementById('scroll-progress-bar');
    if (!bar) return;

    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen relative">
          {/* Continuous Symmetrical Full-Page Scroll-Down & Scroll-Up Animated Backdrop */}
          <ScrollBackdrop />

          {/* Native CSS Scroll Progress Bar */}
          <div
            id="scroll-progress-bar"
            className="scroll-progress-bar"
            aria-hidden="true"
          />

          {/* Opening Curtain */}
          <AnimatePresence>
            {showIntro && (
              <motion.div
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, filter: 'blur(8px)' }}
                transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
                className="fixed inset-0 z-[100] flex flex-col items-center justify-center px-6"
                style={{ backgroundColor: 'var(--bg-canvas)' }}
                aria-hidden="true"
              >
                <motion.p
                  initial={{ opacity: 0, y: 12, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                  className="font-brutal uppercase text-3xl sm:text-4xl tracking-tight text-[var(--ink-primary)]"
                >
                  {PROFILE.brand}
                  <span style={{ color: 'var(--accent-primary)' }}>.</span>
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>

          <Navbar isDark={isDark} onToggleTheme={() => setIsDark((d) => !d)} />

          <main className="relative z-10 overflow-x-clip">
            <HeroSection />
            <SymmetricalSectionDivider label="ME" />
            <MeSection />
            <SymmetricalSectionDivider label="EXPERIENCE" />
            <ExperienceSection />
            <SymmetricalSectionDivider label="PROJECTS" />
            <ProjectsSection />
            <SymmetricalSectionDivider label="CONTACTS" />
            <ContactsSection />
          </main>
        </div>
      </MotionConfig>
    </LanguageProvider>
  );
}
