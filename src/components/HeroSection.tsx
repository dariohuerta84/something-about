import { useEffect, useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { getPrimaryCvUrl, PROFILE } from '../data/portfolioData';
import { useLanguage } from '../i18n/LanguageContext';
import { getTranslations } from '../i18n/translations';
import { EDITORIAL_EASE } from './MotionPrimitives';
import { HeroParticlesCanvas } from './HeroParticlesCanvas';

type CmdKey = 'me' | 'experience' | 'projects' | 'contacts' | 'direct';

interface HeroMenuVisual {
  id: CmdKey;
  label: string;
  accent: string;
  textOnAccent: string;
  portrait: string;
  nudgeDeg: number;
  headlineShift: { skewX: number; x: number; scale: number };
  sloganMotion: {
    initial: Record<string, number | string>;
    animate: Record<string, number | string>;
    exit: Record<string, number | string>;
  };
}

// Harmonized 5-color Neo-Brutalist palette matching Navbar: Celeste, Emerald, Violet, Crimson, Gold
const HERO_VISUALS: HeroMenuVisual[] = [
  {
    id: 'me',
    label: 'ME',
    accent: '#38bdf8', // Sky Celeste
    textOnAccent: '#061322',
    portrait: './images/expr/me.jpg',
    nudgeDeg: 0,
    headlineShift: { skewX: 0, x: 0, scale: 1 },
    sloganMotion: {
      initial: { opacity: 0, x: -34, filter: 'blur(6px)' },
      animate: { opacity: 1, x: 0, filter: 'blur(0px)' },
      exit: { opacity: 0, x: 28, filter: 'blur(4px)' },
    },
  },
  {
    id: 'experience',
    label: 'EXPERIENCE',
    accent: '#19b880', // Harmonized Emerald Green
    textOnAccent: '#06140f',
    portrait: './images/expr/experience.jpg',
    nudgeDeg: -9.5,
    headlineShift: { skewX: -2.5, x: 6, scale: 1.01 },
    sloganMotion: {
      initial: { opacity: 0, y: 18, skewX: -10, filter: 'blur(6px)' },
      animate: { opacity: 1, y: 0, skewX: 0, filter: 'blur(0px)' },
      exit: { opacity: 0, y: -16, skewX: 8, filter: 'blur(4px)' },
    },
  },
  {
    id: 'projects',
    label: 'PROJECTS',
    accent: '#8b5cf6', // Royal Violet (Morado)
    textOnAccent: '#ffffff',
    portrait: './images/expr/projects.jpg',
    nudgeDeg: 10.5,
    headlineShift: { skewX: -4, x: 8, scale: 1.015 },
    sloganMotion: {
      initial: { opacity: 0, scale: 0.9, y: -14, filter: 'blur(8px)' },
      animate: { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' },
      exit: { opacity: 0, scale: 1.05, y: 12, filter: 'blur(6px)' },
    },
  },
  {
    id: 'contacts',
    label: 'CONTACTS',
    accent: '#e5484d', // Harmonized Crimson Red
    textOnAccent: '#ffffff',
    portrait: './images/expr/contacts.jpg',
    nudgeDeg: -8.5,
    headlineShift: { skewX: 2, x: -4, scale: 1 },
    sloganMotion: {
      initial: { opacity: 0, letterSpacing: '0.16em', filter: 'blur(8px)' },
      animate: { opacity: 1, letterSpacing: '0em', filter: 'blur(0px)' },
      exit: { opacity: 0, letterSpacing: '-0.04em', filter: 'blur(5px)' },
    },
  },
  {
    id: 'direct',
    label: 'DIRECT',
    accent: '#e2be63', // Antique Brass Gold
    textOnAccent: '#091324',
    portrait: './images/expr/direct.jpg',
    nudgeDeg: 9.0,
    headlineShift: { skewX: -2, x: 4, scale: 1.02 },
    sloganMotion: {
      initial: { opacity: 0, x: 32, scale: 0.94, filter: 'blur(6px)' },
      animate: { opacity: 1, x: 0, scale: 1, filter: 'blur(0px)' },
      exit: { opacity: 0, x: -24, scale: 0.96, filter: 'blur(4px)' },
    },
  },
];

export function HeroSection() {
  const { lang } = useLanguage();
  const t = getTranslations(lang);

  const [hoveredCmd, setHoveredCmd] = useState<CmdKey>('me');
  const [spinCount, setSpinCount] = useState(0);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia('(pointer: coarse)');
    const sync = () => setIsTouchDevice(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const activeVisual = HERO_VISUALS.find((m) => m.id === hoveredCmd) ?? HERO_VISUALS[0];
  const activeCopy = t.hero.menu[activeVisual.id];

  const { scrollY } = useScroll();
  const cardScrollY = useTransform(scrollY, [0, 620], [0, -24]);

  // Static Lanyard + Super-Movable Interactive Fotocheck Card Physics
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);
  const rawSwing = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const rawTiltX = useMotionValue(0);
  const sheenX = useMotionValue(50);

  const swingSpring = useSpring(rawSwing, { stiffness: 110, damping: 7.5, mass: 1.05 });
  const tiltYSpring = useSpring(rawTiltY, { stiffness: 150, damping: 11, mass: 0.9 });
  const tiltXSpring = useSpring(rawTiltX, { stiffness: 150, damping: 11, mass: 0.9 });

  const combinedRotateZ = useTransform(
    [swingSpring, dragX],
    ([s, dx]: number[]) => s - dx * 0.19
  );
  const combinedRotateY = useTransform(
    [tiltYSpring, dragX],
    ([ty, dx]: number[]) => ty + dx * 0.16
  );

  const tetherX2 = useTransform(dragX, (x) => 200 + x);
  const tetherY2 = useTransform(dragY, (y) => 22 + y);
  const tetherOpacity = useTransform(
    [dragX, dragY],
    ([x, y]: number[]) => (Math.hypot(x, y) > 4 ? 0.92 : 0)
  );

  const sheenGrad = useTransform(
    sheenX,
    (v) =>
      `linear-gradient(115deg, transparent ${v - 28}%, rgba(255,255,255,0.22) ${v}%, transparent ${v + 28}%)`
  );

  const handleSelectCmd = (item: HeroMenuVisual) => {
    setHoveredCmd(item.id);
    rawSwing.set(item.nudgeDeg);
    rawTiltY.set(item.nudgeDeg * 0.9);
    window.setTimeout(() => {
      rawSwing.set(0);
      rawTiltY.set(0);
    }, 185);
  };

  const handleBadgePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    rawSwing.set(-nx * 9.5);
    rawTiltY.set(nx * 18);
    rawTiltX.set(-ny * 12);
    sheenX.set(50 + nx * 42);
  };

  const handleBadgePointerLeave = () => {
    rawSwing.set(0);
    rawTiltY.set(0);
    rawTiltX.set(0);
    sheenX.set(50);
  };

  const jumpTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative pt-20 sm:pt-24 md:pt-28 pb-12 sm:pb-16 md:pb-24 overflow-x-clip"
    >
      {/* Interactive Monochrome Cursor-Repulsion Particle Field across the Hero Canvas */}
      <HeroParticlesCanvas sectionRef={sectionRef} />

      <div className="max-w-6xl mx-auto px-4 sm:px-5 md:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* LEFT COLUMN: Neo-Brutalist Ultra-Bold Headline + Interactive Command Menu */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-5">
            {/* Ultra-Heavy Neo-Brutalist Display Headline with Reactive Sticker */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{
                opacity: 1,
                y: 0,
                x: isTouchDevice ? 0 : activeVisual.headlineShift.x,
                skewX: isTouchDevice ? 0 : activeVisual.headlineShift.skewX,
                scale: isTouchDevice ? 1 : activeVisual.headlineShift.scale,
              }}
              transition={{ duration: 0.38, ease: EDITORIAL_EASE }}
              style={{ transformOrigin: '0% 50%' }}
            >
              <h1 className="font-brutal uppercase leading-[0.96] text-[2.2rem] sm:text-5xl lg:text-[3.75rem] text-[var(--ink-primary)]">
                <span className="block">Matias Darío</span>
                <span className="block mt-2">
                  <motion.span
                    className="brutal-sticker"
                    animate={{
                      backgroundColor: activeVisual.accent,
                      color: activeVisual.textOnAccent,
                    }}
                    transition={{ duration: 0.28 }}
                  >
                    Huerta Cruz.
                  </motion.span>
                </span>
              </h1>
              <p className="mt-3.5 font-mono-tech text-[11.5px] sm:text-[13px] font-semibold tracking-[0.03em] text-[var(--ink-secondary)]">
                {t.hero.positioningLine}
              </p>
            </motion.div>

            {/* DYNAMIC MAIN SLOGAN */}
            <div className="min-h-[4.9rem] flex flex-col justify-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${lang}-${activeVisual.id}`}
                  initial={activeVisual.sloganMotion.initial}
                  animate={activeVisual.sloganMotion.animate}
                  exit={activeVisual.sloganMotion.exit}
                  transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
                  className="space-y-1.5"
                >
                  <p className="font-mono-tech font-bold text-sm sm:text-base tracking-tight text-[var(--ink-primary)] flex items-center gap-2">
                    <span
                      className="inline-block w-2.5 h-2.5 border border-[#091324] shrink-0"
                      style={{ backgroundColor: activeVisual.accent }}
                    />
                    <span>{activeCopy.slogan}</span>
                  </p>
                  <p className="text-sm sm:text-[15px] leading-[1.6] text-[var(--ink-secondary)] max-w-[54ch]">
                    {activeCopy.subline}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Tactile Multi-Accent Neo-Brutalist Command Menu */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: EDITORIAL_EASE }}
              className="pt-1 space-y-2 max-w-md"
              role="navigation"
              aria-label="Quick portfolio navigation"
            >
              {HERO_VISUALS.map((item) => {
                const isActive = hoveredCmd === item.id;
                const copy = t.hero.menu[item.id];
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => handleSelectCmd(item)}
                    onFocus={() => handleSelectCmd(item)}
                    onClick={() => jumpTo(item.id)}
                    className={`relative w-full text-left px-4 py-2 flex items-center justify-between transition-all duration-150 cursor-pointer border-2 ${
                      isActive
                        ? 'translate-x-2 -translate-y-0.5 border-[#091324] shadow-[4px_4px_0px_var(--brutal-shadow)]'
                        : 'border-[var(--brutal-border-soft)] bg-[var(--bg-surface)]/85 text-[var(--ink-primary)] hover:translate-x-2 hover:border-[var(--accent-bright)] shadow-[2px_2px_0px_var(--brutal-shadow)]'
                    }`}
                    style={
                      isActive
                        ? {
                            backgroundColor: item.accent,
                            color: item.textOnAccent,
                          }
                        : undefined
                    }
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`font-brutal tracking-[0.04em] text-base sm:text-lg transition-transform ${
                          isActive ? '-skew-x-6' : ''
                        }`}
                      >
                        {item.label}
                      </span>
                      <span
                        className="font-mono-tech text-[10.5px] font-semibold uppercase tracking-[0.11em]"
                        style={{
                          opacity: isActive ? 0.85 : 0.65,
                        }}
                      >
                        {copy.tag}
                      </span>
                    </span>
                    <span
                      className={`font-mono-tech text-xs font-bold transition-opacity ${
                        isActive ? 'opacity-100' : 'opacity-35'
                      }`}
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </button>
                );
              })}
            </motion.div>

            {/* Tactile Neo-Brutalist Action Row + Socials */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.38 }}
              className="pt-4 border-t-2 border-[var(--hairline)] flex flex-wrap items-center justify-between gap-3 sm:gap-4 max-w-xl"
            >
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                <a
                  href={getPrimaryCvUrl(lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brutal-btn brutal-btn-gold px-4 sm:px-5 py-2.5 text-xs sm:text-sm uppercase tracking-[0.04em]"
                >
                  <Download className="w-4 h-4" strokeWidth={2.3} />
                  {t.hero.cvBtn}
                </a>
                <a
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault();
                    jumpTo('projects');
                  }}
                  className="brutal-btn brutal-btn-emerald px-4 py-2.5 text-xs sm:text-sm uppercase tracking-[0.04em]"
                >
                  {t.hero.projectsBtn}
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.5} />
                </a>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="brutal-btn brutal-btn-sky w-10 h-10"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="brutal-btn brutal-btn-violet w-10 h-10"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Email"
                  className="brutal-btn brutal-btn-crimson w-10 h-10"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: STATIC LANYARD STRAP + SUPER-MOVABLE INTERACTIVE FOTOCHECK CARD */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end mt-24 sm:mt-28 lg:mt-10 pt-2 lg:pt-0">
            <div className="relative w-full max-w-[264px] sm:max-w-[325px] lg:max-w-[368px]">
              {/* 1. STATIC LANYARD RIBBON + SILVER SNAP RIVET + UPPER D-RING */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 -translate-x-1/2 -top-[98px] sm:-top-[132px] lg:-top-[164px] flex flex-col items-center z-20"
              >
                <div className="relative w-[30px] sm:w-[34px] h-[64px] sm:h-[98px] lg:h-[128px] lanyard-fabric border-x-2 border-zinc-400/25 shadow-[0_8px_18px_rgba(0,0,0,0.45)] flex items-center justify-center overflow-hidden">
                  <span className="absolute inset-y-0 left-[4px] w-px bg-white/15" />
                  <span className="absolute inset-y-0 right-[4px] w-px bg-white/15" />
                  <span
                    className="font-mono-tech text-[7.5px] font-bold tracking-[0.26em] text-zinc-200/55 uppercase whitespace-nowrap"
                    style={{ writingMode: 'vertical-rl' }}
                  >
                    UPCH · L.I.A. · DARIO
                  </span>
                </div>

                <svg
                  width="58"
                  height="46"
                  viewBox="0 0 58 46"
                  fill="none"
                  className="-mt-1 drop-shadow-[0_6px_10px_rgba(0,0,0,0.5)]"
                >
                  <defs>
                    <linearGradient id="static-steel" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#fafafa" />
                      <stop offset="45%" stopColor="#a1a1aa" />
                      <stop offset="75%" stopColor="#d4d4d8" />
                      <stop offset="100%" stopColor="#52525b" />
                    </linearGradient>
                    <radialGradient id="static-rivet" cx="38%" cy="32%" r="65%">
                      <stop offset="0%" stopColor="#ffffff" />
                      <stop offset="45%" stopColor="#d4d4d8" />
                      <stop offset="85%" stopColor="#71717a" />
                      <stop offset="100%" stopColor="#27272a" />
                    </radialGradient>
                  </defs>
                  <rect x="12" y="0" width="34" height="22" rx="2" fill="#141418" stroke="#a1a1aa" strokeOpacity="0.4" strokeWidth="1.2" />
                  <line x1="15" y1="18" x2="43" y2="18" stroke="#d4d4d8" strokeOpacity="0.28" strokeDasharray="2 2" strokeWidth="1" />
                  <circle cx="29" cy="10" r="6.2" fill="url(#static-rivet)" stroke="#09090b" strokeWidth="1.2" />
                  <circle cx="27.2" cy="8.2" r="1.8" fill="#ffffff" fillOpacity="0.7" />
                  <path
                    d="M 19 22 C 17 31, 22 37, 29 37 C 36 37, 41 31, 39 22"
                    stroke="url(#static-steel)"
                    strokeWidth="3.8"
                    strokeLinecap="round"
                  />
                  <circle cx="29" cy="39" r="3.4" fill="url(#static-steel)" stroke="#09090b" strokeWidth="1" />
                </svg>
              </div>

              {/* Dynamic Elastic Tether SVG */}
              <motion.svg
                aria-hidden="true"
                width="400"
                height="260"
                viewBox="0 0 400 260"
                style={{ opacity: tetherOpacity }}
                className="pointer-events-none absolute left-1/2 -translate-x-1/2 -top-[16px] overflow-visible z-10"
              >
                <motion.line
                  x1={200}
                  y1={12}
                  x2={tetherX2}
                  y2={tetherY2}
                  stroke="#d4d4d8"
                  strokeWidth="3"
                  strokeDasharray="4 3"
                  strokeLinecap="round"
                />
                <motion.circle cx={tetherX2} cy={tetherY2} r="4.5" fill="#e2be63" stroke="#09090b" strokeWidth="1.5" />
              </motion.svg>

              {/* 2. SUPER-MOVABLE HANGING CARD (Desktop: free 2D drag + tilt; Mobile: smooth scroll + tap swing/cycle!) */}
              <motion.div
                style={{ y: cardScrollY }}
                className="relative z-20"
              >
                <motion.div
                  initial={{ y: -90, rotate: -24, rotateY: -22, opacity: 0.25 }}
                  animate={{
                    y: 0,
                    rotate: [-24, 17.5, -11.5, 6.8, -3.2, 1.3, 0],
                    rotateY: [-22, 14, -7, 3, 0],
                    opacity: 1,
                  }}
                  transition={{
                    y: { type: 'spring', stiffness: 135, damping: 12, delay: 0.48 },
                    rotate: {
                      duration: 2.35,
                      delay: 0.52,
                      times: [0, 0.22, 0.42, 0.6, 0.76, 0.9, 1],
                      ease: 'easeOut',
                    },
                    rotateY: {
                      duration: 1.9,
                      delay: 0.52,
                      times: [0, 0.28, 0.55, 0.78, 1],
                      ease: 'easeOut',
                    },
                    opacity: { duration: 0.4, delay: 0.45 },
                  }}
                  style={{ transformOrigin: '50% -4px', transformPerspective: 1050 }}
                >
                  <motion.div
                    drag={!isTouchDevice}
                    dragSnapToOrigin
                    dragElastic={0.5}
                    dragConstraints={{ top: -24, bottom: 98, left: -138, right: 138 }}
                    dragTransition={{ bounceStiffness: 150, bounceDamping: 7.2 }}
                    whileDrag={{ scale: 1.03, cursor: 'grabbing' }}
                    onClick={() => {
                      if (!isTouchDevice) return;
                      const curIdx = HERO_VISUALS.findIndex((m) => m.id === hoveredCmd);
                      const next = HERO_VISUALS[(curIdx + 1) % HERO_VISUALS.length];
                      handleSelectCmd(next);
                    }}
                    onDoubleClick={() => setSpinCount((c) => c + 1)}
                    style={{
                      x: dragX,
                      y: dragY,
                      rotate: combinedRotateZ,
                      rotateY: combinedRotateY,
                      rotateX: tiltXSpring,
                      transformOrigin: '50% 0%',
                      transformPerspective: 1050,
                    }}
                    onPointerMove={isTouchDevice ? undefined : handleBadgePointerMove}
                    onPointerLeave={isTouchDevice ? undefined : handleBadgePointerLeave}
                    className={`relative select-none ${
                      isTouchDevice
                        ? 'cursor-pointer touch-pan-y'
                        : 'cursor-grab active:cursor-grabbing'
                    }`}
                    title={t.hero.badgeTooltip}
                  >
                    <svg
                      aria-hidden="true"
                      width="28"
                      height="24"
                      viewBox="0 0 28 24"
                      fill="none"
                      className="pointer-events-none absolute left-1/2 -translate-x-1/2 -top-[14px] z-30 drop-shadow-[0_3px_5px_rgba(0,0,0,0.45)]"
                    >
                      <rect x="10" y="0" width="8" height="7" rx="2" fill="#d4d4d8" stroke="#09090b" strokeWidth="1.2" />
                      <path
                        d="M 14 7 L 14 14 C 14 17.8, 9.5 19, 9.5 22 L 18.5 22 C 18.5 19, 14 17.8, 14 14"
                        stroke="#e4e4e7"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>

                    <motion.div
                      ref={cardRef}
                      animate={{ rotateY: spinCount * 360 }}
                      transition={{ type: 'spring', stiffness: 95, damping: 11 }}
                      style={{ transformPerspective: 1050 }}
                      className="relative group"
                    >
                      <div className="relative bg-[#09090b] p-1.5 pt-5 border-[2.5px] border-[#e2be63] shadow-[6px_6px_0px_var(--brutal-shadow-gold)] sm:shadow-[8px_8px_0px_var(--brutal-shadow-gold)]">
                        <div
                          aria-hidden="true"
                          className="absolute top-[7px] left-1/2 -translate-x-1/2 w-12 h-[7px] rounded-full bg-[var(--bg-canvas)] border-[1.5px] border-[#e2be63] shadow-inner z-20"
                        />

                        <div className="relative aspect-[11/16] w-full overflow-hidden bg-[#f5f7fb]">
                          {HERO_VISUALS.map((item) => {
                            const isCurrent = item.id === activeVisual.id;
                            const alt = t.hero.menu[item.id].portraitAlt;
                            return (
                              <motion.img
                                key={item.id}
                                src={item.portrait}
                                alt={alt}
                                loading="eager"
                                draggable={false}
                                initial={false}
                                animate={{
                                  opacity: isCurrent ? 1 : 0,
                                  scale: isCurrent ? 1 : 1.025,
                                }}
                                transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                                className="absolute inset-0 w-full h-full object-cover"
                                style={{
                                  zIndex: isCurrent ? 2 : 1,
                                  pointerEvents: isCurrent ? 'auto' : 'none',
                                }}
                              />
                            );
                          })}

                          <motion.div
                            aria-hidden="true"
                            style={{ background: sheenGrad }}
                            className="absolute inset-0 z-10 pointer-events-none"
                          />
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
