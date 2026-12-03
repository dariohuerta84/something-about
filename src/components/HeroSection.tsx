import { useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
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
    accent: '#10cf86',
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
    accent: '#34f5a8',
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
    accent: '#f5c842',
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
    accent: '#2dd4bf',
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
    accent: '#10cf86',
    headlineShift: { skewX: -2, x: 4, scale: 1.02 },
    sloganMotion: {
      initial: { opacity: 0, x: 32, scale: 0.94, filter: 'blur(6px)' },
      animate: { opacity: 1, x: 0, scale: 1, filter: 'blur(0px)' },
      exit: { opacity: 0, x: -24, scale: 0.96, filter: 'blur(4px)' },
    },
  },
];

export function HeroSection() {
  const [hoveredCmd, setHoveredCmd] = useState<CmdKey>('projects');

  const activeItem = HERO_MENU.find((m) => m.id === hoveredCmd) ?? HERO_MENU[2];

  const { scrollY } = useScroll();
  const posterY = useTransform(scrollY, [0, 620], [0, -34]);
  const posterScale = useTransform(scrollY, [0, 620], [1, 0.96]);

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

            {/* Primary Name responds subtly to active command item */}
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

            {/* DYNAMIC MAIN SLOGAN — Unique Transition Animation per Hovered Menu Item */}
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
                    onMouseEnter={() => setHoveredCmd(item.id)}
                    onFocus={() => setHoveredCmd(item.id)}
                    onClick={() => jumpTo(item.id)}
                    className={`relative w-full text-left px-4 py-2 flex items-center justify-between transition-all duration-200 cursor-pointer p5-command-bar ${
                      isActive
                        ? 'translate-x-2.5 text-[#04180f]'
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
                          isActive ? 'text-emerald-50/90' : 'text-[var(--ink-tertiary)]'
                        }`}
                      >
                        {item.tag}
                      </span>
                    </span>
                    <span
                      className={`font-mono-tech text-xs transition-opacity ${
                        isActive ? 'opacity-100 text-[#ffe073]' : 'opacity-0'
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
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold border border-[var(--hairline-strong)] text-[var(--ink-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors"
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
                  className="w-9 h-9 flex items-center justify-center border border-[var(--hairline-strong)] text-[var(--ink-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors bg-[var(--bg-surface)]"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-9 h-9 flex items-center justify-center border border-[var(--hairline-strong)] text-[var(--ink-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors bg-[var(--bg-surface)]"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Correo"
                  className="w-9 h-9 flex items-center justify-center border border-[var(--hairline-strong)] text-[var(--ink-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors bg-[var(--bg-surface)]"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Primary Anime Poster synchronized with active accent corners */}
          <motion.div
            initial={{ opacity: 0, x: 26, scale: 0.95, filter: 'blur(12px)' }}
            animate={{ opacity: 1, x: 0, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 0.85, delay: 0.18, ease: EDITORIAL_EASE }}
            style={{ y: posterY, scale: posterScale }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[395px] group">
              <motion.span
                aria-hidden="true"
                animate={{ borderColor: activeItem.accent }}
                transition={{ duration: 0.35 }}
                className="absolute -top-2.5 -left-2.5 w-8 h-8 border-t-2 border-l-2 transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1"
              />
              <motion.span
                aria-hidden="true"
                animate={{ borderColor: activeItem.accent }}
                transition={{ duration: 0.35 }}
                className="absolute -bottom-2.5 -right-2.5 w-8 h-8 border-b-2 border-r-2 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1"
              />

              <div className="overflow-hidden border-2 border-[var(--accent-ochre)]/85 bg-[#081510] shadow-2xl shadow-black/35">
                <img
                  src="./images/dario-anime-poster.jpg"
                  alt="Ilustración estilo anime principal de Matias Darío Huerta Cruz"
                  className="w-full aspect-[3/4] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
