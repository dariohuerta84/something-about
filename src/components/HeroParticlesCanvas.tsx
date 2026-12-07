import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  ox: number;
  oy: number;
  vx: number;
  vy: number;
  size: number;
  baseAlpha: number;
  color: string;
  phase: number;
  speed: number;
  isEmblem: boolean;
}

/**
 * Monochrome Interactive Particle Field with Cursor Shockwave Repulsion & Spring Re-assembly.
 * - Dark Mode (Obsidian Black): Crisp silver, off-white & cool gray stardust + white shockwave flare.
 * - Light Mode (Crisp White): Exact inverse — deep obsidian charcoal & graphite grays + ink shockwave ring.
 * - Mobile-optimized: lean particle budget on narrow touchscreens, capped DPR, tap pulse burst,
 *   and smart resize guard so mobile browser address-bar shifts never reset the particle field.
 */
export function HeroParticlesCanvas({
  sectionRef,
  variant = 'hero',
}: {
  sectionRef: React.RefObject<HTMLElement | null>;
  variant?: 'hero' | 'direct';
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = section.clientWidth;
    let height = section.clientHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, width < 768 ? 1.5 : 2);
    let particles: Particle[] = [];
    let animId = 0;
    let isVisible = true;

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
      radius: width < 768 ? 110 : 148,
      pulse: 0,
    };

    // Pure monochrome palettes — inverse between Dark Obsidian & Light Paper themes
    const getPalette = (isDark: boolean) =>
      isDark
        ? [
            '#ffffff', // Pure White spark
            '#f4f4f5', // Near-white Zinc-100
            '#e4e4e7', // Silver Zinc-200
            '#d4d4d8', // Cool Light Gray Zinc-300
            '#a1a1aa', // Mid Silver Zinc-400
            '#71717a', // Deep Ash Zinc-500
          ]
        : [
            '#09090b', // Obsidian Black
            '#18181b', // Deep Charcoal
            '#27272a', // Graphite Zinc-800
            '#3f3f46', // Slate Gray Zinc-700
            '#52525b', // Mid Charcoal Zinc-600
            '#71717a', // Soft Graphite Zinc-500
          ];

    const buildParticles = () => {
      const isDark = document.documentElement.classList.contains('dark');
      const palette = getPalette(isDark);
      const list: Particle[] = [];

      const isMobile = width < 768;
      const isDirect = variant === 'direct';

      const cx = isDirect
        ? width * 0.5
        : isMobile
          ? width * 0.5
          : width * 0.72;
      const cy = isDirect
        ? height * 0.5
        : isMobile
          ? height * 0.68
          : height * 0.52;
      const rx = isDirect
        ? Math.min(width * 0.44, 520)
        : isMobile
          ? Math.min(width * 0.44, 170)
          : Math.min(width * 0.25, 290);
      const ry = isDirect
        ? Math.min(height * 0.42, 260)
        : isMobile
          ? Math.min(height * 0.2, 155)
          : Math.min(height * 0.36, 265);

      // Lean budget on phones (60fps + low battery draw), lush density on desktop
      const emblemCount = isDirect
        ? isMobile ? 165 : 740
        : isMobile ? 210 : 880;
      const dustCount = isDirect
        ? isMobile ? 75 : 360
        : isMobile ? 85 : 360;

      // 1. Sculpted Orbital Halo + Sweeping Ribbon Cloud
      for (let i = 0; i < emblemCount; i++) {
        const mode = i % 10;
        let px: number;
        let py: number;

        if (isDirect) {
          if (mode < 4) {
            const t = Math.random();
            const baseX = width * (0.04 + t * 0.92);
            const baseY = height * 0.5 + Math.sin(t * Math.PI * 2.4) * (height * 0.24);
            px = baseX + (Math.random() - 0.5) * 90;
            py = baseY + (Math.random() - 0.5) * 90;
          } else if (mode < 7) {
            const angle = Math.random() * Math.PI * 2;
            const rNorm = 0.62 + Math.random() * 0.44;
            px = width * 0.24 + Math.cos(angle) * (rx * 0.55) * rNorm;
            py = cy + Math.sin(angle) * (ry * 0.85) * rNorm;
          } else {
            const angle = Math.random() * Math.PI * 2;
            const rNorm = 0.62 + Math.random() * 0.44;
            px = width * 0.78 + Math.cos(angle) * (rx * 0.55) * rNorm;
            py = cy + Math.sin(angle) * (ry * 0.85) * rNorm;
          }
        } else if (mode < 5) {
          const angle = Math.random() * Math.PI * 2;
          const rNorm = 0.72 + Math.random() * 0.38;
          px = cx + Math.cos(angle) * rx * rNorm + (Math.random() - 0.5) * 18;
          py = cy + Math.sin(angle) * ry * rNorm + (Math.random() - 0.5) * 18;
        } else if (mode < 8) {
          const t = Math.random();
          const baseX = width * (0.14 + t * 0.78);
          const baseY = height * (0.82 - t * 0.64) + Math.sin(t * Math.PI * 2.2) * 44;
          px = baseX + (Math.random() - 0.5) * 95;
          py = baseY + (Math.random() - 0.5) * 85;
        } else {
          const angle = Math.random() * Math.PI * 2;
          const rNorm = 0.35 + Math.random() * 0.42;
          px = cx + Math.cos(angle) * rx * rNorm;
          py = cy + Math.sin(angle) * ry * rNorm;
        }

        const rCol = Math.random();
        const color =
          rCol < 0.22
            ? palette[0]
            : rCol < 0.44
              ? palette[1]
              : rCol < 0.64
                ? palette[2]
                : rCol < 0.80
                  ? palette[3]
                  : rCol < 0.92
                    ? palette[4]
                    : palette[5];

        list.push({
          x: px,
          y: py,
          ox: px,
          oy: py,
          vx: 0,
          vy: 0,
          size: 1.15 + Math.random() * 1.8,
          baseAlpha: (isDark ? 0.34 : 0.26) + Math.random() * 0.5,
          color,
          phase: Math.random() * Math.PI * 2,
          speed: 0.45 + Math.random() * 0.95,
          isEmblem: true,
        });
      }

      // 2. Ambient Monochrome Stardust
      for (let i = 0; i < dustCount; i++) {
        const px = Math.random() * width;
        const py = Math.random() * height;
        const color = palette[Math.floor(Math.random() * palette.length)];
        list.push({
          x: px,
          y: py,
          ox: px,
          oy: py,
          vx: 0,
          vy: 0,
          size: 0.85 + Math.random() * 1.3,
          baseAlpha: (isDark ? 0.16 : 0.14) + Math.random() * 0.32,
          color,
          phase: Math.random() * Math.PI * 2,
          speed: 0.3 + Math.random() * 0.7,
          isEmblem: false,
        });
      }

      particles = list;
    };

    const resize = (force = false) => {
      const nextW = section.clientWidth;
      const nextH = section.clientHeight;
      // Avoid rebuilding particles on small mobile browser address-bar height shifts
      if (!force && Math.abs(nextW - width) < 2 && Math.abs(nextH - height) < 120) {
        return;
      }
      width = nextW;
      height = nextH;
      const isMobile = width < 768;
      dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
      pointer.radius = isMobile ? 110 : 148;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildParticles();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = section.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        pointer.x = x;
        pointer.y = y;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onPointerDown = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        pointer.x = x;
        pointer.y = y;
        pointer.active = true;
        pointer.pulse = 1;
        if (e.pointerType === 'touch') {
          window.setTimeout(() => {
            pointer.active = false;
          }, 320);
        }
      }
    };

    const onResize = () => resize(false);

    const themeObserver = new MutationObserver(() => {
      buildParticles();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    io.observe(section);

    resize(true);
    window.addEventListener('resize', onResize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    section.addEventListener('pointerleave', onPointerLeave);
    section.addEventListener('pointerdown', onPointerDown, { passive: true });

    let t = 0;

    const renderFrame = () => {
      if (!isVisible) {
        animId = window.requestAnimationFrame(renderFrame);
        return;
      }

      t += 0.016;
      const isDark = document.documentElement.classList.contains('dark');
      ctx.clearRect(0, 0, width, height);

      const effRadius = pointer.radius + pointer.pulse * 72;
      const effRadiusSq = effRadius * effRadius;
      const blastMult = 6.2 + pointer.pulse * 9.5;
      pointer.pulse *= 0.88;
      if (pointer.pulse < 0.01) pointer.pulse = 0;

      // Subtle monochrome luminous repulsion halo following the cursor
      if (pointer.active && !reducedMotion) {
        const halo = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          effRadius * 0.14,
          pointer.x,
          pointer.y,
          effRadius * 1.15
        );
        if (isDark) {
          halo.addColorStop(0, 'rgba(6, 6, 8, 0.02)');
          halo.addColorStop(0.68, 'rgba(244, 244, 245, 0.03)');
          halo.addColorStop(0.86, 'rgba(255, 255, 255, 0.095)');
          halo.addColorStop(1, 'rgba(255, 255, 255, 0)');
        } else {
          halo.addColorStop(0, 'rgba(248, 248, 250, 0.02)');
          halo.addColorStop(0.68, 'rgba(24, 24, 27, 0.025)');
          halo.addColorStop(0.86, 'rgba(9, 9, 11, 0.075)');
          halo.addColorStop(1, 'rgba(9, 9, 11, 0)');
        }
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, effRadius * 1.15, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        const floatAmp = p.isEmblem ? 5.2 : 11.5;
        const targetX = p.ox + Math.cos(t * p.speed + p.phase) * floatAmp;
        const targetY = p.oy + Math.sin(t * (p.speed * 0.85) + p.phase) * floatAmp;

        let flare = 0;

        if (!reducedMotion && pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < effRadiusSq && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const norm = 1 - dist / effRadius;
            const force = norm * norm * blastMult;
            const inv = 1 / dist;

            p.vx += (dx * inv) * force - (dy * inv) * force * 0.18;
            p.vy += (dy * inv) * force + (dx * inv) * force * 0.18;
            flare = Math.min(1, norm * 1.55);
          }
        }

        if (!reducedMotion) {
          p.vx += (targetX - p.x) * 0.048;
          p.vy += (targetY - p.y) * 0.048;
          p.vx *= 0.84;
          p.vy *= 0.84;
          p.x += p.vx;
          p.y += p.vy;
        } else {
          p.x = p.ox;
          p.y = p.oy;
        }

        const speedMag = Math.hypot(p.vx, p.vy);
        const rimBoost = Math.min(1, flare + speedMag * 0.08);
        const alpha = Math.min(1, p.baseAlpha + rimBoost * 0.56);
        const sz = p.size + rimBoost * 1.4;

        ctx.globalAlpha = alpha;
        ctx.fillStyle = rimBoost > 0.42 ? (isDark ? '#ffffff' : '#000000') : p.color;

        ctx.fillRect(p.x - sz * 0.5, p.y - sz * 0.5, sz, sz);
      }

      ctx.globalAlpha = 1;

      if (!reducedMotion) {
        animId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
      section.removeEventListener('pointerleave', onPointerLeave);
      section.removeEventListener('pointerdown', onPointerDown);
      themeObserver.disconnect();
      io.disconnect();
    };
  }, [sectionRef, variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1]"
    />
  );
}
