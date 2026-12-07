import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
} from 'framer-motion';

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Bidirectional scroll reveal: animates cleanly on BOTH scroll-down AND scroll-up!
 */
export function BlurReveal({
  children,
  className = '',
  delay = 0,
  y = 20,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 'some' }}
      transition={{ duration: 0.48, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Bidirectional word-by-word blur-to-sharp headline reveal (scroll down & up).
 */
export function WordBlurHeading({
  text,
  as = 'h2',
  className = '',
  delay = 0,
}: {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  delay?: number;
}) {
  const words = text.split(' ');
  const Tag = motion[as];

  return (
    <Tag
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.2 }}
      className={className}
      aria-label={text}
    >
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          aria-hidden="true"
          variants={{
            hidden: { opacity: 0, y: 12, filter: 'blur(7px)' },
            visible: {
              opacity: 1,
              y: 0,
              filter: 'blur(0px)',
              transition: {
                duration: 0.52,
                delay: delay + idx * 0.045,
                ease: EDITORIAL_EASE,
              },
            },
          }}
          className="inline-block mr-[0.26em] last:mr-0"
        >
          {word}
        </motion.span>
      ))}
    </Tag>
  );
}

/**
 * Symmetrical expanding horizontal connector divider that grows from center outwards
 * on scroll-down AND contracts cleanly on scroll-up, visually linking sections.
 */
export function SymmetricalSectionDivider({ label }: { label?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.95', 'end 0.35'],
  });
  const scaleX = useTransform(scrollYProgress, [0, 1], [0.15, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.25, 1, 1]);

  return (
    <div ref={ref} className="max-w-6xl mx-auto px-4 sm:px-5 md:px-8 py-2.5 sm:py-3 flex items-center gap-3 sm:gap-4">
      <motion.div
        style={{ scaleX, opacity, transformOrigin: '100% 50%' }}
        className="flex-1 h-[1.5px] bg-gradient-to-r from-transparent via-[var(--ink-tertiary)] to-[var(--ink-primary)] opacity-70"
      />
      <motion.div
        style={{ opacity }}
        className="flex items-center gap-2 shrink-0"
      >
        <span className="w-1.5 h-1.5 rotate-45 bg-[var(--ink-primary)]" />
        {label && (
          <span className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--ink-secondary)]">
            {label}
          </span>
        )}
        <span className="w-1.5 h-1.5 rotate-45 bg-[var(--ink-tertiary)]" />
      </motion.div>
      <motion.div
        style={{ scaleX, opacity, transformOrigin: '0% 50%' }}
        className="flex-1 h-[1.5px] bg-gradient-to-l from-transparent via-[var(--ink-tertiary)] to-[var(--ink-primary)] opacity-70"
      />
    </div>
  );
}

/**
 * Bidirectional skew-settle card entrance (scroll down & up).
 */
export function SkewSettleCard({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.96, skewY: 1.8 }}
      whileInView={{ opacity: 1, y: 0, scale: 1, skewY: 0 }}
      viewport={{ once: false, amount: 0.14 }}
      transition={{ duration: 0.58, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function runViewTransition(update: () => void) {
  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => { finished: Promise<void> };
  };
  if (
    typeof document !== 'undefined' &&
    typeof doc.startViewTransition === 'function' &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    doc.startViewTransition(() => update());
  } else {
    update();
  }
}
