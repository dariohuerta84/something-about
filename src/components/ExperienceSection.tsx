import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  Calendar,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Linkedin,
  MapPin,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  CERTIFICATES,
  CV_TRACKS,
  EXPERIENCES,
  getCvTrackFile,
  LINKEDIN_EVENTS,
  PROFILE,
  TECH_STACK,
  type CertificateItem,
  type LinkedInEventItem,
} from '../data/portfolioData';
import { useLanguage } from '../i18n/LanguageContext';
import { getTranslations } from '../i18n/translations';
import {
  BlurReveal,
  EDITORIAL_EASE,
  runViewTransition,
} from './MotionPrimitives';

type CertFilter = 'all' | 'ciberseguridad' | 'ia-datos' | 'profesional';
type EventFilter = 'all' | 'concurso' | 'ponencia' | 'conferencia-salida';

// Exp 0: Cobalt (L.I.A. Member), Exp 1: Emerald (LEAD UPCH Volunteering), Exp 2: Crimson (HINTON Infrastructure)
const EXP_THEMES = [
  {
    card: '',
    badgeBg: 'var(--accent-primary)',
    badgeInk: '#ffffff',
    dotBg: '#2f7df6',
    arrow: 'text-[var(--accent-bright)]',
  },
  {
    card: 'brutal-card-emerald',
    badgeBg: 'var(--accent-emerald)',
    badgeInk: '#06140f',
    dotBg: '#19b880',
    arrow: 'text-[var(--accent-emerald-bright)]',
  },
  {
    card: 'brutal-card-crimson',
    badgeBg: 'var(--accent-crimson)',
    badgeInk: '#ffffff',
    dotBg: '#e5484d',
    arrow: 'text-[var(--accent-crimson-bright)]',
  },
];

const STACK_THEMES = [
  { card: '', title: 'text-[var(--accent-bright)]' },
  { card: 'brutal-card-emerald', title: 'text-[var(--accent-emerald-bright)]' },
  { card: 'brutal-card-crimson', title: 'text-[var(--accent-crimson-bright)]' },
  { card: 'brutal-card-gold', title: 'text-[var(--accent-ochre-ink)]' },
  { card: 'brutal-card-violet', title: 'text-[var(--accent-violet-bright)]' },
];

