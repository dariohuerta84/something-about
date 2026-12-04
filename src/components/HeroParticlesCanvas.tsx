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
 * Interactive Hero Particle Field with Cursor Shockwave Repulsion & Spring Re-assembly.
 * Inspired by aeth3ron.io cursor particle physics:
 * - Sculpted luminous orbital/lattice cloud + ambient stardust across the Hero stage.
 * - Moving the cursor carves a crisp glowing repulsion halo, blasting particles outward
 *   with bright incandescent flare along the shockwave rim before springing smoothly back.
 * - Clicking triggers a clean radial pulse burst.
 * - Pauses automatically via IntersectionObserver when Hero leaves viewport.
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
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles: Particle[] = [];
    let animId = 0;
    let isVisible = true;

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
      radius: 148,
      pulse: 0,
    };

    const getPalette = (isDark: boolean) =>
      isDark
        ? [
            '#e2be63', // Antique Brass Gold (dominant warm shimmer like reference)
            '#f3d584', // Bright Gold
            '#38bdf8', // Sky Celeste
            '#a78bfa', // Royal Violet (Morado)
            '#22c58b', // Harmonized Emerald
            '#ef5358', // Harmonized Crimson spark
            '#f8fafc', // Ice White
          ]
        : [
            '#0284c7', // Sky Celeste
            '#7c3aed', // Royal Violet (Morado)
            '#b8891e', // Deep Brass Gold
            '#109e6d', // Editorial Emerald
            '#d63b42', // Crimson spark
            '#1d4ed8', // Royal Cobalt
          ];

    const buildParticles = () => {
      const isDark = document.documentElement.classList.contains('dark');
      const palette = getPalette(isDark);
      const list: Particle[] = [];

      const isMobile = width < 768;
      const isDirect = variant === 'direct';

      // Focal sculpture coordinates tailored to Hero vs Final Direct section
      const cx = isDirect
        ? width * 0.5
        : isMobile
          ? width * 0.52
          : width * 0.72;
      const cy = isDirect
        ? height * 0.5
        : isMobile
          ? height * 0.68
          : height * 0.52;
      const rx = isDirect
        ? Math.min(width * 0.44, 520)
        : isMobile
          ? Math.min(width * 0.42, 175)
          : Math.min(width * 0.25, 290);
      const ry = isDirect
        ? Math.min(height * 0.42, 260)
        : isMobile
          ? Math.min(height * 0.22, 170)
          : Math.min(height * 0.36, 265);

      const emblemCount = isDirect
        ? isMobile ? 340 : 760
        : isMobile ? 420 : 920;
      const dustCount = isDirect
        ? isMobile ? 160 : 380
        : isMobile ? 160 : 380;

      // 1. Sculpted Orbital Halo + Sweeping Ribbon Cloud
      for (let i = 0; i < emblemCount; i++) {
        const mode = i % 10;
        let px: number;
        let py: number;

        if (isDirect) {
          if (mode < 4) {
            // Wide horizontal luminous wave flowing across the final Direct section
            const t = Math.random();
            const baseX = width * (0.04 + t * 0.92);
            const baseY = height * 0.5 + Math.sin(t * Math.PI * 2.4) * (height * 0.24);
            px = baseX + (Math.random() - 0.5) * 90;
            py = baseY + (Math.random() - 0.5) * 90;
          } else if (mode < 7) {
            // Left orbital halo framing the Gold Direct panel & social rows
            const angle = Math.random() * Math.PI * 2;
            const rNorm = 0.62 + Math.random() * 0.44;
            px = width * 0.24 + Math.cos(angle) * (rx * 0.55) * rNorm;
            py = cy + Math.sin(angle) * (ry * 0.85) * rNorm;
          } else {
            // Right orbital halo framing the Direct Message form
            const angle = Math.random() * Math.PI * 2;
            const rNorm = 0.62 + Math.random() * 0.44;
            px = width * 0.78 + Math.cos(angle) * (rx * 0.55) * rNorm;
            py = cy + Math.sin(angle) * (ry * 0.85) * rNorm;
          }
        } else if (mode < 5) {
          // Outer dense glowing ring band (echoes hollow luminous ring in reference)
          const angle = Math.random() * Math.PI * 2;
          const rNorm = 0.72 + Math.random() * 0.38;
          px = cx + Math.cos(angle) * rx * rNorm + (Math.random() - 0.5) * 18;
          py = cy + Math.sin(angle) * ry * rNorm + (Math.random() - 0.5) * 18;
        } else if (mode < 8) {
          // Sweeping diagonal telemetry arc behind left-to-right hero axis
          const t = Math.random();
          const baseX = width * (0.14 + t * 0.78);
          const baseY = height * (0.82 - t * 0.64) + Math.sin(t * Math.PI * 2.2) * 44;
          px = baseX + (Math.random() - 0.5) * 95;
          py = baseY + (Math.random() - 0.5) * 85;
        } else {
          // Inner crystalline diamond halo
          const angle = Math.random() * Math.PI * 2;
          const rNorm = 0.35 + Math.random() * 0.42;
          px = cx + Math.cos(angle) * rx * rNorm;
          py = cy + Math.sin(angle) * ry * rNorm;
        }

        // Balanced gold, celeste, violet, emerald & crimson accents
        const rCol = Math.random();
        const color =
          rCol < 0.34
            ? palette[0]
            : rCol < 0.48
              ? palette[1]
              : rCol < 0.64
                ? palette[2]
                : rCol < 0.78
                  ? palette[3]
                  : rCol < 0.90
                    ? palette[4]
                    : palette[5 % palette.length];

        list.push({
          x: px,
          y: py,
          ox: px,
          oy: py,
          vx: 0,
          vy: 0,
          size: 1.15 + Math.random() * 1.9,
          baseAlpha: (isDark ? 0.36 : 0.28) + Math.random() * 0.52,
          color,
          phase: Math.random() * Math.PI * 2,
          speed: 0.45 + Math.random() * 0.95,
          isEmblem: true,
        });
      }

      // 2. Ambient Stardust across full Hero canvas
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
          size: 0.85 + Math.random() * 1.35,
          baseAlpha: (isDark ? 0.16 : 0.14) + Math.random() * 0.34,
          color,
          phase: Math.random() * Math.PI * 2,
          speed: 0.3 + Math.random() * 0.7,
          isEmblem: false,
        });
      }

      particles = list;
    };

    const resize = () => {
      width = section.clientWidth;
      height = section.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildParticles();
    };

    const onPointerMove = (e: PointerEvent) => {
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
      }
    };

    // Rebuild colors cleanly when dark/light class toggles on <html>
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

    resize();
    window.addEventListener('resize', resize);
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
      if (pointer.pulse > 0.01) {
        pointer.pulse *= 0.88;
      } else {
        pointer.pulse = 0;
      }

      // Draw subtle cursor shockwave ring when active
      if (pointer.active && !reducedMotion) {
        const grad = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          effRadius * 0.22,
          pointer.x,
          pointer.y,
          effRadius * 1.1
        );
        if (isDark) {
          grad.addColorStop(0, 'rgba(226, 190, 99, 0.04)');
          grad.addColorStop(0.7, 'rgba(86, 180, 255, 0.07)');
          grad.addColorStop(1, 'rgba(86, 180, 255, 0)');
        } else {
          grad.addColorStop(0, 'rgba(29, 78, 216, 0.03)');
          grad.addColorStop(0.7, 'rgba(226, 190, 99, 0.06)');
          grad.addColorStop(1, 'rgba(29, 78, 216, 0)');
        }
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, effRadius * 1.1, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Organic idle orbital float around origin
        const driftAmp = p.isEmblem ? 4.2 : 9.0;
        const targetX = p.ox + Math.cos(t * p.speed + p.phase) * driftAmp;
        const targetY = p.oy + Math.sin(t * p.speed * 0.85 + p.phase) * driftAmp;

        let flare = 0;

        if (pointer.active && !reducedMotion) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < effRadiusSq && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const norm = 1 - dist / effRadius;
            const force = norm * norm * blastMult;
            const invDist = 1 / dist;
            // Radial push + subtle tangential swirl (gives fluid organic scatter!)
            p.vx += (dx * invDist) * force - (dy * invDist) * force * 0.16;
            p.vy += (dy * invDist) * force + (dx * invDist) * force * 0.16;
            flare = Math.min(1, norm * 1.65);
          }
        }

        if (!reducedMotion) {
          // Spring return to home + fluid velocity damping
          const springK = p.isEmblem ? 0.026 : 0.014;
          p.vx += (targetX - p.x) * springK;
          p.vy += (targetY - p.y) * springK;
          p.vx *= 0.87;
          p.vy *= 0.87;
          p.x += p.vx;
          p.y += p.vy;
        }

        const speedMag = Math.hypot(p.vx, p.vy);
        const rimBoost = Math.min(1, flare + speedMag * 0.08);
        const alpha = Math.min(1, p.baseAlpha + rimBoost * 0.58);
        const sz = p.size + rimBoost * 1.45;

        ctx.globalAlpha = alpha;
        ctx.fillStyle = rimBoost > 0.45 && isDark ? '#fff7d6' : p.color;

        // Crisp square/diamond micro-particles matching Neo-Brutalist + aeth3ron aesthetic!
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
      window.removeEventListener('resize', resize);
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
