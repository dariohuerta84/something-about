import { useRef, useState } from 'react';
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
import { PROFILE } from '../data/portfolioData';
import { EDITORIAL_EASE } from './MotionPrimitives';

type CmdKey = 'me' | 'experience' | 'projects' | 'contacts' | 'direct';

interface HeroMenuItem {
  id: CmdKey;
  label: string;
  tag: string;
  slogan: string;
  subline: string;
  accent: string;
  portrait: string;
  portraitAlt: string;
  nudgeDeg: number;
  headlineShift: { skewX: number; x: number; scale: number };
  sloganMotion: {
    initial: Record<string, number | string>;
    animate: Record<string, number | string>;
    exit: Record<string, number | string>;
  };
}

const HERO_MENU: HeroMenuItem[] = [
  {
    id: 'me',
    label: 'ME',
    tag: 'Perfil & Plan',
    slogan: 'Identidad, enfoque y evolución por fases',
    subline: 'De los fundamentos en programación hacia la ciberseguridad y el desarrollo cuántico en UPCH.',
    accent: '#3b82f6',
    portrait: './images/expr/me.jpg',
    portraitAlt: 'Matias Darío — expresión serena y segura para Acerca de Mí',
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
    tag: 'CV · Certs · Eventos',
    slogan: 'L.I.A. UPCH · 11 Certificaciones · 8 Eventos',
    subline: 'Investigación en IA, Docker seguro (-60% costo LLM), credenciales Cisco Credly y ponencias internacionales.',
    accent: '#38bdf8',
    portrait: './images/expr/experience.jpg',
    portraitAlt: 'Matias Darío — expresión analítica enfocada para Experiencia y Ciberseguridad',
    nudgeDeg: -2.4,
    headlineShift: { skewX: -3, x: 6, scale: 1.01 },
    sloganMotion: {
      initial: { opacity: 0, y: 18, skewX: -12, filter: 'blur(6px)' },
      animate: { opacity: 1, y: 0, skewX: 0, filter: 'blur(0px)' },
      exit: { opacity: 0, y: -16, skewX: 8, filter: 'blur(4px)' },
    },
  },
  {
    id: 'projects',
    label: 'PROJECTS',
    tag: 'Evidencia & GitHub',
    slogan: 'IA, Visión 3D, Ciberseguridad & Cuántica QUBO',
    subline: 'MyLeenTo3, OdysMedic, AMPARA 2.0, QUIM-DETECT 2 (Plata KIWIE Seúl), RutaSegura y HPC HINTON.',
    accent: '#e2be63',
    portrait: './images/expr/projects.jpg',
    portraitAlt: 'Matias Darío — expresión decidida de creador para Proyectos',
    nudgeDeg: 2.6,
    headlineShift: { skewX: -5, x: 10, scale: 1.015 },
    sloganMotion: {
      initial: { opacity: 0, scale: 0.9, y: -14, filter: 'blur(8px)' },
      animate: { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' },
      exit: { opacity: 0, scale: 1.06, y: 12, filter: 'blur(6px)' },
    },
  },
  {
    id: 'contacts',
    label: 'CONTACTS',
    tag: 'Testimonios',
    slogan: 'Respaldo de mentores y compañeros de equipo',
    subline: 'Referencias reales de investigación en L.I.A. UPCH, desarrollo backend, seguridad y proyectos.',
    accent: '#60a5fa',
    portrait: './images/expr/contacts.jpg',
    portraitAlt: 'Matias Darío — expresión amigable y sonriente para Testimonios y Equipo',
    nudgeDeg: -2.0,
    headlineShift: { skewX: 2, x: -4, scale: 1 },
    sloganMotion: {
      initial: { opacity: 0, letterSpacing: '0.18em', filter: 'blur(8px)' },
      animate: { opacity: 1, letterSpacing: '0em', filter: 'blur(0px)' },
      exit: { opacity: 0, letterSpacing: '-0.04em', filter: 'blur(5px)' },
    },
  },
  {
    id: 'direct',
    label: 'DIRECT',
    tag: 'Mensaje Directo',
    slogan: 'Hablemos directo — Prácticas e I+D 2026',
    subline: 'Contacto inmediato por correo, LinkedIn, GitHub o descarga directa de mi CV con foto profesional.',
    accent: '#3b82f6',
    portrait: './images/expr/direct.jpg',
    portraitAlt: 'Matias Darío — expresión directa y carismática para Contacto Directo',
    nudgeDeg: 2.2,
    headlineShift: { skewX: -2, x: 4, scale: 1.02 },
    sloganMotion: {
      initial: { opacity: 0, x: 32, scale: 0.94, filter: 'blur(6px)' },
      animate: { opacity: 1, x: 0, scale: 1, filter: 'blur(0px)' },
      exit: { opacity: 0, x: -24, scale: 0.96, filter: 'blur(4px)' },
    },
  },
];

export function HeroSection() {
  const [hoveredCmd, setHoveredCmd] = useState<CmdKey>('me');
  const cardRef = useRef<HTMLDivElement>(null);

  const activeItem = HERO_MENU.find((m) => m.id === hoveredCmd) ?? HERO_MENU[0];

  const { scrollY } = useScroll();
  const posterY = useTransform(scrollY, [0, 620], [0, -34]);
  const posterScale = useTransform(scrollY, [0, 620], [1, 0.96]);

  // Interactive Pendulum Lanyard Physics (hover tilt + gentle swing + command nudge)
  const rawSwing = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const rawTiltX = useMotionValue(0);
  const sheenX = useMotionValue(50);

  const swingRotate = useSpring(rawSwing, { stiffness: 120, damping: 10, mass: 1.15 });
  const tiltY = useSpring(rawTiltY, { stiffness: 180, damping: 16 });
  const tiltX = useSpring(rawTiltX, { stiffness: 180, damping: 16 });
  const sheenGrad = useTransform(
    sheenX,
    (v) =>
      `linear-gradient(115deg, transparent ${v - 28}%, rgba(255,255,255,0.16) ${v}%, transparent ${v + 28}%)`
  );

  const handleSelectCmd = (item: HeroMenuItem) => {
    setHoveredCmd(item.id);
    // Give the suspended fotocheck lanyard a subtle physical swing impulse on expression switch
    rawSwing.set(item.nudgeDeg);
    window.setTimeout(() => rawSwing.set(0), 170);
  };

  const handleBadgePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1..1
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    rawSwing.set(-nx * 4.2);
    rawTiltY.set(nx * 7.5);
    rawTiltX.set(-ny * 5.0);
    sheenX.set(50 + nx * 36);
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
      id="home"
      className="relative pt-28 md:pt-36 pb-16 md:pb-24"
    >
      <div className="max-w-6xl mx-auto px-5 md:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* LEFT COLUMN: Kinetic Headline + Dynamic Slogan driven by Menu Hover */}
          <div className="lg:col-span-7 space-y-5">
            <motion.div
              initial={{ opacity: 0, x: -16, filter: 'blur(6px)' }}
              animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.55, delay: 0.08, ease: EDITORIAL_EASE }}
              className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--accent-bright)]"
            >
              <span>UPCH · Ingeniería Informática</span>
              <span className="text-[var(--hairline-strong)]">/</span>
              <span className="text-[var(--ink-secondary)]">Lima, Perú</span>
            </motion.div>

            {/* Primary Name responds kinetically to hovered command */}
            <motion.div
              initial={{ opacity: 0, y: 18, filter: 'blur(10px)' }}
              animate={{
                opacity: 1,
                y: 0,
                filter: 'blur(0px)',
                x: activeItem.headlineShift.x,
                skewX: activeItem.headlineShift.skewX,
                scale: activeItem.headlineShift.scale,
              }}
              transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
              style={{ transformOrigin: '0% 50%' }}
            >
              <h1 className="font-display font-black uppercase tracking-[-0.03em] leading-[0.98] text-4xl sm:text-5xl lg:text-[3.6rem] text-[var(--ink-primary)]">
                <span className="block">Matias Darío</span>
                <motion.span
                  className="block mt-1"
                  animate={{ color: activeItem.accent }}
                  transition={{ duration: 0.35 }}
                >
                  Huerta Cruz
                </motion.span>
              </h1>
            </motion.div>

            {/* DYNAMIC MAIN SLOGAN */}
            <div className="min-h-[4.8rem] flex flex-col justify-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id}
                  initial={activeItem.sloganMotion.initial}
                  animate={activeItem.sloganMotion.animate}
                  exit={activeItem.sloganMotion.exit}
                  transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
                  className="space-y-1.5"
                >
                  <p className="font-mono-tech font-bold text-sm sm:text-base tracking-tight text-[var(--ink-primary)] flex items-center gap-2">
                    <span
                      className="inline-block w-2 h-2 rotate-45 shrink-0"
                      style={{ backgroundColor: activeItem.accent }}
                    />
                    <span>{activeItem.slogan}</span>
                  </p>
                  <p className="text-sm sm:text-[15px] leading-[1.6] text-[var(--ink-secondary)] max-w-[54ch]">
                    {activeItem.subline}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Persona 5 Style Interactive Slanted Command Menu */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, delay: 0.32, ease: EDITORIAL_EASE }}
              className="pt-1 space-y-1.5 max-w-md"
              role="navigation"
              aria-label="Accesos rápidos del portafolio"
            >
              {HERO_MENU.map((item) => {
                const isActive = hoveredCmd === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => handleSelectCmd(item)}
                    onFocus={() => handleSelectCmd(item)}
                    onClick={() => jumpTo(item.id)}
                    className={`relative w-full text-left px-4 py-2 flex items-center justify-between transition-all duration-200 cursor-pointer p5-command-bar ${
                      isActive
                        ? 'translate-x-2.5 text-white'
                        : 'text-[var(--ink-primary)] hover:translate-x-2.5'
                    }`}
                    style={{
                      backgroundColor: isActive ? 'var(--accent-primary)' : 'transparent',
                    }}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`font-display font-black tracking-[0.08em] text-lg sm:text-xl transition-transform ${
                          isActive ? '-skew-x-6 text-white' : ''
                        }`}
                      >
                        {item.label}
                      </span>
                      <span
                        className={`font-mono-tech text-[10.5px] uppercase tracking-[0.14em] ${
                          isActive ? 'text-blue-50/90' : 'text-[var(--ink-tertiary)]'
                        }`}
                      >
                        {item.tag}
                      </span>
                    </span>
                    <span
                      className={`font-mono-tech text-xs transition-opacity ${
                        isActive ? 'opacity-100 text-[#f3d47d]' : 'opacity-0'
                      }`}
                      aria-hidden="true"
                    >
                      ◀
                    </span>
                  </button>
                );
              })}
            </motion.div>

            {/* Action Row + Socials */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="pt-4 border-t border-[var(--hairline)] flex flex-wrap items-center justify-between gap-4 max-w-xl"
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href="./cv/CV_Matias_Huerta_UPCH_Foto.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ backgroundColor: 'var(--accent-primary)' }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:brightness-110 transition-all"
                >
                  <Download className="w-4 h-4" />
                  CV con Foto
                </a>
                <a
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault();
                    jumpTo('projects');
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold border border-[var(--hairline-strong)] text-[var(--ink-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-bright)] transition-colors"
                >
                  Proyectos
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-9 h-9 flex items-center justify-center border border-[var(--hairline-strong)] text-[var(--ink-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-bright)] transition-colors bg-[var(--bg-surface)]"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-9 h-9 flex items-center justify-center border border-[var(--hairline-strong)] text-[var(--ink-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-bright)] transition-colors bg-[var(--bg-surface)]"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Correo"
                  className="w-9 h-9 flex items-center justify-center border border-[var(--hairline-strong)] text-[var(--ink-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-bright)] transition-colors bg-[var(--bg-surface)]"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Suspended Interactive Fotocheck Lanyard + 5 Reactive Expressions */}
          <motion.div
            style={{ y: posterY, scale: posterScale }}
            className="lg:col-span-5 flex justify-center lg:justify-end mt-14 lg:mt-4"
          >
            {/* Entrance Drop & Damped Pendulum Swing from Top Anchor */}
            <motion.div
              initial={{ y: -220, rotate: -12.5, opacity: 0.15 }}
              animate={{
                y: 0,
                rotate: [-12.5, 7.8, -4.6, 2.4, -1.0, 0.35, 0],
                opacity: 1,
              }}
              transition={{
                y: { type: 'spring', stiffness: 120, damping: 14, delay: 0.52 },
                rotate: {
                  duration: 2.25,
                  delay: 0.56,
                  times: [0, 0.24, 0.45, 0.63, 0.78, 0.91, 1],
                  ease: 'easeOut',
                },
                opacity: { duration: 0.45, delay: 0.48 },
              }}
              style={{ transformOrigin: '50% -180px' }}
              className="relative w-full max-w-[392px]"
            >
              {/* Interactive Spring Pendulum + Draggable Elastic Lanyard Rig */}
              <motion.div
                drag
                dragSnapToOrigin
                dragElastic={0.26}
                dragConstraints={{ top: -8, bottom: 26, left: -26, right: 26 }}
                dragTransition={{ bounceStiffness: 200, bounceDamping: 11 }}
                whileTap={{ scale: 0.99 }}
                style={{
                  rotate: swingRotate,
                  transformOrigin: '50% -180px',
                }}
                onPointerMove={handleBadgePointerMove}
                onPointerLeave={handleBadgePointerLeave}
                className="relative cursor-grab active:cursor-grabbing select-none"
                title="Arrastra o mueve el cursor sobre el fotocheck"
              >
                {/* ======================================================
                    NAVY WOVEN LANYARD STRAP + SILVER SNAP RIVET + METAL CLASP
                    ====================================================== */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 -translate-x-1/2 -top-[184px] flex flex-col items-center z-20"
                >
                  {/* Woven Midnight Navy Ribbon extending cleanly to top edge */}
                  <div className="relative w-[34px] h-[148px] lanyard-fabric border-x border-sky-300/20 shadow-[0_8px_22px_rgba(0,0,0,0.45)] flex items-center justify-center overflow-hidden">
                    {/* Subtle dual stitched navy edge rails */}
                    <span className="absolute inset-y-0 left-[4px] w-px bg-sky-200/15" />
                    <span className="absolute inset-y-0 right-[4px] w-px bg-sky-200/15" />
                    {/* Subtle woven vertical credential text */}
                    <span
                      className="font-mono-tech text-[7.5px] font-bold tracking-[0.26em] text-sky-100/45 uppercase whitespace-nowrap"
                      style={{ writingMode: 'vertical-rl' }}
                    >
                      UPCH · L.I.A. · DARIO
                    </span>
                  </div>

                  {/* Folded Lower Tab with Brushed-Silver Snap Rivet + Metal Swivel Clasp */}
                  <svg
                    width="58"
                    height="58"
                    viewBox="0 0 58 58"
                    fill="none"
                    className="-mt-1 drop-shadow-[0_6px_10px_rgba(0,0,0,0.5)]"
                  >
                    <defs>
                      <linearGradient id="lanyard-steel" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#f1f5f9" />
                        <stop offset="42%" stopColor="#94a3b8" />
                        <stop offset="72%" stopColor="#cbd5e1" />
                        <stop offset="100%" stopColor="#475569" />
                      </linearGradient>
                      <radialGradient id="rivet-shine" cx="38%" cy="32%" r="65%">
                        <stop offset="0%" stopColor="#ffffff" />
                        <stop offset="45%" stopColor="#cbd5e1" />
                        <stop offset="85%" stopColor="#64748b" />
                        <stop offset="100%" stopColor="#334155" />
                      </radialGradient>
                    </defs>

                    {/* Folded Navy Strap Cuff */}
                    <rect x="12" y="0" width="34" height="22" rx="3" fill="#0d1e42" stroke="#38bdf8" strokeOpacity="0.28" strokeWidth="1" />
                    {/* Horizontal stitch line */}
                    <line x1="15" y1="18" x2="43" y2="18" stroke="#93c5fd" strokeOpacity="0.28" strokeDasharray="2 2" strokeWidth="1" />
                    {/* 3D Brushed-Silver Snap Rivet Button (matching user photo!) */}
                    <circle cx="29" cy="10" r="6.2" fill="url(#rivet-shine)" stroke="#1e293b" strokeWidth="1" />
                    <circle cx="27.2" cy="8.2" r="1.8" fill="#ffffff" fillOpacity="0.65" />

                    {/* Metallic D-Ring / Swivel Loop */}
                    <path
                      d="M 19 22 C 17 31, 22 36, 29 36 C 36 36, 41 31, 39 22"
                      stroke="url(#lanyard-steel)"
                      strokeWidth="3.6"
                      strokeLinecap="round"
                    />
                    {/* Clasp Swivel Collar & Hook Clip gripping the Badge Slot */}
                    <rect x="25" y="34" width="8" height="6" rx="2" fill="url(#lanyard-steel)" stroke="#1e293b" strokeWidth="0.8" />
                    <path
                      d="M 29 40 L 29 46 C 29 50.5, 24.5 52.5, 24.5 55.5 L 33.5 55.5 C 33.5 52.5, 29 50.5, 29 46"
                      stroke="url(#lanyard-steel)"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                {/* ======================================================
                    FOTOCHECK BADGE HOLDER + 5 PRELOADED REACTIVE EXPRESSIONS
                    ====================================================== */}
                <motion.div
                  ref={cardRef}
                  style={{
                    rotateY: tiltY,
                    rotateX: tiltX,
                    transformPerspective: 950,
                  }}
                  className="relative group"
                >
                  {/* Animated Corner Technical Brackets */}
                  <motion.span
                    aria-hidden="true"
                    animate={{ borderColor: activeItem.accent }}
                    transition={{ duration: 0.35 }}
                    className="absolute -top-2.5 -left-2.5 w-8 h-8 border-t-2 border-l-2 transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1 pointer-events-none"
                  />
                  <motion.span
                    aria-hidden="true"
                    animate={{ borderColor: activeItem.accent }}
                    transition={{ duration: 0.35 }}
                    className="absolute -bottom-2.5 -right-2.5 w-8 h-8 border-b-2 border-r-2 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1 pointer-events-none"
                  />

                  {/* Subtle Translucent Fotocheck Sleeve Header + Punched Lanyard Slot */}
                  <div className="relative bg-[#081326] p-1.5 pt-5 border-2 border-[var(--accent-ochre)]/85 shadow-[0_24px_54px_rgba(2,8,23,0.62)]">
                    {/* Punched Horizontal Lanyard Slot Hole at Top Center */}
                    <div
                      aria-hidden="true"
                      className="absolute top-[7px] left-1/2 -translate-x-1/2 w-12 h-[7px] rounded-full bg-[var(--bg-canvas)] border border-[var(--accent-ochre)]/70 shadow-inner z-20"
                    />

                    {/* Stacked Preloaded Expression Layers — Instant Smooth Crossfade on Hover */}
                    <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#081326]">
                      {HERO_MENU.map((item) => {
                        const isCurrent = item.id === activeItem.id;
                        return (
                          <motion.img
                            key={item.id}
                            src={item.portrait}
                            alt={item.portraitAlt}
                            loading="eager"
                            draggable={false}
                            initial={false}
                            animate={{
                              opacity: isCurrent ? 1 : 0,
                              scale: isCurrent ? 1 : 1.03,
                            }}
                            transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
                            className="absolute inset-0 w-full h-full object-cover"
                            style={{
                              zIndex: isCurrent ? 2 : 1,
                              pointerEvents: isCurrent ? 'auto' : 'none',
                            }}
                          />
                        );
                      })}

                      {/* Interactive Laminated Card Specular Sheen */}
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
    </section>
  );
}
