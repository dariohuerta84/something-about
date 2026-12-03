import { useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Quote,
  Send,
} from 'lucide-react';
import {
  PROFILE,
  RECOGNITIONS,
  TESTIMONIALS,
} from '../data/portfolioData';
import {
  BlurReveal,
  SkewSettleCard,
  WordBlurHeading,
} from './MotionPrimitives';
import { NAV_ITEMS } from './Navbar';

export function ContactsSection() {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sentHint, setSentHint] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleCompose = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Contacto desde Something About — ${senderName || 'Visitante'}`
    );
    const body = encodeURIComponent(
      `Hola Matias Darío,\n\n${message}\n\nSaludos,\n${senderName}${senderEmail ? `\n(${senderEmail})` : ''}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSentHint(true);
    setTimeout(() => setSentHint(false), 4000);
  };

  return (
    <>
      {/* ============================================================
          CONTACTS (#contacts): ANEXOS — TESTIMONIOS & RECONOCIMIENTOS
          ============================================================ */}
      <section
        id="contacts"
        className="py-16 md:py-22"
      >
        <div className="max-w-6xl mx-auto px-5 md:px-8 space-y-18">
          <div>
            <div className="mb-10">
              <BlurReveal>
                <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--accent-primary)] mb-2">
                  04 · Anexos — Testimonios
                </p>
              </BlurReveal>
              <WordBlurHeading
                text="Referencias de mentores y compañeros"
                as="h2"
                className="font-serif-editorial font-bold text-3xl sm:text-4xl tracking-[-0.02em] text-[var(--ink-primary)]"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
              {TESTIMONIALS.map((t, idx) => {
                const colSpan = idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
                return (
                  <SkewSettleCard
                    key={t.id}
                    delay={idx * 0.06}
                    className={`${colSpan} border border-[var(--hairline-strong)] bg-[var(--bg-surface)] p-5 sm:p-6 flex flex-col justify-between hover:border-[var(--accent-primary)] transition-colors`}
                  >
                    <div>
                      <Quote className="w-4 h-4 text-[var(--accent-primary)] opacity-80 mb-3" />
                      <blockquote className="font-serif-editorial italic text-[16px] leading-[1.62] text-[var(--ink-primary)]">
                        “{t.quote}”
                      </blockquote>
                    </div>

                    <div className="mt-5 pt-3.5 border-t border-[var(--hairline)] flex items-center gap-3">
                      <div
                        className="w-9 h-9 flex items-center justify-center font-mono-tech text-xs font-bold border border-[var(--accent-primary)] text-[var(--accent-primary)] bg-[var(--accent-soft)] shrink-0"
                        aria-hidden="true"
                      >
                        {t.initials}
                      </div>
                      <div>
                        <p className="font-display font-semibold text-sm text-[var(--ink-primary)]">
                          {t.author}
                        </p>
                        <p className="text-xs text-[var(--ink-secondary)]">{t.role}</p>
                      </div>
                    </div>
                  </SkewSettleCard>
                );
              })}
            </div>
          </div>

          {/* Reconocimientos */}
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--accent-primary)] mb-4">
              Reconocimientos
            </p>
            <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
              {RECOGNITIONS.map((rec) => (
                <div
                  key={rec.title}
                  className="py-3.5 grid grid-cols-1 md:grid-cols-12 gap-1 md:gap-6 items-baseline"
                >
                  <span className="md:col-span-1 font-mono-tech text-xs text-[var(--accent-ochre)] font-semibold">
                    {rec.year}
                  </span>
                  <span className="md:col-span-6 font-display font-semibold text-sm sm:text-[15px] text-[var(--ink-primary)]">
                    {rec.title}
                  </span>
                  <span className="md:col-span-5 text-xs sm:text-sm text-[var(--ink-secondary)] md:text-right">
                    {rec.org}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          DIRECT (#direct): CONTACTO DIRECTO (Right after Contacts!)
          ============================================================ */}
      <section
        id="direct"
        className="py-18 md:py-24 border-t border-[var(--hairline)]"
      >
        <div className="max-w-6xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div>
              <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--accent-primary)] mb-2">
                05 · Direct
              </p>
              <WordBlurHeading
                text="Hablemos directamente."
                as="h2"
                className="font-serif-editorial font-bold text-3xl sm:text-4xl tracking-[-0.02em] text-[var(--ink-primary)]"
              />
              <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--ink-secondary)] mt-3">
                Disponible para prácticas preprofesionales, investigación aplicada y proyectos de ingeniería.
              </p>
            </div>

            <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
              <div className="py-3 flex items-center justify-between gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-3 text-sm text-[var(--ink-primary)] hover:text-[var(--accent-primary)]"
                >
                  <Mail className="w-4 h-4 text-[var(--accent-primary)] shrink-0" />
                  <span>{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1 font-mono-tech text-[11px] text-[var(--ink-secondary)] hover:text-[var(--accent-primary)] cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-[var(--accent-primary)]" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copiado' : 'Copiar'}
                </button>
              </div>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 flex items-center justify-between gap-3 text-sm text-[var(--ink-primary)] hover:text-[var(--accent-primary)] group"
              >
                <span className="flex items-center gap-3">
                  <Linkedin className="w-4 h-4 text-[var(--accent-primary)] shrink-0" />
                  <span>LinkedIn</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-[var(--ink-tertiary)] group-hover:text-[var(--accent-primary)]" />
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 flex items-center justify-between gap-3 text-sm text-[var(--ink-primary)] hover:text-[var(--accent-primary)] group"
              >
                <span className="flex items-center gap-3">
                  <Github className="w-4 h-4 text-[var(--accent-primary)] shrink-0" />
                  <span>github.com/dariohuerta84</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-[var(--ink-tertiary)] group-hover:text-[var(--accent-primary)]" />
              </a>

              <a
                href="tel:+51954636733"
                className="py-3 flex items-center justify-between gap-3 text-sm text-[var(--ink-primary)] hover:text-[var(--accent-primary)]"
              >
                <span className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[var(--accent-primary)] shrink-0" />
                  <span>{PROFILE.phone}</span>
                </span>
                <span className="font-mono-tech text-[11px] text-[var(--ink-tertiary)]">Lima, PE</span>
              </a>

              <div className="py-3 flex items-center gap-3 text-sm text-[var(--ink-secondary)]">
                <MapPin className="w-4 h-4 text-[var(--accent-primary)] shrink-0" />
                <span>UPCH · Lima, Perú</span>
              </div>
            </div>
          </div>

          <BlurReveal
            delay={0.08}
            className="lg:col-span-7 border border-[var(--hairline-strong)] bg-[var(--bg-surface)] p-6"
          >
            <form onSubmit={handleCompose} className="space-y-4">
              <div className="flex items-center justify-between border-b border-[var(--hairline)] pb-3.5">
                <h3 className="font-display font-bold text-sm uppercase tracking-[0.08em] text-[var(--ink-primary)]">
                  Mensaje Directo
                </h3>
                <a
                  href="./cv/CV_Matias_Huerta_UPCH_Foto.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--accent-primary)] hover:underline"
                >
                  <Download className="w-3.5 h-3.5" />
                  CV PDF
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <input
                  type="text"
                  required
                  aria-label="Tu nombre"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Nombre o institución"
                  className="w-full px-3.5 py-2.5 text-sm bg-[var(--bg-canvas)] border border-[var(--hairline-strong)] text-[var(--ink-primary)] placeholder:text-[var(--ink-tertiary)] focus:outline-none focus:border-[var(--accent-primary)]"
                />
                <input
                  type="email"
                  required
                  aria-label="Tu correo"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="tu@correo.com"
                  className="w-full px-3.5 py-2.5 text-sm bg-[var(--bg-canvas)] border border-[var(--hairline-strong)] text-[var(--ink-primary)] placeholder:text-[var(--ink-tertiary)] focus:outline-none focus:border-[var(--accent-primary)]"
                />
              </div>

              <textarea
                rows={4}
                required
                aria-label="Mensaje"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Escribe tu mensaje..."
                className="w-full px-3.5 py-2.5 text-sm bg-[var(--bg-canvas)] border border-[var(--hairline-strong)] text-[var(--ink-primary)] placeholder:text-[var(--ink-tertiary)] focus:outline-none focus:border-[var(--accent-primary)] resize-y"
              />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  style={{ backgroundColor: 'var(--accent-primary)' }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white hover:brightness-110 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Enviar Correo
                </button>
                {sentHint && (
                  <span className="font-mono-tech text-xs text-[var(--accent-primary)]">
                    Borrador listo en tu correo.
                  </span>
                )}
              </div>
            </form>
          </BlurReveal>
        </div>
      </section>

      {/* CLEAN MINIMAL FOOTER (No giant watermark, no course tag) */}
      <footer
        className="border-t border-[var(--hairline)] py-8"
        style={{ backgroundColor: 'var(--bg-surface)' }}
      >
        <div className="max-w-6xl mx-auto px-5 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-display font-bold text-base text-[var(--ink-primary)]">
              {PROFILE.brand}
              <span style={{ color: 'var(--accent-primary)' }}>.</span>
            </span>
            <span className="text-[var(--hairline-strong)]">|</span>
            <span className="font-mono-tech text-xs text-[var(--ink-tertiary)]">
              {PROFILE.fullName}
            </span>
          </div>

          <nav className="flex flex-wrap items-center gap-4 text-xs font-medium text-[var(--ink-secondary)]">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="hover:text-[var(--accent-primary)] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </footer>
    </>
  );
}
