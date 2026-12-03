import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Atom,
  Award,
  BookOpen,
  ChevronDown,
  Clock,
  Code2,
  Compass,
  HeartHandshake,
  Mic,
  Music,
  Server,
  Shield,
  Users,
  Waves,
  type LucideIcon,
} from 'lucide-react';
import {
  CAREER_PLAN,
  HOBBIES,
  PROFILE,
  SOFT_SKILLS,
  type CareerIconKey,
  type SoftSkillIconKey,
} from '../data/portfolioData';
import {
  BlurReveal,
  EDITORIAL_EASE,
  WordBlurHeading,
} from './MotionPrimitives';

const HOBBY_ICONS = [Waves, Music, BookOpen];

const CAREER_ICON_MAP: Record<CareerIconKey, LucideIcon> = {
  code: Code2,
  shield: Shield,
  atom: Atom,
};

const SOFT_SKILL_ICON_MAP: Record<SoftSkillIconKey, LucideIcon> = {
  'heart-handshake': HeartHandshake,
  users: Users,
  mic: Mic,
  clock: Clock,
  award: Award,
  server: Server,
};

export function MeSection() {
  const [activePhase, setActivePhase] = useState(0);
  const [phaseDir, setPhaseDir] = useState(1);
  const [openCase, setOpenCase] = useState<number>(0);

  const selectPhase = (nextIdx: number) => {
    setPhaseDir(nextIdx >= activePhase ? 1 : -1);
    setActivePhase(nextIdx);
  };

  const currentStage = CAREER_PLAN[activePhase];

  return (
    <section id="me" className="py-16 md:py-22">
      <div className="max-w-6xl mx-auto px-5 md:px-8 space-y-20">
        {/* ============================================================
            1. VERSIÓN CLÁSICA PROFESIONAL (Real Photo + Concise Profile)
            ============================================================ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <BlurReveal className="lg:col-span-4">
            <div className="css-scroll-parallax">
              <div className="relative overflow-hidden border border-[var(--hairline-strong)] bg-[var(--bg-surface)]">
                <img
                  src="./images/matias-real.jpg"
                  alt="Fotografía profesional clásica de Matias Darío Huerta Cruz"
                  className="w-full aspect-[4/5] object-cover object-top"
                />
                <div className="px-4 py-3 border-t border-[var(--hairline)] flex items-center justify-between">
                  <div>
                    <p className="font-display font-bold text-sm text-[var(--ink-primary)]">
                      {PROFILE.fullName}
                    </p>
                    <p className="font-mono-tech text-[11px] text-[var(--accent-bright)]">
                      Perfil Profesional · UPCH
                    </p>
                  </div>
                  <span className="font-mono-tech text-[11px] text-[var(--ink-tertiary)]">
                    Lima, PE
                  </span>
                </div>
              </div>
            </div>
          </BlurReveal>

          <div className="lg:col-span-8 space-y-7">
            <div>
              <BlurReveal>
                <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--accent-bright)] mb-2">
                  01 · Acerca de Mí
                </p>
              </BlurReveal>
              <WordBlurHeading
                text="Perfil profesional y rigor de ingeniería"
                as="h2"
                className="font-serif-editorial font-bold text-3xl sm:text-4xl tracking-[-0.02em] text-[var(--ink-primary)]"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <BlurReveal delay={0.06} className="pl-4 border-l-2 border-[var(--accent-primary)]">
                <h3 className="font-display font-bold text-sm uppercase tracking-[0.08em] text-[var(--ink-primary)] mb-1.5">
                  Quién Soy
                </h3>
                <p className="text-sm sm:text-[15px] leading-[1.65] text-[var(--ink-secondary)]">
                  {PROFILE.whoAmI}
                </p>
              </BlurReveal>

              <BlurReveal delay={0.12} className="pl-4 border-l-2 border-[var(--accent-ochre)]">
                <h3 className="font-display font-bold text-sm uppercase tracking-[0.08em] text-[var(--ink-primary)] mb-1.5">
                  Mi Enfoque
                </h3>
                <p className="text-sm sm:text-[15px] leading-[1.65] text-[var(--ink-secondary)]">
                  {PROFILE.myApproach}
                </p>
              </BlurReveal>
            </div>

            <BlurReveal delay={0.16}>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 pt-4 border-t border-[var(--hairline)]">
                {[
                  { label: 'Nombre Completo', value: PROFILE.fullName },
                  { label: 'Universidad', value: 'UPCH — Facultad de Ciencias e Ingeniería' },
                  { label: 'Carrera', value: PROFILE.degree },
                  { label: 'Idiomas', value: 'Español (Nativo) · Inglés (Avanzado)' },
                ].map((item) => (
                  <div key={item.label} className="pb-2.5 border-b border-[var(--hairline)]">
                    <dt className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--ink-tertiary)] mb-0.5">
                      {item.label}
                    </dt>
                    <dd className="text-sm font-medium text-[var(--ink-primary)]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </BlurReveal>
          </div>
        </div>

        {/* ============================================================
            2. PLAN DE CARRERA — ANIMACIÓN DE IZQUIERDA A DERECHA + ICONOS VECTORIALES
            ============================================================ */}
        <div className="pt-14 border-t border-[var(--hairline)] space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <BlurReveal>
                <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--accent-bright)] mb-2 inline-flex items-center gap-2">
                  <Compass className="w-3.5 h-3.5 shrink-0" strokeWidth={2} />
                  <span>Plan de Carrera · Evolución por Fases</span>
                </p>
              </BlurReveal>
              <WordBlurHeading
                text="Bases → Ciberseguridad → IA & Cuántica"
                as="h2"
                className="font-serif-editorial font-bold text-2xl sm:text-4xl tracking-[-0.02em] text-[var(--ink-primary)]"
              />
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => selectPhase((activePhase + CAREER_PLAN.length - 1) % CAREER_PLAN.length)}
                aria-label="Fase anterior"
                className="w-9 h-9 flex items-center justify-center border border-[var(--hairline-strong)] text-[var(--ink-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-bright)] transition-colors cursor-pointer bg-[var(--bg-surface)]"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => selectPhase((activePhase + 1) % CAREER_PLAN.length)}
                aria-label="Siguiente fase"
                className="w-9 h-9 flex items-center justify-center border border-[var(--hairline-strong)] text-[var(--ink-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-bright)] transition-colors cursor-pointer bg-[var(--bg-surface)]"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Animated Left-to-Right Horizontal Progress Beam */}
          <div className="relative">
            <div className="h-[2.5px] w-full bg-[var(--hairline)] overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: (activePhase + 1) / CAREER_PLAN.length }}
                animate={{ scaleX: (activePhase + 1) / CAREER_PLAN.length }}
                viewport={{ once: false, amount: 0.25 }}
                transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
                style={{
                  transformOrigin: '0% 50%',
                  background: 'linear-gradient(90deg, var(--accent-deep), var(--accent-bright), var(--accent-ochre))',
                }}
                className="h-full w-full"
              />
            </div>

            {/* 3 Phases cascading LEFT-TO-RIGHT on scroll */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5">
              {CAREER_PLAN.map((stage, idx) => {
                const isActive = idx === activePhase;
                const isCompleted = idx <= activePhase;
                const PhaseIcon = CAREER_ICON_MAP[stage.icon];
                return (
                  <motion.button
                    key={stage.step}
                    type="button"
                    onClick={() => selectPhase(idx)}
                    initial={{ opacity: 0, x: -48 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{
                      duration: 0.6,
                      delay: idx * 0.14,
                      ease: EDITORIAL_EASE,
                    }}
                    className={`text-left p-5 border transition-all duration-300 cursor-pointer relative overflow-hidden ${
                      isActive
                        ? 'border-[var(--accent-bright)] bg-[var(--bg-elevated)]'
                        : 'border-[var(--hairline)] bg-[var(--bg-surface)] hover:border-[var(--hairline-strong)]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="career-phase-bar"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-x-0 top-0 h-[3px]"
                        style={{ backgroundColor: 'var(--accent-bright)' }}
                      />
                    )}
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span
                        className={`font-mono-tech text-xs font-bold tracking-[0.14em] inline-flex items-center gap-2 ${
                          isCompleted ? 'text-[var(--accent-bright)]' : 'text-[var(--ink-tertiary)]'
                        }`}
                      >
                        <PhaseIcon
                          className="w-4 h-4 shrink-0"
                          strokeWidth={1.9}
                          aria-hidden="true"
                        />
                        {stage.phaseLabel}
                      </span>
                      <span className="font-mono-tech text-[11px] text-[var(--ink-tertiary)]">
                        {stage.period}
                      </span>
                    </div>
                    <h3 className="font-serif-editorial font-bold text-lg text-[var(--ink-primary)] leading-snug">
                      {stage.title}
                    </h3>
                    <p className="font-mono-tech text-[11px] text-[var(--accent-ochre)] mt-1.5">
                      {stage.focus}
                    </p>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Directional Left-to-Right Sliding Detail Panel with Crisp Vector Icon */}
          <div className="overflow-hidden border border-[var(--hairline-strong)] bg-[var(--bg-surface)]">
            <AnimatePresence mode="wait" custom={phaseDir}>
              {(() => {
                const ActiveStageIcon = CAREER_ICON_MAP[currentStage.icon];
                return (
                  <motion.div
                    key={currentStage.step}
                    custom={phaseDir}
                    initial={{ opacity: 0, x: phaseDir > 0 ? -56 : 56 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: phaseDir > 0 ? 56 : -56 }}
                    transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
                    className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
                  >
                    <div className="lg:col-span-7 space-y-3">
                      <div className="flex items-center gap-3 font-mono-tech text-xs">
                        <span className="px-2.5 py-0.5 font-bold text-white" style={{ backgroundColor: 'var(--accent-primary)' }}>
                          FASE {currentStage.step}
                        </span>
                        <span className="text-[var(--ink-tertiary)]">{currentStage.period}</span>
                      </div>
                      <div className="flex items-center gap-3.5">
                        <motion.span
                          initial={{ scale: 0.7, rotate: -10 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                          className="w-10 h-10 shrink-0 border border-[var(--hairline-strong)] bg-[var(--bg-elevated)] flex items-center justify-center text-[var(--accent-bright)]"
                          aria-hidden="true"
                        >
                          <ActiveStageIcon className="w-5 h-5" strokeWidth={1.9} />
                        </motion.span>
                        <h3 className="font-serif-editorial font-bold text-2xl sm:text-3xl text-[var(--ink-primary)]">
                          {currentStage.title}
                        </h3>
                      </div>
                      <p className="text-sm sm:text-[15.5px] leading-[1.68] text-[var(--ink-secondary)]">
                        {currentStage.description}
                      </p>
                    </div>

                    <div className="lg:col-span-5 lg:border-l lg:border-[var(--hairline)] lg:pl-7 space-y-2.5">
                      <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.18em] text-[var(--ink-tertiary)]">
                        Hitos de esta fase
                      </p>
                      {currentStage.milestones.map((m, i) => (
                        <motion.div
                          key={m}
                          initial={{ opacity: 0, x: -16 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.08 + i * 0.07, duration: 0.35 }}
                          className="flex items-start gap-2.5 text-sm text-[var(--ink-primary)]"
                        >
                          <span
                            className="w-1.5 h-1.5 mt-1.5 shrink-0"
                            style={{ backgroundColor: 'var(--accent-bright)' }}
                          />
                          <span>{m}</span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                );
              })()}
            </AnimatePresence>
          </div>
        </div>

        {/* ============================================================
            3. PASATIEMPOS (Compact 3-Column Strip)
            ============================================================ */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-y border-[var(--hairline)] divide-y md:divide-y-0 md:divide-x divide-[var(--hairline)]">
          {HOBBIES.map((hobby, idx) => {
            const Icon = HOBBY_ICONS[idx % HOBBY_ICONS.length];
            return (
              <BlurReveal
                key={hobby.name}
                delay={idx * 0.06}
                className="py-6 md:px-6 first:md:pl-0 last:md:pr-0"
              >
                <div className="flex items-center justify-between mb-2.5">
                  <Icon className="w-4 h-4 text-[var(--accent-bright)]" strokeWidth={1.9} />
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--ink-tertiary)]">
                    {hobby.tag}
                  </span>
                </div>
                <h4 className="font-display font-bold text-base text-[var(--ink-primary)]">
                  {hobby.name}
                </h4>
                <p className="text-sm text-[var(--ink-secondary)] mt-1">
                  {hobby.description}
                </p>
              </BlurReveal>
            );
          })}
        </div>

        {/* ============================================================
            4. COMPETENCIAS BLANDAS — ICONOS VECTORIALES + VOLUNTARIADO LEAD UPCH
            ============================================================ */}
        <div id="competencias" className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-6">
              <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--accent-bright)] mb-2 inline-flex items-center gap-2">
                <HeartHandshake className="w-3.5 h-3.5 shrink-0" strokeWidth={2} />
                <span>Competencias Blandas &amp; Voluntariado</span>
              </p>
              <WordBlurHeading
                text="Liderazgo, criterio y ejecución en equipo"
                as="h2"
                className="font-serif-editorial font-bold text-3xl tracking-[-0.02em] text-[var(--ink-primary)]"
              />
            </div>
            <p className="lg:col-span-6 text-sm sm:text-[15px] leading-relaxed text-[var(--ink-secondary)] pl-4 border-l-2 border-[var(--accent-primary)]">
              {SOFT_SKILLS.reflection}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SOFT_SKILLS.pillars.map((pillar, idx) => {
              const PillarIcon = SOFT_SKILL_ICON_MAP[pillar.icon];
              return (
                <BlurReveal
                  key={pillar.name}
                  delay={idx * 0.05}
                  className="pt-4 border-t border-[var(--hairline-strong)]"
                >
                  <div className="flex items-center justify-between mb-2">
                    <PillarIcon
                      className="w-4 h-4 text-[var(--accent-bright)]"
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                    <span className="font-mono-tech text-[11px] text-[var(--accent-ochre)]">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-sm text-[var(--ink-primary)] mb-1">
                    {pillar.name}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {pillar.detail}
                  </p>
                </BlurReveal>
              );
            })}
          </div>

          {/* Practical STAR Cases (Featuring LEAD UPCH Volunteering First!) */}
          <div className="border-y border-[var(--hairline)] divide-y divide-[var(--hairline)]">
            {SOFT_SKILLS.starCases.map((c, idx) => {
              const isOpen = openCase === idx;
              const CaseIcon = SOFT_SKILL_ICON_MAP[c.icon];
              return (
                <div key={c.label}>
                  <button
                    type="button"
                    onClick={() => setOpenCase(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-4 flex items-center justify-between gap-4 text-left hover:text-[var(--accent-bright)] transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className="w-9 h-9 shrink-0 border border-[var(--hairline-strong)] bg-[var(--bg-surface)] flex items-center justify-center text-[var(--accent-bright)]"
                        aria-hidden="true"
                      >
                        <CaseIcon className="w-4 h-4" strokeWidth={1.9} />
                      </span>
                      <div>
                        <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.15em] text-[var(--accent-bright)]">
                          {c.context}
                        </span>
                        <h4 className="font-display font-bold text-base sm:text-lg text-[var(--ink-primary)]">
                          {c.label}
                        </h4>
                      </div>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 text-[var(--ink-secondary)] transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-[var(--accent-bright)]' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="pb-5 grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="p-3.5 border-l border-[var(--hairline-strong)] bg-[var(--bg-surface)]">
                            <p className="font-mono-tech text-[10px] uppercase tracking-[0.15em] text-[var(--ink-tertiary)] mb-1">
                              Reto
                            </p>
                            <p className="text-xs sm:text-sm text-[var(--ink-secondary)]">{c.situation}</p>
                          </div>
                          <div className="p-3.5 border-l border-[var(--accent-primary)] bg-[var(--bg-surface)]">
                            <p className="font-mono-tech text-[10px] uppercase tracking-[0.15em] text-[var(--accent-bright)] mb-1">
                              Acción
                            </p>
                            <p className="text-xs sm:text-sm text-[var(--ink-secondary)]">{c.action}</p>
                          </div>
                          <div className="p-3.5 border-l border-[var(--accent-ochre)] bg-[var(--bg-surface)]">
                            <p className="font-mono-tech text-[10px] uppercase tracking-[0.15em] text-[var(--accent-ochre)] mb-1">
                              Resultado
                            </p>
                            <p className="text-xs sm:text-sm font-medium text-[var(--ink-primary)]">{c.result}</p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
