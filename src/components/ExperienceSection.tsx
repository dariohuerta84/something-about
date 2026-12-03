import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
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
  LINKEDIN_EVENTS,
  PROFILE,
  TECH_STACK,
  type CertificateItem,
  type ExperienceItem,
  type LinkedInEventItem,
} from '../data/portfolioData';
import {
  BlurReveal,
  EDITORIAL_EASE,
  WordBlurHeading,
  runViewTransition,
} from './MotionPrimitives';

type CertFilter = 'all' | 'ciberseguridad' | 'ia-datos' | 'profesional';
type EventFilter = 'all' | 'concurso' | 'ponencia' | 'conferencia-salida';

export function ExperienceSection() {
  const [selectedCvId, setSelectedCvId] = useState<string>(CV_TRACKS[0].id);
  const [certFilter, setCertFilter] = useState<CertFilter>('all');
  const [eventFilter, setEventFilter] = useState<EventFilter>('all');
  const [previewCert, setPreviewCert] = useState<CertificateItem | null>(null);
  const [previewEvent, setPreviewEvent] = useState<LinkedInEventItem | null>(null);
  const [previewExp, setPreviewExp] = useState<ExperienceItem | null>(null);

  const selectedCv = CV_TRACKS.find((c) => c.id === selectedCvId) ?? CV_TRACKS[0];

  const filteredCerts =
    certFilter === 'all'
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.category === certFilter);

  const filteredEvents =
    eventFilter === 'all'
      ? LINKEDIN_EVENTS
      : LINKEDIN_EVENTS.filter((e) => e.type === eventFilter);

  return (
    <section
      id="experience"
      className="py-16 md:py-22"
    >
      <div className="max-w-6xl mx-auto px-5 md:px-8 space-y-20">
        {/* ============================================================
            1. EXPERIENCIA (Compact & Scannable)
            ============================================================ */}
        <div>
          <BlurReveal>
            <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--accent-primary)] mb-2">
              02 · Desarrollo Profesional
            </p>
          </BlurReveal>
          <WordBlurHeading
            text="Experiencia en investigación y liderazgo"
            as="h2"
            className="font-serif-editorial font-bold text-3xl sm:text-4xl tracking-[-0.02em] text-[var(--ink-primary)] mb-10"
          />

          <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
            {EXPERIENCES.map((exp, idx) => (
              <BlurReveal key={`${exp.role}-${exp.period}`} delay={idx * 0.06}>
                <article className="py-7 md:py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-center">
                  {/* Text & Impact Column */}
                  <div className="lg:col-span-8 space-y-3">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-bright)]">
                        {exp.period}
                      </p>
                      <span className="text-[var(--hairline-strong)]">/</span>
                      <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[var(--ink-tertiary)]">
                        {exp.organization}
                      </p>
                    </div>

                    <h3 className="font-serif-editorial font-bold text-xl sm:text-2xl text-[var(--ink-primary)]">
                      {exp.role}
                    </h3>

                    <ul className="space-y-1.5">
                      {exp.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="text-sm leading-relaxed text-[var(--ink-secondary)] flex items-start gap-2.5"
                        >
                          <span
                            className="w-1.5 h-1.5 mt-2 shrink-0"
                            style={{ backgroundColor: 'var(--accent-primary)' }}
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-x-3.5 gap-y-1 pt-1 font-mono-tech text-[11px] text-[var(--ink-tertiary)]">
                      {exp.tags.map((tag) => (
                        <span key={tag} className="before:content-['#'] before:text-[var(--accent-primary)] before:mr-0.5">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Real Experience Evidence Photo Card */}
                  <div className="lg:col-span-4">
                    <button
                      type="button"
                      onClick={() => runViewTransition(() => setPreviewExp(exp))}
                      aria-label={`Ampliar foto de ${exp.role}`}
                      className="group relative w-full overflow-hidden border border-[var(--hairline-strong)] hover:border-[var(--accent-bright)] transition-colors bg-[var(--bg-surface)] block cursor-pointer text-left"
                    >
                      <div
                        className="relative aspect-[16/10] w-full overflow-hidden"
                        style={{ backgroundColor: exp.photoBg ?? '#071022' }}
                      >
                        <img
                          src={exp.photo}
                          alt={exp.photoAlt}
                          className={`w-full h-full transition-transform duration-700 ease-out group-hover:scale-105 ${
                            exp.photoFit === 'contain' ? 'object-contain p-3' : 'object-cover'
                          }`}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                        <span className="absolute top-2.5 right-2.5 w-7 h-7 flex items-center justify-center bg-[#061024]/80 border border-sky-400/35 text-sky-200 opacity-0 group-hover:opacity-100 transition-opacity">
                          <ZoomIn className="w-3.5 h-3.5" />
                        </span>
                      </div>
                      <div className="px-3.5 py-2 border-t border-[var(--hairline)] flex items-center justify-between gap-2">
                        <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-[var(--ink-secondary)] truncate">
                          {exp.photoCaption}
                        </span>
                        <span className="font-mono-tech text-[10px] text-[var(--accent-bright)] shrink-0">
                          Ampliar
                        </span>
                      </div>
                    </button>
                  </div>
                </article>
              </BlurReveal>
            ))}
          </div>
        </div>

        {/* ============================================================
            2. CV CON FOTO PROFESIONAL + LINKEDIN
            ============================================================ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <BlurReveal className="lg:col-span-7 border border-[var(--hairline-strong)] bg-[var(--bg-surface)] p-6 flex flex-col justify-between gap-5">
            <div>
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-[var(--hairline)]">
                <div>
                  <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.18em] text-[var(--accent-primary)]">
                    Currículum Vitae · PDF
                  </p>
                  <h3 className="font-serif-editorial font-bold text-2xl text-[var(--ink-primary)]">
                    CV Profesional &amp; Versiones ATS
                  </h3>
                </div>
                <img
                  src="./images/matias-real.jpg"
                  alt="Foto profesional de Matias Darío"
                  className="w-12 h-14 object-cover object-top border border-[var(--accent-primary)] shrink-0"
                />
              </div>

              <div className="flex flex-wrap gap-2 mt-4">
                {CV_TRACKS.map((track) => {
                  const active = track.id === selectedCv.id;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => runViewTransition(() => setSelectedCvId(track.id))}
                      className={`px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
                        active
                          ? 'border-[var(--accent-primary)] text-white'
                          : 'border-[var(--hairline)] text-[var(--ink-secondary)] hover:border-[var(--accent-primary)]'
                      }`}
                      style={active ? { backgroundColor: 'var(--accent-primary)' } : undefined}
                    >
                      {track.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 p-3.5 border-l-2 border-[var(--accent-primary)] bg-[var(--bg-elevated)] flex flex-wrap items-center justify-between gap-2">
                <span className="font-display font-semibold text-sm text-[var(--ink-primary)]">
                  {selectedCv.roleFocus}
                </span>
                {selectedCv.hasPhoto && (
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--accent-ochre)]">
                    Con foto profesional
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={selectedCv.file}
                target="_blank"
                rel="noopener noreferrer"
                style={{ backgroundColor: 'var(--accent-primary)' }}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:brightness-110"
              >
                <Eye className="w-4 h-4" />
                Abrir PDF
              </a>
              <a
                href={selectedCv.file}
                download
                className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold border border-[var(--hairline-strong)] text-[var(--ink-primary)] hover:border-[var(--accent-primary)]"
              >
                <Download className="w-4 h-4" />
                Descargar
              </a>
            </div>
          </BlurReveal>

          <BlurReveal
            delay={0.08}
            className="lg:col-span-5 border border-[var(--hairline-strong)] bg-[var(--bg-surface)] p-6 flex flex-col justify-between gap-5"
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[var(--hairline)]">
                <span className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent-primary)]">
                  <Linkedin className="w-4 h-4" />
                  LinkedIn
                </span>
                <span className="font-mono-tech text-[11px] text-[var(--ink-tertiary)]">
                  {PROFILE.linkedinFollowers}
                </span>
              </div>
              <h3 className="font-serif-editorial font-bold text-xl text-[var(--ink-primary)] mt-4">
                {PROFILE.fullName}
              </h3>
              <p className="font-mono-tech text-xs leading-relaxed text-[var(--ink-secondary)] mt-2">
                {PROFILE.linkedinHeadline}
              </p>
            </div>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-between px-4 py-2.5 border border-[var(--accent-primary)] text-sm font-semibold text-[var(--accent-primary)] hover:bg-[var(--accent-primary)] hover:text-white transition-colors"
            >
              <span>Ver Perfil Optimizado</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </BlurReveal>
        </div>

        {/* ============================================================
            3. CERTIFICACIONES E INSIGNIAS CLICKEABLES (Compact Rows)
            ============================================================ */}
        <div id="certificados" className="space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--accent-primary)] mb-1.5">
                Credenciales &amp; Insignias Clickeables
              </p>
              <WordBlurHeading
                text="Certificaciones verificadas"
                as="h2"
                className="font-serif-editorial font-bold text-3xl sm:text-4xl tracking-[-0.02em] text-[var(--ink-primary)]"
              />
            </div>

            <div className="flex flex-wrap gap-2" role="tablist">
              {[
                { key: 'all', label: `Todas (${CERTIFICATES.length})` },
                { key: 'ciberseguridad', label: 'Ciberseguridad' },
                { key: 'ia-datos', label: 'IA & Datos' },
                { key: 'profesional', label: 'Remoto' },
              ].map((tab) => {
                const active = certFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => runViewTransition(() => setCertFilter(tab.key as CertFilter))}
                    className={`px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
                      active
                        ? 'border-[var(--accent-primary)] text-white'
                        : 'border-[var(--hairline)] text-[var(--ink-secondary)] hover:border-[var(--accent-primary)]'
                    }`}
                    style={active ? { backgroundColor: 'var(--accent-primary)' } : undefined}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
            {filteredCerts.map((cert) => (
              <div
                key={cert.id}
                className="py-3.5 grid grid-cols-1 lg:grid-cols-12 gap-3 items-center hover:bg-[var(--accent-soft)] transition-colors px-2.5 -mx-2.5"
              >
                <div className="lg:col-span-2 font-mono-tech text-xs text-[var(--ink-tertiary)]">
                  {cert.date}
                </div>

                <div className="lg:col-span-6 flex flex-col sm:flex-row sm:items-center gap-x-3 gap-y-0.5">
                  <span className="inline-flex items-center gap-2 font-display font-semibold text-sm sm:text-[15px] text-[var(--ink-primary)]">
                    <BadgeCheck className="w-4 h-4 text-[var(--accent-primary)] shrink-0" />
                    {cert.title}
                  </span>
                  <span className="text-xs text-[var(--ink-tertiary)]">
                    — {cert.issuer}
                  </span>
                </div>

                <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-2">
                  {cert.credlyUrl && (
                    <a
                      href={cert.credlyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ backgroundColor: 'var(--accent-primary)' }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white hover:brightness-110"
                    >
                      <Award className="w-3.5 h-3.5" />
                      Credly
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  )}
                  {cert.fileUrl && (
                    <button
                      type="button"
                      onClick={() => runViewTransition(() => setPreviewCert(cert))}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border border-[var(--hairline-strong)] text-[var(--ink-primary)] hover:border-[var(--accent-primary)] cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      {cert.fileType === 'pdf' ? 'PDF' : 'Certificado'}
                    </button>
                  )}
                  {cert.externalUrl && !cert.credlyUrl && !cert.fileUrl && (
                    <a
                      href={cert.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold border border-[var(--hairline-strong)] text-[var(--ink-primary)] hover:border-[var(--accent-primary)]"
                    >
                      LinkedIn
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ============================================================
            4. GALERÍA VISUAL DE EVENTOS, CONCURSOS Y SALIDAS (CON FOTOS REALES!)
            ============================================================ */}
        <div id="eventos" className="space-y-7 pt-4">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--accent-primary)] mb-1.5">
                Galería Verificada · LinkedIn
              </p>
              <WordBlurHeading
                text="Eventos, concursos, ponencias y salidas"
                as="h2"
                className="font-serif-editorial font-bold text-3xl sm:text-4xl tracking-[-0.02em] text-[var(--ink-primary)]"
              />
            </div>

            <div className="flex flex-wrap gap-2" role="tablist">
              {[
                { key: 'all', label: `Todos (${LINKEDIN_EVENTS.length})` },
                { key: 'concurso', label: 'Concursos' },
                { key: 'ponencia', label: 'Ponencias' },
                { key: 'conferencia-salida', label: 'Salidas & Conf.' },
              ].map((tab) => {
                const active = eventFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => runViewTransition(() => setEventFilter(tab.key as EventFilter))}
                    className={`px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
                      active
                        ? 'border-[var(--accent-primary)] text-white'
                        : 'border-[var(--hairline)] text-[var(--ink-secondary)] hover:border-[var(--accent-primary)]'
                    }`}
                    style={active ? { backgroundColor: 'var(--accent-primary)' } : undefined}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredEvents.map((ev, idx) => (
              <BlurReveal
                key={ev.id}
                delay={(idx % 4) * 0.06}
                className="group border border-[var(--hairline-strong)] bg-[var(--bg-surface)] flex flex-col justify-between overflow-hidden hover:border-[var(--accent-primary)] transition-colors"
              >
                <div>
                  {/* Real Event Photograph */}
                  <button
                    type="button"
                    onClick={() => runViewTransition(() => setPreviewEvent(ev))}
                    aria-label={`Ampliar foto de ${ev.title}`}
                    className="relative aspect-[16/11] w-full overflow-hidden bg-[#081224] block cursor-pointer border-b border-[var(--hairline)]"
                  >
                    <img
                      src={ev.photo}
                      alt={ev.title}
                      style={{ objectPosition: ev.photoPosition ?? 'center' }}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80" />
                    <span className="absolute top-2.5 left-2.5 px-2 py-0.5 font-mono-tech text-[10px] uppercase tracking-[0.12em] bg-[#061024]/85 text-sky-300 border border-sky-400/35">
                      {ev.typeLabel}
                    </span>
                    <span className="absolute bottom-2 right-2 w-7 h-7 flex items-center justify-center bg-black/70 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <ZoomIn className="w-3.5 h-3.5" />
                    </span>
                  </button>

                  <div className="p-4">
                    <div className="flex items-center justify-between font-mono-tech text-[10.5px] text-[var(--ink-tertiary)] mb-1.5">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-[var(--accent-primary)]" />
                        {ev.date}
                      </span>
                      <span className="truncate ml-2">{ev.location}</span>
                    </div>

                    <h3 className="font-display font-bold text-[15px] text-[var(--ink-primary)] leading-snug group-hover:text-[var(--accent-primary)] transition-colors">
                      {ev.title}
                    </h3>

                    <p className="font-mono-tech text-[11px] text-[var(--accent-ochre)] mt-1">
                      {ev.highlight}
                    </p>

                    <p className="text-xs leading-relaxed text-[var(--ink-secondary)] mt-2">
                      {ev.summary}
                    </p>
                  </div>
                </div>

                <div className="px-4 py-2.5 border-t border-[var(--hairline)] flex items-center justify-between text-[11px] font-mono-tech">
                  <span className="inline-flex items-center gap-1 text-[var(--ink-tertiary)] truncate">
                    <MapPin className="w-3 h-3 shrink-0 text-[var(--accent-primary)]" />
                    {ev.location}
                  </span>
                  <a
                    href={ev.postUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 text-[var(--accent-primary)] font-semibold hover:underline shrink-0 ml-2"
                  >
                    Post
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </BlurReveal>
            ))}
          </div>
        </div>

        {/* ============================================================
            5. STACK TECNOLÓGICO (Compact 4-Col Matrix)
            ============================================================ */}
        <div className="pt-6 border-t border-[var(--hairline)]">
          <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--accent-primary)] mb-5">
            Stack Técnico
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-[var(--hairline)] divide-y lg:divide-y-0 lg:divide-x divide-[var(--hairline)]">
            {TECH_STACK.map((group) => (
              <div key={group.group} className="py-5 lg:px-5 first:lg:pl-0 last:lg:pr-0">
                <h4 className="font-display font-bold text-sm text-[var(--ink-primary)] pb-2.5 border-b border-[var(--hairline)] mb-3">
                  {group.group}
                </h4>
                <ul className="space-y-1.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="font-mono-tech text-xs text-[var(--ink-secondary)] flex items-center gap-2"
                    >
                      <span className="w-1 h-1 rounded-full shrink-0" style={{ backgroundColor: 'var(--accent-primary)' }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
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
            className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => runViewTransition(() => setPreviewCert(null))}
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--hairline-strong)' }}
              className="w-full max-w-4xl max-h-[90vh] border flex flex-col overflow-hidden shadow-2xl"
            >
              <div className="p-4 border-b border-[var(--hairline)] flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent-primary)]">
                    {previewCert.issuer} · {previewCert.date}
                  </p>
                  <h4 className="font-serif-editorial font-bold text-lg text-[var(--ink-primary)]">
                    {previewCert.title}
                  </h4>
                </div>
                <div className="flex items-center gap-2">
                  {previewCert.credlyUrl && (
                    <a
                      href={previewCert.credlyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ backgroundColor: 'var(--accent-primary)' }}
                      className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-white"
                    >
                      Credly
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => runViewTransition(() => setPreviewCert(null))}
                    aria-label="Cerrar"
                    className="w-8 h-8 flex items-center justify-center border border-[var(--hairline)] text-[var(--ink-primary)] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="flex-1 overflow-auto bg-[#070f1f] flex items-center justify-center p-4 min-h-[58vh]">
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
            className="fixed inset-0 z-[70] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => runViewTransition(() => setPreviewEvent(null))}
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--hairline-strong)' }}
              className="w-full max-w-3xl border overflow-hidden shadow-2xl"
            >
              <div className="bg-black flex items-center justify-center max-h-[65vh] overflow-hidden">
                <img
                  src={previewEvent.photo}
                  alt={previewEvent.title}
                  className="max-h-[65vh] w-full object-contain"
                />
              </div>
              <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[var(--hairline)]">
                <div>
                  <p className="font-mono-tech text-[11px] text-[var(--accent-primary)] uppercase tracking-[0.14em]">
                    {previewEvent.typeLabel} · {previewEvent.date} · {previewEvent.location}
                  </p>
                  <h4 className="font-serif-editorial font-bold text-xl text-[var(--ink-primary)] mt-0.5">
                    {previewEvent.title}
                  </h4>
                  <p className="text-sm text-[var(--ink-secondary)] mt-1">{previewEvent.summary}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={previewEvent.postUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ backgroundColor: 'var(--accent-primary)' }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white"
                  >
                    Ver en LinkedIn
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => runViewTransition(() => setPreviewEvent(null))}
                    aria-label="Cerrar foto"
                    className="w-9 h-9 flex items-center justify-center border border-[var(--hairline)] text-[var(--ink-primary)] cursor-pointer"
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
        {previewExp && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => runViewTransition(() => setPreviewExp(null))}
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--hairline-strong)' }}
              className="w-full max-w-3xl border overflow-hidden shadow-2xl"
            >
              <div
                className="flex items-center justify-center max-h-[68vh] overflow-hidden"
                style={{ backgroundColor: previewExp.photoBg ?? '#050b16' }}
              >
                <img
                  src={previewExp.photo}
                  alt={previewExp.photoAlt}
                  className="max-h-[68vh] w-full object-contain"
                />
              </div>
              <div className="p-5 flex items-center justify-between gap-4 border-t border-[var(--hairline)]">
                <div>
                  <p className="font-mono-tech text-[11px] text-[var(--accent-bright)] uppercase tracking-[0.14em]">
                    {previewExp.period} · {previewExp.organization}
                  </p>
                  <h4 className="font-serif-editorial font-bold text-xl text-[var(--ink-primary)] mt-0.5">
                    {previewExp.role}
                  </h4>
                  <p className="text-xs sm:text-sm text-[var(--ink-secondary)] mt-0.5">
                    {previewExp.photoCaption}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => runViewTransition(() => setPreviewExp(null))}
                  aria-label="Cerrar imagen"
                  className="w-9 h-9 shrink-0 flex items-center justify-center border border-[var(--hairline)] text-[var(--ink-primary)] cursor-pointer"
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
