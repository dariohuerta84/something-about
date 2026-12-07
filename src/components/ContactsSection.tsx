import { useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Quote,
  Send,
  Trophy,
} from 'lucide-react';
import {
  getPrimaryCvUrl,
  PROFILE,
  TESTIMONIALS,
} from '../data/portfolioData';
import { useLanguage } from '../i18n/LanguageContext';
import { getTranslations } from '../i18n/translations';
import {
  BlurReveal,
  SkewSettleCard,
} from './MotionPrimitives';
import { HeroParticlesCanvas } from './HeroParticlesCanvas';
import { NAV_ITEMS } from './Navbar';

// Harmonized 6-color Neo-Brutalist rhythm for Testimonials & Recognitions
const TESTIMONIAL_THEMES = [
  { card: 'brutal-card-sky', quote: 'text-[var(--accent-sky)]', badgeBg: '#38bdf8', badgeInk: '#061322' },
  { card: 'brutal-card-crimson', quote: 'text-[var(--accent-crimson-bright)]', badgeBg: '#e5484d', badgeInk: '#ffffff' },
  { card: 'brutal-card-emerald', quote: 'text-[var(--accent-emerald-bright)]', badgeBg: '#19b880', badgeInk: '#06140f' },
  { card: 'brutal-card-violet', quote: 'text-[var(--accent-violet-bright)]', badgeBg: '#8b5cf6', badgeInk: '#ffffff' },
  { card: 'brutal-card-gold', quote: 'text-[var(--accent-ochre)]', badgeBg: '#e2be63', badgeInk: '#091324' },
];

const RECOGNITION_THEMES = [
  { card: 'brutal-card-gold', icon: 'text-[var(--accent-ochre)] border-[#e2be63]' },
  { card: 'brutal-card-emerald', icon: 'text-[var(--accent-emerald-bright)] border-[var(--accent-emerald)]' },
  { card: 'brutal-card-sky', icon: 'text-[var(--accent-sky)] border-[var(--accent-sky)]' },
  { card: 'brutal-card-violet', icon: 'text-[var(--accent-violet-bright)] border-[var(--accent-violet)]' },
  { card: 'brutal-card-crimson', icon: 'text-[var(--accent-crimson-bright)] border-[var(--accent-crimson)]' },
];