export function ExperienceSection() {
  const { lang } = useLanguage();
  const t = getTranslations(lang).experience;

  const [selectedCvId, setSelectedCvId] = useState<string>(CV_TRACKS[0].id);
  const [certFilter, setCertFilter] = useState<CertFilter>('all');
  const [eventFilter, setEventFilter] = useState<EventFilter>('all');
  const [previewCert, setPreviewCert] = useState<CertificateItem | null>(null);
  const [previewEvent, setPreviewEvent] = useState<LinkedInEventItem | null>(null);
  const [previewExpIdx, setPreviewExpIdx] = useState<number | null>(null);

  useEffect(() => {
    if (!previewCert && !previewEvent && previewExpIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPreviewCert(null);
        setPreviewEvent(null);
        setPreviewExpIdx(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [previewCert, previewEvent, previewExpIdx]);

  const selectedCv = CV_TRACKS.find((c) => c.id === selectedCvId) ?? CV_TRACKS[0];
  const selectedCvUrl = getCvTrackFile(selectedCv, lang);
  const selectedCvText =
    t.cvTracks.find((c) => c.id === selectedCv.id) ?? t.cvTracks[0];

  const filteredCerts =
    certFilter === 'all'
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.category === certFilter);

  const filteredEvents =
    eventFilter === 'all'
      ? LINKEDIN_EVENTS
      : LINKEDIN_EVENTS.filter((e) => e.type === eventFilter);

  const previewExpMeta = previewExpIdx !== null ? EXPERIENCES[previewExpIdx] : null;
  const previewExpText = previewExpIdx !== null ? t.experiences[previewExpIdx] : null;
  const previewEventText = previewEvent ? t.events[previewEvent.id] : null;

  return (
    <section id="experience" className="py-12 sm:py-16 md:py-22">
      <div className="max-w-6xl mx-auto px-4 sm:px-5 md:px-8 space-y-14 sm:space-y-20">
        {/* ============================================================
            1. RESEARCH & LEADERSHIP EXPERIENCE (Cobalt · Emerald · Crimson)
            ============================================================ */}
        <div>
          <BlurReveal>
            <p className="font-mono-tech text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-emerald-bright)] mb-2.5">
              {t.eyebrow}
            </p>
          </BlurReveal>
          <BlurReveal delay={0.05}>
            <h2 className="font-brutal uppercase text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.02] text-[var(--ink-primary)] mb-10">
              {t.titlePrefix}{' '}
              <span className="brutal-sticker">{t.titleSticker}</span>
            </h2>
          </BlurReveal>

          <div className="space-y-5">
            {EXPERIENCES.map((expMeta, idx) => {
              const exp = t.experiences[idx];
              const theme = EXP_THEMES[idx % EXP_THEMES.length];
              return (
                <BlurReveal key={`${expMeta.role}-${expMeta.period}`} delay={idx * 0.06}>
                  <article className={`brutal-card brutal-card-interactive ${theme.card} p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center`}>
                    {/* Text & Impact Column */}
                    <div className="lg:col-span-8 space-y-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="px-2 py-0.5 font-mono-tech text-[10.5px] font-extrabold uppercase border-2 border-[#091324]"
                          style={{
                            backgroundColor: theme.badgeBg,
                            color: theme.badgeInk,
                          }}
                        >
                          {exp.period}
                        </span>
                        <span className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--ink-tertiary)]">
                          {exp.organization}
                        </span>
                      </div>

                      <h3 className="font-brutal uppercase text-lg sm:text-2xl text-[var(--ink-primary)] leading-tight">
                        {exp.role}
                      </h3>

                      <ul className="space-y-1.5">
                        {exp.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="text-sm leading-relaxed text-[var(--ink-secondary)] flex items-start gap-2.5"
                          >
                            <span
                              className="w-2 h-2 mt-2 shrink-0 border border-[#091324]"
                              style={{ backgroundColor: theme.dotBg }}
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-2 pt-1.5">
                        {expMeta.tags.map((tag) => (
                          <span key={tag} className="brutal-kbd">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Real Experience Evidence Photo Card */}
                    <div className="lg:col-span-4">
                      <button
                        type="button"
                        onClick={() => runViewTransition(() => setPreviewExpIdx(idx))}
                        aria-label={`${t.zoomAria} ${exp.role}`}
                        className="group relative w-full overflow-hidden border-2 border-[var(--brutal-border)] shadow-[4px_4px_0px_var(--brutal-shadow)] hover:border-[var(--accent-bright)] transition-all bg-[var(--bg-canvas)] block cursor-pointer text-left"
                      >
                        <div
                          className="relative aspect-[16/10] w-full overflow-hidden"
                          style={{ backgroundColor: expMeta.photoBg ?? '#0a0a0d' }}
                        >
                          <img
                            src={expMeta.photo}
                            alt={exp.photoCaption}
                            className={`w-full h-full transition-transform duration-700 ease-out group-hover:scale-105 ${
                              expMeta.photoFit === 'contain' ? 'object-contain p-3' : 'object-cover'
                            }`}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-55 group-hover:opacity-35 transition-opacity" />
                          <span className="absolute top-2 right-2 w-7 h-7 flex items-center justify-center bg-[#091324] border-2 border-[#e2be63] text-[#e2be63] opacity-0 group-hover:opacity-100 transition-opacity">
                            <ZoomIn className="w-3.5 h-3.5" />
                          </span>
                        </div>
                        <div className="px-3 py-2 border-t-2 border-[var(--brutal-border)] flex items-center justify-between gap-2 bg-[var(--bg-elevated)]">
                          <span className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--ink-primary)] truncate">
                            {exp.photoCaption}
                          </span>
                          <ArrowRight className={`w-3.5 h-3.5 shrink-0 group-hover:translate-x-0.5 transition-transform ${theme.arrow}`} />
                        </div>
                      </button>
                    </div>
                  </article>
                </BlurReveal>
              );
            })}
          </div>
        </div>

        {/* ============================================================
            2. SIGNATURE GOLD CV PANEL + LINKEDIN CARD
            ============================================================ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <BlurReveal className="lg:col-span-7 brutal-gold-panel p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div>
              <div className="flex items-start justify-between gap-4 pb-4 border-b-2 border-[#091324]/25">
                <div>
                  <span className="inline-block px-2 py-0.5 bg-[#091324] text-[#e2be63] font-mono-tech text-[10px] font-bold uppercase tracking-[0.14em] mb-2">
                    {t.cvEyebrow}
                  </span>
                  <h3 className="font-brutal uppercase text-2xl sm:text-3xl leading-none text-[#091324]">
                    {t.cvHeading}
                  </h3>
                </div>
                <img
                  src="./images/matias-real.jpg"
                  alt={PROFILE.fullName}
                  className="w-14 h-16 object-cover object-top border-2 border-[#091324] shadow-[3px_3px_0px_#091324] shrink-0"
                />
              </div>

              {/* Keycap Version Selectors */}
              <div className="flex flex-wrap gap-2 mt-4">
                {CV_TRACKS.map((track) => {
                  const trackText = t.cvTracks.find((c) => c.id === track.id);
                  const active = track.id === selectedCv.id;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => runViewTransition(() => setSelectedCvId(track.id))}
                      className={`px-2.5 py-1.5 font-mono-tech text-[11px] font-bold uppercase border-2 border-[#091324] transition-all cursor-pointer ${
                        active
                          ? 'bg-[#091324] text-[#e2be63] shadow-[2px_2px_0px_rgba(9,19,36,0.4)] -translate-y-0.5'
                          : 'bg-white text-[#091324] shadow-[2px_2px_0px_#091324] hover:bg-[#f4f7fc]'
                      }`}
                    >
                      {trackText?.label ?? track.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 p-3.5 bg-white/90 border-2 border-[#091324] shadow-[3px_3px_0px_rgba(9,19,36,0.85)] flex flex-wrap items-center justify-between gap-2">
                <span className="font-display font-bold text-sm text-[#091324]">
                  {selectedCvText?.roleFocus ?? selectedCv.roleFocus}
                </span>
                {selectedCv.hasPhoto && (
                  <span className="px-2 py-0.5 bg-[#109e6d] text-white font-mono-tech text-[10px] font-bold uppercase border border-[#091324]">
                    {t.cvPhotoBadge}
                  </span>
                )}
                {selectedCv.updatedBadge && (
                  <span className="px-2 py-0.5 bg-[#091324] text-[#e2be63] font-mono-tech text-[10px] font-bold uppercase border border-[#091324]">
                    {lang.toUpperCase()} · {selectedCv.updatedBadge}
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={selectedCvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="brutal-btn brutal-btn-dark px-5 py-2.5 text-xs sm:text-sm uppercase"
              >
                <Eye className="w-4 h-4" />
                {t.openPdf}
              </a>
              <a
                href={selectedCvUrl}
                download
                className="brutal-btn px-5 py-2.5 text-xs sm:text-sm uppercase bg-white text-[#09090b] border-[#09090b]"
              >
                <Download className="w-4 h-4" />
                {t.downloadPdf}
              </a>
            </div>
          </BlurReveal>

          <BlurReveal
            delay={0.08}
            className="lg:col-span-5 brutal-card brutal-card-sky p-6 flex flex-col justify-between gap-5"
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b-2 border-[var(--hairline-strong)]">
                <span className="inline-flex items-center gap-2 font-mono-tech text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent-sky)]">
                  <span className="w-8 h-8 border-2 border-[var(--accent-sky)] bg-[var(--bg-elevated)] flex items-center justify-center text-[var(--accent-sky)]">
                    <Linkedin className="w-4 h-4" />
                  </span>
                  LinkedIn
                </span>
                <span className="brutal-kbd">UPCH · L.I.A.</span>
              </div>
              <h3 className="font-brutal uppercase text-xl text-[var(--ink-primary)] mt-4">
                {PROFILE.fullName}
              </h3>
              <p className="font-mono-tech text-xs leading-relaxed text-[var(--ink-secondary)] mt-2.5">
                {t.linkedinHeadline}
              </p>
            </div>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="brutal-btn brutal-btn-sky w-full justify-between px-4 py-3 text-sm uppercase"
            >
              <span>{t.viewLinkedin}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </BlurReveal>
        </div>

        {/* ============================================================
            3. CLICKABLE CERTIFICATIONS (Crimson Cyber · Cobalt AI · Emerald Pro)
            ============================================================ */}
        <div id="certificados" className="space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <p className="font-mono-tech text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-crimson-bright)] mb-2">
                {t.certsEyebrow}
              </p>
              <h2 className="font-brutal uppercase text-3xl sm:text-4xl leading-[1.04] text-[var(--ink-primary)]">
                {t.certsPrefix}{' '}
                <span className="brutal-sticker-crimson">{t.certsSticker}</span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist">
              {[
                { key: 'all' as CertFilter, label: t.certTabs.all, activeClass: 'brutal-btn-blue' },
                { key: 'ciberseguridad' as CertFilter, label: t.certTabs.cyber, activeClass: 'brutal-btn-crimson' },
                { key: 'ia-datos' as CertFilter, label: t.certTabs.ai, activeClass: 'brutal-btn-blue' },
                { key: 'profesional' as CertFilter, label: t.certTabs.pro, activeClass: 'brutal-btn-emerald' },
              ].map((tab) => {
                const active = certFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => runViewTransition(() => setCertFilter(tab.key))}
                    className={`brutal-btn px-3 py-1.5 font-mono-tech text-xs uppercase ${
                      active
                        ? tab.activeClass
                        : 'bg-[var(--bg-surface)] text-[var(--ink-secondary)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredCerts.map((cert) => {
              const cardAccent =
                cert.category === 'ciberseguridad'
                  ? 'brutal-card-crimson'
                  : cert.category === 'profesional'
                    ? 'brutal-card-emerald'
                    : '';
              const iconAccent =
                cert.category === 'ciberseguridad'
                  ? 'text-[var(--accent-crimson-bright)] border-[var(--accent-crimson)]'
                  : cert.category === 'profesional'
                    ? 'text-[var(--accent-emerald-bright)] border-[var(--accent-emerald)]'
                    : 'text-[var(--accent-bright)] border-[var(--brutal-border)]';

              return (
                <div
                  key={cert.id}
                  className={`brutal-card brutal-card-interactive ${cardAccent} p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-3.5 group`}
                >
                  <div className="flex items-start gap-3 sm:gap-3.5 min-w-0">
                    <span className={`w-10 h-10 shrink-0 border-2 bg-[var(--bg-elevated)] shadow-[2px_2px_0px_var(--brutal-shadow)] flex items-center justify-center ${iconAccent}`}>
                      <BadgeCheck className="w-5 h-5" strokeWidth={2.1} />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--accent-ochre-ink)]">
                        {cert.date} · {cert.issuer}
                      </p>
                      <h3 className="font-display font-bold text-sm sm:text-[15px] text-[var(--ink-primary)] leading-snug mt-0.5">
                        {cert.title}
                      </h3>
                    </div>
                  </div>

                  <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 sm:gap-1.5 shrink-0 pl-[3.25rem] sm:pl-0">
                    {cert.credlyUrl && (
                      <a
                        href={cert.credlyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="brutal-btn brutal-btn-gold px-3 sm:px-2.5 py-1.5 sm:py-1 font-mono-tech text-[10.5px] uppercase"
                      >
                        <Award className="w-3 h-3" />
                        Credly
                      </a>
                    )}
                    {cert.fileUrl && (
                      <button
                        type="button"
                        onClick={() => runViewTransition(() => setPreviewCert(cert))}
                        className="brutal-btn px-3 sm:px-2.5 py-1.5 sm:py-1 font-mono-tech text-[10.5px] uppercase bg-[var(--bg-elevated)] text-[var(--ink-primary)]"
                      >
                        <FileText className="w-3 h-3" />
                        {cert.fileType === 'pdf' ? 'PDF' : t.viewCert}
                      </button>
                    )}
                    {cert.externalUrl && !cert.credlyUrl && !cert.fileUrl && (
                      <a
                        href={cert.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="brutal-btn px-3 sm:px-2.5 py-1.5 sm:py-1 font-mono-tech text-[10.5px] uppercase bg-[var(--bg-elevated)] text-[var(--ink-primary)]"
                      >
                        LinkedIn
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ============================================================
            4. VERIFIED EVENT GALLERY (Gold Contests · Crimson Talks · Emerald Visits)
            ============================================================ */}
        <div id="eventos" className="space-y-7 pt-4">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <p className="font-mono-tech text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-violet-bright)] mb-2">
                {t.eventsEyebrow}
              </p>
              <h2 className="font-brutal uppercase text-3xl sm:text-4xl leading-[1.04] text-[var(--ink-primary)]">
                {t.eventsPrefix}{' '}
                <span className="brutal-sticker-emerald">{t.eventsSticker}</span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist">
              {[
                { key: 'all' as EventFilter, label: t.eventTabs.all, activeClass: 'brutal-btn-blue' },
                { key: 'concurso' as EventFilter, label: t.eventTabs.contests, activeClass: 'brutal-btn-gold' },
                { key: 'ponencia' as EventFilter, label: t.eventTabs.talks, activeClass: 'brutal-btn-crimson' },
                { key: 'conferencia-salida' as EventFilter, label: t.eventTabs.visits, activeClass: 'brutal-btn-emerald' },
              ].map((tab) => {
                const active = eventFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => runViewTransition(() => setEventFilter(tab.key))}
                    className={`brutal-btn px-3 py-1.5 font-mono-tech text-xs uppercase ${
                      active
                        ? tab.activeClass
                        : 'bg-[var(--bg-surface)] text-[var(--ink-secondary)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredEvents.map((ev, idx) => {
              const evText = t.events[ev.id];
              const cardClass =
                ev.type === 'ponencia'
                  ? 'brutal-card-crimson'
                  : ev.type === 'conferencia-salida'
                    ? 'brutal-card-emerald'
                    : 'brutal-card-gold';
              const tagStyle =
                ev.type === 'ponencia'
                  ? { backgroundColor: '#e5484d', color: '#ffffff' }
                  : ev.type === 'conferencia-salida'
                    ? { backgroundColor: '#19b880', color: '#06140f' }
                    : { backgroundColor: '#e2be63', color: '#091324' };

              return (
                <BlurReveal
                  key={ev.id}
                  delay={(idx % 4) * 0.06}
                  className={`group brutal-card brutal-card-interactive ${cardClass} flex flex-col justify-between overflow-hidden`}
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => runViewTransition(() => setPreviewEvent(ev))}
                      aria-label={`${t.zoomAria} ${evText?.title ?? ev.title}`}
                      className="relative aspect-[16/11] w-full overflow-hidden bg-[#0a0a0d] block cursor-pointer border-b-2 border-[var(--brutal-border)]"
                    >
                      <img
                        src={ev.photo}
                        alt={evText?.title ?? ev.title}
                        style={{ objectPosition: ev.photoPosition ?? 'center' }}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80" />
                      <span
                        className="absolute top-2.5 left-2.5 px-2 py-0.5 font-mono-tech text-[10px] font-bold uppercase tracking-[0.08em] border-2 border-[#091324]"
                        style={tagStyle}
                      >
                        {evText?.typeLabel ?? ev.typeLabel}
                      </span>
                      <span className="absolute bottom-2 right-2 w-7 h-7 flex items-center justify-center bg-[#091324] border-2 border-[#e2be63] text-[#e2be63] opacity-0 group-hover:opacity-100 transition-opacity">
                        <ZoomIn className="w-3.5 h-3.5" />
                      </span>
                    </button>

                    <div className="p-4">
                      <div className="flex items-center justify-between font-mono-tech text-[10.5px] text-[var(--ink-tertiary)] mb-1.5">
                        <span className="inline-flex items-center gap-1 font-semibold">
                          <Calendar className="w-3 h-3 text-[var(--accent-bright)]" />
                          {evText?.date ?? ev.date}
                        </span>
                        <span className="truncate ml-2">{ev.location}</span>
                      </div>

                      <h3 className="font-display font-bold text-[15px] text-[var(--ink-primary)] leading-snug group-hover:text-[var(--accent-bright)] transition-colors">
                        {evText?.title ?? ev.title}
                      </h3>

                      <p className="font-mono-tech text-[11px] font-semibold text-[var(--accent-ochre-ink)] mt-1">
                        {evText?.highlight ?? ev.highlight}
                      </p>

                      <p className="text-xs leading-relaxed text-[var(--ink-secondary)] mt-2">
                        {evText?.summary ?? ev.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 py-2.5 border-t-2 border-[var(--brutal-border-soft)] flex items-center justify-between text-[11px] font-mono-tech bg-[var(--bg-elevated)]/60">
                    <span className="inline-flex items-center gap-1 text-[var(--ink-tertiary)] truncate">
                      <MapPin className="w-3 h-3 shrink-0 text-[var(--accent-emerald-bright)]" />
                      {ev.location}
                    </span>
                    <a
                      href={ev.postUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 text-[var(--accent-bright)] font-bold hover:underline shrink-0 ml-2 uppercase"
                    >
                      {t.postLink}
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                </BlurReveal>
              );
            })}
          </div>
        </div>

        {/* ============================================================
            5. TECHNICAL STACK (Cobalt · Emerald · Crimson · Gold Boxes)
            ============================================================ */}
        <div className="pt-4">
          <p className="font-mono-tech text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-sky)] mb-4">
            {t.stackEyebrow}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {TECH_STACK.map((group, idx) => {
              const theme = STACK_THEMES[idx % STACK_THEMES.length];
              return (
                <div key={group.group} className={`brutal-card ${theme.card} p-4`}>
                  <h4 className={`font-brutal uppercase text-xs tracking-wide pb-2.5 border-b-2 border-[var(--hairline-strong)] mb-3 ${theme.title}`}>
                    {t.stackGroups[idx] ?? group.group}
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span key={item} className="brutal-kbd">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* CERTIFICATE MODAL */}
      <AnimatePresence>
        {previewCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => runViewTransition(() => setPreviewCert(null))}
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl max-h-[88dvh] brutal-card flex flex-col overflow-hidden"
            >
              <div className="p-4 border-b-2 border-[var(--brutal-border)] flex items-center justify-between gap-4 bg-[var(--bg-elevated)]">
                <div>
                  <p className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--accent-bright)]">
                    {previewCert.issuer} · {previewCert.date}
                  </p>
                  <h4 className="font-brutal uppercase text-base sm:text-lg text-[var(--ink-primary)]">
                    {previewCert.title}
                  </h4>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {previewCert.credlyUrl && (
                    <a
                      href={previewCert.credlyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hidden sm:inline-flex brutal-btn brutal-btn-gold px-3 py-1.5 text-xs uppercase"
                    >
                      Credly
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => runViewTransition(() => setPreviewCert(null))}
                    aria-label={t.closeLabel}
                    className="brutal-btn w-10 h-10 bg-[var(--bg-surface)] text-[var(--ink-primary)]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="flex-1 overflow-auto bg-[#0a0a0d] flex items-center justify-center p-3 sm:p-4 min-h-[54vh]">
                {previewCert.fileType === 'pdf' && previewCert.fileUrl ? (
                  <iframe src={previewCert.fileUrl} title={previewCert.title} className="w-full h-[66vh] border-0 bg-white" />
                ) : previewCert.fileUrl ? (
                  <img src={previewCert.fileUrl} alt={previewCert.title} className="max-w-full max-h-[70vh] object-contain" />
                ) : null}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* EVENT PHOTO LIGHTBOX MODAL */}
      <AnimatePresence>
        {previewEvent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-black/85 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => runViewTransition(() => setPreviewEvent(null))}
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl brutal-card overflow-hidden"
            >
              <div className="bg-black flex items-center justify-center max-h-[65vh] overflow-hidden">
                <img
                  src={previewEvent.photo}
                  alt={previewEventText?.title ?? previewEvent.title}
                  className="max-h-[65vh] w-full object-contain"
                />
              </div>
              <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t-2 border-[var(--brutal-border)] bg-[var(--bg-surface)]">
                <div>
                  <p className="font-mono-tech text-[11px] font-bold text-[var(--accent-bright)] uppercase tracking-[0.14em]">
                    {previewEventText?.typeLabel ?? previewEvent.typeLabel} · {previewEventText?.date ?? previewEvent.date} · {previewEvent.location}
                  </p>
                  <h4 className="font-brutal uppercase text-xl text-[var(--ink-primary)] mt-0.5">
                    {previewEventText?.title ?? previewEvent.title}
                  </h4>
                  <p className="text-sm text-[var(--ink-secondary)] mt-1">
                    {previewEventText?.summary ?? previewEvent.summary}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={previewEvent.postUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="brutal-btn brutal-btn-gold px-4 py-2 text-xs uppercase"
                  >
                    {t.viewOnLinkedin}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => runViewTransition(() => setPreviewEvent(null))}
                    aria-label={t.closeLabel}
                    className="brutal-btn w-9 h-9 bg-[var(--bg-elevated)] text-[var(--ink-primary)]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* EXPERIENCE EVIDENCE PHOTO LIGHTBOX MODAL */}
      <AnimatePresence>
        {previewExpMeta && previewExpText && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-black/85 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => runViewTransition(() => setPreviewExpIdx(null))}
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl brutal-card overflow-hidden"
            >
              <div
                className="flex items-center justify-center max-h-[68vh] overflow-hidden"
                style={{ backgroundColor: previewExpMeta.photoBg ?? '#0a0a0d' }}
              >
                <img
                  src={previewExpMeta.photo}
                  alt={previewExpText.photoCaption}
                  className="max-h-[68vh] w-full object-contain"
                />
              </div>
              <div className="p-5 flex items-center justify-between gap-4 border-t-2 border-[var(--brutal-border)] bg-[var(--bg-surface)]">
                <div>
                  <p className="font-mono-tech text-[11px] font-bold text-[var(--accent-bright)] uppercase tracking-[0.14em]">
                    {previewExpText.period} · {previewExpText.organization}
                  </p>
                  <h4 className="font-brutal uppercase text-xl text-[var(--ink-primary)] mt-0.5">
                    {previewExpText.role}
                  </h4>
                  <p className="text-xs sm:text-sm text-[var(--ink-secondary)] mt-0.5">
                    {previewExpText.photoCaption}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => runViewTransition(() => setPreviewExpIdx(null))}
                  aria-label={t.closeLabel}
                  className="brutal-btn w-9 h-9 shrink-0 bg-[var(--bg-elevated)] text-[var(--ink-primary)]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
