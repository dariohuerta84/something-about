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
import { useLanguage } from '../i18n/LanguageContext';
import { getTranslations } from '../i18n/translations';
import {
  BlurReveal,
  EDITORIAL_EASE,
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

// Phase 0: Cobalt, Phase 1 (Security): Crimson, Phase 2 (AI & Quantum): Emerald
const PHASE_THEMES = [
  {
    cardClass: '',
    activeBorder: '!border-[var(--accent-bright)]',
    activeShadow: 'var(--brutal-shadow-accent)',
    barColor: '#2f7df6',
    badgeBg: '#2f7df6',
    badgeInk: '#ffffff',
    iconColor: 'text-[var(--accent-bright)]',
    dotColor: '#2f7df6',
  },
  {
    cardClass: 'brutal-card-crimson',
    activeBorder: '!border-[var(--accent-crimson-bright)]',
    activeShadow: 'var(--accent-crimson)',
    barColor: '#e5484d',
    badgeBg: '#e5484d',
    badgeInk: '#ffffff',
    iconColor: 'text-[var(--accent-crimson-bright)]',
    dotColor: '#e5484d',
  },
  {
    cardClass: 'brutal-card-emerald',
    activeBorder: '!border-[var(--accent-emerald-bright)]',
    activeShadow: 'var(--accent-emerald)',
    barColor: '#19b880',
    badgeBg: '#19b880',
    badgeInk: '#06140f',
    iconColor: 'text-[var(--accent-emerald-bright)]',
    dotColor: '#19b880',
  },
];

const HOBBY_THEMES = [
  { card: 'brutal-card-crimson', icon: 'text-[var(--accent-crimson-bright)] border-[var(--accent-crimson)]' },
  { card: '', icon: 'text-[var(--accent-bright)] border-[var(--brutal-border)]' },
  { card: 'brutal-card-emerald', icon: 'text-[var(--accent-emerald-bright)] border-[var(--accent-emerald)]' },
];

const PILLAR_THEMES = [
  { card: 'brutal-card-emerald', icon: 'text-[var(--accent-emerald-bright)] border-[var(--accent-emerald)]' },
  { card: '', icon: 'text-[var(--accent-bright)] border-[var(--brutal-border)]' },
  { card: 'brutal-card-gold', icon: 'text-[var(--accent-ochre-ink)] border-[#e2be63]' },
  { card: 'brutal-card-crimson', icon: 'text-[var(--accent-crimson-bright)] border-[var(--accent-crimson)]' },
];

const STAR_CASE_THEMES = [
  { card: 'brutal-card-emerald', icon: 'text-[var(--accent-emerald-bright)] border-[var(--accent-emerald)]', tag: 'text-[var(--accent-emerald-bright)]' },
  { card: 'brutal-card-gold', icon: 'text-[var(--accent-ochre-ink)] border-[#e2be63]', tag: 'text-[var(--accent-ochre-ink)]' },
  { card: 'brutal-card-crimson', icon: 'text-[var(--accent-crimson-bright)] border-[var(--accent-crimson)]', tag: 'text-[var(--accent-crimson-bright)]' },
];

const FACT_BORDERS = [
  'border-l-4 border-l-[var(--accent-primary)]',
  'border-l-4 border-l-[var(--accent-emerald)]',
  'border-l-4 border-l-[#e2be63]',
  'border-l-4 border-l-[var(--accent-crimson)]',
];

export function MeSection() {
  const { lang } = useLanguage();
  const t = getTranslations(lang).me;

  const [activePhase, setActivePhase] = useState(0);
  const [phaseDir, setPhaseDir] = useState(1);
  const [openCase, setOpenCase] = useState<number>(0);

  const selectPhase = (nextIdx: number) => {
    setPhaseDir(nextIdx >= activePhase ? 1 : -1);
    setActivePhase(nextIdx);
  };

  const currentStageMeta = CAREER_PLAN[activePhase];
  const currentStage = t.careerPlan[activePhase];
  const currentTheme = PHASE_THEMES[activePhase % PHASE_THEMES.length];
  const ActiveStageIcon = CAREER_ICON_MAP[currentStageMeta.icon];

  return (
    <section id="me" className="py-12 sm:py-16 md:py-22">
      <div className="max-w-6xl mx-auto px-4 sm:px-5 md:px-8 space-y-14 sm:space-y-20">
        {/* ============================================================
            1. PROFESSIONAL PROFILE (Framed Portrait + Multi-Accent Cards)
            ============================================================ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <BlurReveal className="lg:col-span-4 w-full max-w-[290px] sm:max-w-[340px] lg:max-w-none mx-auto">
            <div className="css-scroll-parallax">
              <div className="brutal-card overflow-hidden">
                <img
                  src="./images/matias-real.jpg"
                  alt={PROFILE.fullName}
                  className="w-full aspect-[4/5] object-cover object-top"
                />
                <div className="px-4 py-3 border-t-2 border-[var(--brutal-border)] flex items-center justify-between bg-[var(--bg-elevated)]">
                  <div>
                    <p className="font-brutal uppercase text-xs tracking-tight text-[var(--ink-primary)]">
                      {PROFILE.fullName}
                    </p>
                    <p className="font-mono-tech text-[10.5px] font-bold text-[var(--accent-emerald-bright)]">
                      {t.photoCaption}
                    </p>
                  </div>
                  <span className="brutal-kbd">LIMA, PE</span>
                </div>
              </div>
            </div>
          </BlurReveal>

          <div className="lg:col-span-8 space-y-7">
            <div>
              <BlurReveal>
                <p className="font-mono-tech text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-sky)] mb-2.5">
                  {t.eyebrow}
                </p>
              </BlurReveal>
              <BlurReveal delay={0.05}>
                <h2 className="font-brutal uppercase text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.02] text-[var(--ink-primary)]">
                  {t.titlePrefix}{' '}
                  <span className="brutal-sticker-sky">{t.titleSticker}</span>
                </h2>
              </BlurReveal>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <BlurReveal delay={0.06} className="brutal-card brutal-card-sky p-5">
                <h3 className="font-brutal text-xs uppercase tracking-[0.1em] text-[var(--accent-sky)] mb-2">
                  {t.whoTitle}
                </h3>
                <p className="text-sm leading-[1.65] text-[var(--ink-secondary)]">
                  {t.whoText}
                </p>
              </BlurReveal>

              <BlurReveal delay={0.12} className="brutal-card brutal-card-emerald p-5">
                <h3 className="font-brutal text-xs uppercase tracking-[0.1em] text-[var(--accent-emerald-bright)] mb-2">
                  {t.approachTitle}
                </h3>
                <p className="text-sm leading-[1.65] text-[var(--ink-secondary)]">
                  {t.approachText}
                </p>
              </BlurReveal>
            </div>

            {/* Key Bio Facts Grid with 4-Accent Edge Rhythm */}
            <BlurReveal delay={0.16}>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                {t.facts.map((item, idx) => (
                  <div
                    key={item.label}
                    className={`brutal-card px-4 py-3 ${FACT_BORDERS[idx % FACT_BORDERS.length]}`}
                  >
                    <dt className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--ink-tertiary)] mb-0.5">
                      {item.label}
                    </dt>
                    <dd className="font-display font-bold text-sm text-[var(--ink-primary)]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </BlurReveal>
          </div>
        </div>

        {/* ============================================================
            2. CAREER ROADMAP — COBALT → CRIMSON SECURITY → EMERALD AI/QUANTUM
            ============================================================ */}
        <div className="pt-14 border-t-2 border-[var(--hairline)] space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <BlurReveal>
                <p className="font-mono-tech text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-violet-bright)] mb-2.5 inline-flex items-center gap-2">
                  <Compass className="w-3.5 h-3.5 shrink-0" strokeWidth={2.2} />
                  <span>{t.careerEyebrow}</span>
                </p>
              </BlurReveal>
              <BlurReveal delay={0.05}>
                <h2 className="font-brutal uppercase text-2xl sm:text-4xl leading-[1.06] text-[var(--ink-primary)]">
                  {t.careerPrefix}{' '}
                  <span className="brutal-sticker-emerald">{t.careerSticker}</span>
                </h2>
              </BlurReveal>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => selectPhase((activePhase + CAREER_PLAN.length - 1) % CAREER_PLAN.length)}
                aria-label={t.prevPhase}
                className="brutal-btn w-10 h-10 bg-[var(--bg-surface)] text-[var(--ink-primary)]"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => selectPhase((activePhase + 1) % CAREER_PLAN.length)}
                aria-label={t.nextPhase}
                className="brutal-btn w-10 h-10 bg-[var(--bg-surface)] text-[var(--ink-primary)]"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Animated Left-to-Right Horizontal Progress Beam */}
          <div className="relative">
            <div className="h-[5px] w-full bg-[var(--bg-elevated)] border border-[var(--brutal-border)] overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: (activePhase + 1) / CAREER_PLAN.length }}
                animate={{ scaleX: (activePhase + 1) / CAREER_PLAN.length }}
                viewport={{ once: false, amount: 0.25 }}
                transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
                style={{
                  transformOrigin: '0% 50%',
                  background: 'linear-gradient(90deg, #2f7df6, #e5484d, #19b880, #e2be63)',
                }}
                className="h-full w-full"
              />
            </div>

            {/* 3 Phases cascading LEFT-TO-RIGHT on scroll */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
              {CAREER_PLAN.map((stageMeta, idx) => {
                const stage = t.careerPlan[idx];
                const theme = PHASE_THEMES[idx % PHASE_THEMES.length];
                const isActive = idx === activePhase;
                const PhaseIcon = CAREER_ICON_MAP[stageMeta.icon];
                return (
                  <motion.button
                    key={stageMeta.step}
                    type="button"
                    onClick={() => selectPhase(idx)}
                    initial={{ opacity: 0, x: -48 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{
                      duration: 0.56,
                      delay: idx * 0.13,
                      ease: EDITORIAL_EASE,
                    }}
                    className={`brutal-card brutal-card-interactive ${theme.cardClass} text-left p-5 cursor-pointer relative overflow-hidden ${
                      isActive ? `${theme.activeBorder} bg-[var(--bg-elevated)]` : ''
                    }`}
                    style={
                      isActive
                        ? { boxShadow: `6px 6px 0px ${theme.activeShadow}` }
                        : undefined
                    }
                  >
                    {isActive && (
                      <motion.span
                        layoutId="career-phase-bar"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-x-0 top-0 h-[4px]"
                        style={{ backgroundColor: theme.barColor }}
                      />
                    )}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`font-mono-tech text-xs font-bold tracking-[0.1em] inline-flex items-center gap-2 ${theme.iconColor}`}
                      >
                        <span className="w-7 h-7 border-2 border-[var(--brutal-border)] bg-[var(--bg-canvas)] flex items-center justify-center">
                          <PhaseIcon className="w-3.5 h-3.5" strokeWidth={2.1} aria-hidden="true" />
                        </span>
                        {stage.phaseLabel}
                      </span>
                      <span className="brutal-kbd">{stage.period}</span>
                    </div>
                    <h3 className="font-display font-bold text-lg text-[var(--ink-primary)] leading-snug">
                      {stage.title}
                    </h3>
                    <p className="font-mono-tech text-[11px] font-semibold text-[var(--accent-ochre-ink)] mt-2">
                      {stage.focus}
                    </p>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Directional Left-to-Right Sliding Detail Panel */}
          <div className={`brutal-card ${currentTheme.cardClass} overflow-hidden`}>
            <AnimatePresence mode="wait" custom={phaseDir}>
              <motion.div
                key={`${lang}-${currentStageMeta.step}`}
                custom={phaseDir}
                initial={{ opacity: 0, x: phaseDir > 0 ? -56 : 56 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: phaseDir > 0 ? 56 : -56 }}
                transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
              >
                <div className="lg:col-span-7 space-y-3">
                  <div className="flex items-center gap-2.5 font-mono-tech text-xs">
                    <span
                      className="px-2.5 py-0.5 font-extrabold border-2 border-[#091324]"
                      style={{
                        backgroundColor: currentTheme.badgeBg,
                        color: currentTheme.badgeInk,
                      }}
                    >
                      {t.phaseWord} {currentStageMeta.step}
                    </span>
                    <span className="brutal-kbd">{currentStage.period}</span>
                  </div>
                  <div className="flex items-center gap-3.5">
                    <motion.span
                      initial={{ scale: 0.7, rotate: -10 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                      className={`w-11 h-11 shrink-0 border-2 border-[var(--brutal-border)] bg-[var(--bg-elevated)] shadow-[3px_3px_0px_var(--brutal-shadow)] flex items-center justify-center ${currentTheme.iconColor}`}
                      aria-hidden="true"
                    >
                      <ActiveStageIcon className="w-5 h-5" strokeWidth={2.1} />
                    </motion.span>
                    <h3 className="font-brutal uppercase text-xl sm:text-2xl text-[var(--ink-primary)]">
                      {currentStage.title}
                    </h3>
                  </div>
                  <p className="text-sm sm:text-[15px] leading-[1.68] text-[var(--ink-secondary)]">
                    {currentStage.description}
                  </p>
                </div>

                <div className="lg:col-span-5 lg:border-l-2 lg:border-[var(--hairline-strong)] lg:pl-7 space-y-2.5">
                  <p className="font-mono-tech text-[10.5px] font-bold uppercase tracking-[0.18em] text-[var(--ink-tertiary)]">
                    {t.milestonesLabel}
                  </p>
                  {currentStage.milestones.map((m, i) => (
                    <motion.div
                      key={m}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 + i * 0.07, duration: 0.35 }}
                      className="flex items-start gap-2.5 text-sm font-medium text-[var(--ink-primary)]"
                    >
                      <span
                        className="w-2.5 h-2.5 mt-1.5 shrink-0 border border-[#091324]"
                        style={{ backgroundColor: currentTheme.dotColor }}
                      />
                      <span>{m}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* ============================================================
            3. HOBBIES (Crimson · Cobalt · Emerald Tactile Cards)
            ============================================================ */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {HOBBIES.map((hobbyMeta, idx) => {
            const hobby = t.hobbies[idx];
            const Icon = HOBBY_ICONS[idx % HOBBY_ICONS.length];
            const theme = HOBBY_THEMES[idx % HOBBY_THEMES.length];
            return (
              <BlurReveal
                key={hobbyMeta.name}
                delay={idx * 0.06}
                className={`brutal-card brutal-card-interactive ${theme.card} p-5`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className={`w-9 h-9 border-2 bg-[var(--bg-elevated)] flex items-center justify-center ${theme.icon}`}>
                    <Icon className="w-4 h-4" strokeWidth={2.1} />
                  </span>
                  <span className="brutal-kbd">{hobby.tag}</span>
                </div>
                <h4 className="font-brutal uppercase text-base text-[var(--ink-primary)]">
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
            4. SOFT SKILLS & VOLUNTEERING (LEAD UPCH Highlighted in Emerald)
            ============================================================ */}
        <div id="competencias" className="space-y-8 pt-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-6">
              <p className="font-mono-tech text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-emerald-bright)] mb-2.5 inline-flex items-center gap-2">
                <HeartHandshake className="w-3.5 h-3.5 shrink-0" strokeWidth={2.2} />
                <span>{t.softEyebrow}</span>
              </p>
              <h2 className="font-brutal uppercase text-2xl sm:text-4xl leading-[1.04] text-[var(--ink-primary)]">
                {t.softPrefix}{' '}
                <span className="brutal-sticker-crimson">{t.softSticker}</span>
              </h2>
            </div>
            <p className="lg:col-span-6 brutal-card brutal-card-emerald p-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {t.softReflection}
            </p>
          </div>

          {/* 2-Column Tactile Grid for the 4 Soft-Skill Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SOFT_SKILLS.pillars.map((pillarMeta, idx) => {
              const pillar = t.softPillars[idx];
              const PillarIcon = SOFT_SKILL_ICON_MAP[pillarMeta.icon];
              const theme = PILLAR_THEMES[idx % PILLAR_THEMES.length];
              return (
                <BlurReveal
                  key={pillarMeta.name}
                  delay={idx * 0.05}
                  className={`brutal-card brutal-card-interactive ${theme.card} p-4 flex items-start gap-4`}
                >
                  <span className={`w-11 h-11 shrink-0 border-2 bg-[var(--bg-elevated)] shadow-[2px_2px_0px_var(--brutal-shadow)] flex items-center justify-center ${theme.icon}`}>
                    <PillarIcon className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h3 className="font-display font-bold text-sm sm:text-base text-[var(--ink-primary)]">
                        {pillar.name}
                      </h3>
                      <span className="brutal-kbd">0{idx + 1}</span>
                    </div>
                    <p className="text-xs sm:text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {pillar.detail}
                    </p>
                  </div>
                </BlurReveal>
              );
            })}
          </div>

          {/* Practical STAR Cases (Emerald LEAD UPCH · Gold KIWIE · Crimson HINTON) */}
          <div className="space-y-3.5">
            {SOFT_SKILLS.starCases.map((caseMeta, idx) => {
              const c = t.starCases[idx];
              const isOpen = openCase === idx;
              const CaseIcon = SOFT_SKILL_ICON_MAP[caseMeta.icon];
              const theme = STAR_CASE_THEMES[idx % STAR_CASE_THEMES.length];
              return (
                <div key={caseMeta.label} className={`brutal-card ${theme.card} overflow-hidden`}>
                  <button
                    type="button"
                    onClick={() => setOpenCase(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full p-4 sm:p-5 flex items-center justify-between gap-4 text-left hover:bg-[var(--accent-soft)] transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`w-10 h-10 shrink-0 border-2 bg-[var(--bg-elevated)] shadow-[2px_2px_0px_var(--brutal-shadow)] flex items-center justify-center ${theme.icon}`}
                        aria-hidden="true"
                      >
                        <CaseIcon className="w-4 h-4" strokeWidth={2.1} />
                      </span>
                      <div>
                        <span className={`font-mono-tech text-[10.5px] font-bold uppercase tracking-[0.14em] ${theme.tag}`}>
                          {c.context}
                        </span>
                        <h4 className="font-display font-bold text-base sm:text-lg text-[var(--ink-primary)]">
                          {c.label}
                        </h4>
                      </div>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 text-[var(--ink-secondary)] transition-transform duration-300 ${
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
                        transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                        className="overflow-hidden border-t-2 border-[var(--brutal-border-soft)]"
                      >
                        <div className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-3 gap-4 bg-[var(--bg-canvas)]/60">
                          <div className="p-3.5 border-2 border-[var(--accent-crimson)] bg-[var(--bg-surface)]">
                            <p className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.15em] text-[var(--accent-crimson-bright)] mb-1">
                              {t.starLabels.challenge}
                            </p>
                            <p className="text-xs sm:text-sm text-[var(--ink-secondary)]">{c.situation}</p>
                          </div>
                          <div className="p-3.5 border-2 border-[var(--accent-primary)] bg-[var(--bg-surface)]">
                            <p className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.15em] text-[var(--accent-bright)] mb-1">
                              {t.starLabels.action}
                            </p>
                            <p className="text-xs sm:text-sm text-[var(--ink-secondary)]">{c.action}</p>
                          </div>
                          <div className="p-3.5 border-2 border-[var(--accent-emerald)] bg-[var(--bg-surface)]">
                            <p className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.15em] text-[var(--accent-emerald-bright)] mb-1">
                              {t.starLabels.result}
                            </p>
                            <p className="text-xs sm:text-sm font-semibold text-[var(--ink-primary)]">{c.result}</p>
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