export function ContactsSection() {
  const { lang } = useLanguage();
  const t = getTranslations(lang).contacts;
  const directRef = useRef<HTMLElement>(null);

  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `${t.mailSubjectPrefix}${senderName || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `${t.mailGreeting}\n\n${message}\n\n${t.mailRegards}\n${senderName}${senderEmail ? `\n(${senderEmail})` : ''}`
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (honeypot.trim() !== '') {
      // Silent honeypot drop for bots
      setFormStatus('success');
      return;
    }

    setFormStatus('sending');
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: senderName.trim(),
          email: senderEmail.trim(),
          message: message.trim(),
          _subject: `${t.mailSubjectPrefix}${senderName.trim()}`,
          _replyto: senderEmail.trim(),
          _template: 'table',
          _captcha: 'false',
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      if (data.success === 'true' || data.success === true) {
        setFormStatus('success');
        setSenderName('');
        setSenderEmail('');
        setMessage('');
      } else {
        throw new Error('Relay returned unsuccessful status');
      }
    } catch {
      setFormStatus('error');
    }
  };

  return (
    <>
      {/* ============================================================
          CONTACTS (#contacts): TESTIMONIALS & RECOGNITIONS
          ============================================================ */}
      <section id="contacts" className="py-12 sm:py-16 md:py-22">
        <div className="max-w-6xl mx-auto px-4 sm:px-5 md:px-8 space-y-12 sm:space-y-18">
          <div>
            <div className="mb-10">
              <BlurReveal>
                <p className="font-mono-tech text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-crimson-bright)] mb-2.5">
                  {t.eyebrow}
                </p>
              </BlurReveal>
              <BlurReveal delay={0.05}>
                <h2 className="font-brutal uppercase text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.02] text-[var(--ink-primary)]">
                  {t.titlePrefix}{' '}
                  <span className="brutal-sticker-crimson">{t.titleSticker}</span>
                </h2>
              </BlurReveal>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
              {TESTIMONIALS.map((item, idx) => {
                const colSpan = idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
                const tr = t.testimonials[item.id];
                const theme = TESTIMONIAL_THEMES[idx % TESTIMONIAL_THEMES.length];
                return (
                  <SkewSettleCard
                    key={item.id}
                    delay={idx * 0.06}
                    className={`${colSpan} brutal-card brutal-card-interactive ${theme.card} p-5 sm:p-6 flex flex-col justify-between`}
                  >
                    <div>
                      <Quote className={`w-5 h-5 mb-3 ${theme.quote}`} strokeWidth={2.2} />
                      <blockquote className="text-[14.5px] sm:text-[15px] leading-[1.64] text-[var(--ink-primary)] font-medium">
                        “{tr?.quote ?? item.quote}”
                      </blockquote>
                    </div>

                    <div className="mt-5 pt-3.5 border-t-2 border-[var(--hairline)] flex items-center gap-3">
                      <div
                        className="w-10 h-10 flex items-center justify-center font-mono-tech text-xs font-extrabold border-2 border-[#091324] shadow-[2px_2px_0px_var(--brutal-shadow)] shrink-0"
                        style={{ backgroundColor: theme.badgeBg, color: theme.badgeInk }}
                        aria-hidden="true"
                      >
                        {item.initials}
                      </div>
                      <div>
                        <p className="font-display font-bold text-sm text-[var(--ink-primary)]">
                          {item.author}
                        </p>
                        <p className="font-mono-tech text-[11px] text-[var(--ink-secondary)]">
                          {tr?.role ?? item.role}
                        </p>
                      </div>
                    </div>
                  </SkewSettleCard>
                );
              })}
            </div>
          </div>

          {/* Recognitions — Multi-Accent 2-Column Tactile Grid */}
          <div>
            <p className="font-mono-tech text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-sky)] mb-4">
              {t.recognitionsEyebrow}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {t.recognitions.map((rec, idx) => {
                const theme = RECOGNITION_THEMES[idx % RECOGNITION_THEMES.length];
                return (
                  <div
                    key={rec.title}
                    className={`brutal-card brutal-card-interactive ${theme.card} p-4 flex items-start gap-3.5`}
                  >
                    <span className={`w-10 h-10 shrink-0 border-2 bg-[var(--bg-elevated)] shadow-[2px_2px_0px_var(--brutal-shadow)] flex items-center justify-center ${theme.icon}`}>
                      <Trophy className="w-4 h-4" strokeWidth={2.2} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2 mb-0.5">
                        <span className="font-mono-tech text-[10px] font-bold uppercase text-[var(--ink-tertiary)] truncate">
                          {rec.org}
                        </span>
                        <span className="brutal-kbd shrink-0">{rec.year}</span>
                      </div>
                      <p className="font-display font-bold text-sm sm:text-[15px] text-[var(--ink-primary)] leading-snug">
                        {rec.title}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          DIRECT (#direct): INTERACTIVE PARTICLES + GOLD BANNER + MULTI-ACCENT FORM
          ============================================================ */}
      <section
        ref={directRef}
        id="direct"
        className="relative py-14 sm:py-18 md:py-24 border-t-2 border-[var(--hairline)] overflow-x-clip"
      >
        {/* Interactive Monochrome Cursor-Repulsion Particle Field in the Final Section */}
        <HeroParticlesCanvas sectionRef={directRef} variant="direct" />

        <div className="max-w-6xl mx-auto px-4 sm:px-5 md:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Left Column: Gold Direct Banner + Multi-Accent Quick Channel Rows */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <BlurReveal className="brutal-gold-panel p-6 flex flex-col justify-between gap-5">
              <div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#091324] text-[#34d399] font-mono-tech text-[10px] font-bold uppercase tracking-[0.14em] mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#34d399] anim-pulse" />
                  {t.directEyebrow}
                </span>
                <div className="flex items-center gap-3.5">
                  <img
                    src="./images/matias-real.jpg"
                    alt={PROFILE.fullName}
                    className="w-14 h-14 object-cover object-top border-2 border-[#091324] shadow-[3px_3px_0px_#091324] shrink-0"
                  />
                  <div>
                    <h2 className="font-brutal uppercase text-2xl sm:text-3xl leading-[0.98] text-[#091324]">
                      {t.directHeading}
                    </h2>
                    <p className="font-mono-tech text-xs font-bold text-[#091324]/80 mt-1">
                      {t.directSub}
                    </p>
                  </div>
                </div>
                <p className="text-sm font-medium leading-relaxed text-[#091324]/85 mt-3.5">
                  {t.directBio}
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="brutal-btn brutal-btn-dark px-3 sm:px-3.5 py-2 font-mono-tech text-[11px] sm:text-xs uppercase max-w-full break-all"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-[#34d399] shrink-0" /> : <Copy className="w-3.5 h-3.5 shrink-0" />}
                  {copied ? t.copiedEmail : PROFILE.email}
                </button>
                <a
                  href={getPrimaryCvUrl(lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brutal-btn px-3.5 py-2 font-mono-tech text-[11px] sm:text-xs uppercase bg-white text-[#09090b] border-[#09090b]"
                >
                  <Download className="w-3.5 h-3.5" />
                  CV PDF
                </a>
              </div>
            </BlurReveal>

            {/* Quick Channel Links: Sky Celeste (LinkedIn) · Morado Violet (GitHub) · Crimson (Phone) */}
            <div className="grid grid-cols-1 gap-3">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="brutal-card brutal-card-sky brutal-card-interactive px-4 py-3 flex items-center justify-between gap-3 group"
              >
                <span className="flex items-center gap-3 text-sm font-bold text-[var(--ink-primary)]">
                  <span className="w-7 h-7 border-2 border-[#091324] bg-[#38bdf8] text-[#061322] flex items-center justify-center shrink-0">
                    <Linkedin className="w-4 h-4" />
                  </span>
                  <span>LinkedIn · Matias Darío</span>
                </span>
                <ArrowRight className="w-4 h-4 text-[var(--ink-tertiary)] group-hover:text-[var(--accent-sky)] group-hover:translate-x-1 transition-all" />
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="brutal-card brutal-card-violet brutal-card-interactive px-4 py-3 flex items-center justify-between gap-3 group"
              >
                <span className="flex items-center gap-3 text-sm font-bold text-[var(--ink-primary)]">
                  <span className="w-7 h-7 border-2 border-[#091324] bg-[#8b5cf6] text-white flex items-center justify-center shrink-0">
                    <Github className="w-4 h-4" />
                  </span>
                  <span>github.com/dariohuerta84</span>
                </span>
                <ArrowRight className="w-4 h-4 text-[var(--ink-tertiary)] group-hover:text-[var(--accent-violet-bright)] group-hover:translate-x-1 transition-all" />
              </a>

              <div className="brutal-card brutal-card-crimson px-4 py-3 flex items-center justify-between gap-3 text-sm">
                <a
                  href="tel:+51954636733"
                  className="flex items-center gap-2.5 font-bold text-[var(--ink-primary)] hover:text-[var(--accent-crimson-bright)]"
                >
                  <span className="w-7 h-7 border-2 border-[#091324] bg-[#e5484d] text-white flex items-center justify-center shrink-0">
                    <Phone className="w-3.5 h-3.5" />
                  </span>
                  <span>{PROFILE.phone}</span>
                </a>
                <span className="inline-flex items-center gap-1 font-mono-tech text-[11px] text-[var(--ink-tertiary)]">
                  <MapPin className="w-3.5 h-3.5 text-[var(--accent-ochre)]" />
                  UPCH · Lima
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Neo-Brutalist Real Direct Message Form (FormSubmit AJAX) */}
          <BlurReveal
            delay={0.08}
            className="lg:col-span-7 brutal-card brutal-card-emerald p-6 sm:p-7 flex flex-col justify-between"
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Silent anti-spam honeypot */}
              <input
                type="text"
                name="_honey"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />
              <div className="flex items-center justify-between border-b-2 border-[var(--hairline-strong)] pb-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 border-2 border-[var(--accent-emerald)] bg-[var(--bg-elevated)] flex items-center justify-center text-[var(--accent-emerald-bright)]">
                    <Mail className="w-4 h-4" />
                  </span>
                  <h3 className="font-brutal text-base uppercase tracking-tight text-[var(--ink-primary)]">
                    {t.formTitle}
                  </h3>
                </div>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="brutal-kbd hover:border-[var(--accent-emerald)]"
                >
                  MAILTO
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="block font-mono-tech text-[10.5px] font-bold uppercase tracking-[0.12em] text-[var(--ink-tertiary)]">
                    {t.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder={t.namePlaceholder}
                    className="w-full px-3.5 py-2.5 text-base sm:text-sm bg-[var(--bg-canvas)] border-2 border-[var(--brutal-border)] shadow-[2px_2px_0px_var(--brutal-shadow)] text-[var(--ink-primary)] placeholder:text-[var(--ink-tertiary)] focus:outline-none focus:border-[var(--accent-emerald)]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="block font-mono-tech text-[10.5px] font-bold uppercase tracking-[0.12em] text-[var(--ink-tertiary)]">
                    {t.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder={t.emailPlaceholder}
                    className="w-full px-3.5 py-2.5 text-base sm:text-sm bg-[var(--bg-canvas)] border-2 border-[var(--brutal-border)] shadow-[2px_2px_0px_var(--brutal-shadow)] text-[var(--ink-primary)] placeholder:text-[var(--ink-tertiary)] focus:outline-none focus:border-[var(--accent-emerald)]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-msg" className="block font-mono-tech text-[10.5px] font-bold uppercase tracking-[0.12em] text-[var(--ink-tertiary)]">
                  {t.msgLabel}
                </label>
                <textarea
                  id="contact-msg"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.msgPlaceholder}
                  className="w-full px-3.5 py-2.5 text-base sm:text-sm bg-[var(--bg-canvas)] border-2 border-[var(--brutal-border)] shadow-[2px_2px_0px_var(--brutal-shadow)] text-[var(--ink-primary)] placeholder:text-[var(--ink-tertiary)] focus:outline-none focus:border-[var(--accent-emerald)] resize-y"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <button
                  type="submit"
                  disabled={formStatus === 'sending'}
                  className="brutal-btn brutal-btn-emerald w-full sm:w-auto px-6 py-3 sm:py-2.5 text-xs sm:text-sm uppercase tracking-[0.05em] disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {formStatus === 'sending' ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                  {formStatus === 'sending' ? t.sendingBtn : t.sendBtn}
                </button>

                {formStatus === 'success' && (
                  <div
                    role="status"
                    className="inline-flex items-center gap-2 px-3 py-2 border-2 border-[var(--accent-emerald)] bg-[var(--accent-emerald-soft)] font-mono-tech text-xs font-bold text-[var(--accent-emerald-bright)]"
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{t.sentSuccess}</span>
                  </div>
                )}

                {formStatus === 'error' && (
                  <div
                    role="alert"
                    className="inline-flex flex-wrap items-center gap-2 px-3 py-2 border-2 border-[var(--accent-crimson)] bg-[var(--accent-crimson-soft)] font-mono-tech text-xs font-bold text-[var(--accent-crimson-bright)]"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{t.sentError}</span>
                    <a
                      href={buildMailtoHref()}
                      className="underline text-[var(--ink-primary)] hover:text-[var(--accent-sky)]"
                    >
                      {t.fallbackMailto}
                    </a>
                  </div>
                )}
              </div>
            </form>
          </BlurReveal>
        </div>
      </section>

      {/* CLEAN NEO-BRUTALIST FOOTER */}
      <footer
        className="border-t-2 border-[var(--brutal-border)] py-8"
        style={{ backgroundColor: 'var(--bg-surface)' }}
      >
        <div className="max-w-6xl mx-auto px-5 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-brutal uppercase text-sm text-[var(--ink-primary)]">
              {PROFILE.brand}
              <span style={{ color: 'var(--accent-emerald-bright)' }}>.</span>
            </span>
            <span className="text-[var(--hairline-strong)]">|</span>
            <span className="font-mono-tech text-xs text-[var(--ink-tertiary)]">
              {PROFILE.fullName}
            </span>
          </div>

          <nav className="flex flex-wrap items-center justify-center sm:justify-end gap-x-4 gap-y-2 font-mono-tech text-xs font-bold uppercase text-[var(--ink-secondary)]">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="inline-flex items-center gap-1.5 hover:text-[var(--ink-primary)] transition-colors"
              >
                <span
                  className="w-1.5 h-1.5 shrink-0"
                  style={{ backgroundColor: item.dotColor }}
                  aria-hidden="true"
                />
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </footer>
    </>
  );
}
