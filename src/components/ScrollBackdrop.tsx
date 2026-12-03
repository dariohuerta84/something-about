import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

/**
 * Full-page continuous symmetrical architectural background.
 * - Ultra-soft translucent animated diagonal mesh (drifts continuously + reacts to scroll).
 * - Rich symmetrical left & right vertical rails with dual counter-moving glowing beacons.
 * - Abundant mirrored geometric shards, triangles, dashed energy vectors, and spinning diamonds
 *   responding fluidly on BOTH scroll-down AND scroll-up.
 */
export function ScrollBackdrop() {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 24,
    mass: 0.35,
  });

  // Bidirectional scroll-linked transforms
  const meshParallaxY = useTransform(smooth, [0, 1], ['0%', '-12%']);
  const leftRibbonY = useTransform(smooth, [0, 1], ['0%', '-30%']);
  const rightRibbonY = useTransform(smooth, [0, 1], ['-22%', '10%']);
  const leftRailX = useTransform(smooth, [0, 0.35, 0.7, 1], [0, 26, -12, 18]);
  const rightRailX = useTransform(smooth, [0, 0.35, 0.7, 1], [0, -26, 12, -18]);
  const centerPulseScale = useTransform(smooth, [0, 0.35, 0.7, 1], [0.95, 1.09, 0.96, 1.08]);
  const diagRotate = useTransform(smooth, [0, 1], [-28, 28]);
  const counterRotate = useTransform(smooth, [0, 1], [28, -28]);
  const shardDriftUp = useTransform(smooth, [0, 1], [110, -240]);
  const shardDriftDown = useTransform(smooth, [0, 1], [-150, 210]);
  const midDriftA = useTransform(smooth, [0, 1], [60, -170]);
  const midDriftB = useTransform(smooth, [0, 1], [-90, 140]);
  const guideProgress = useTransform(smooth, [0, 1], ['0%', '100%']);
  const reverseGuide = useTransform(smooth, [0, 1], ['100%', '0%']);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
    >
      {/* 1. Soft translucent animated diagonal lines flowing smoothly in background */}
      <motion.div style={{ y: meshParallaxY }} className="absolute inset-0">
        <div className="fullpage-diagonal-mesh" />
      </motion.div>

      {/* 2. Vibrant botanical emerald / jade / sunlit-gold radial blooms */}
      <motion.div
        style={{ y: leftRibbonY, scale: centerPulseScale }}
        className="absolute -left-[12%] top-[4%] w-[50vw] h-[50vw] max-w-[720px] max-h-[720px] rounded-full blur-[110px]"
      >
        <div className="w-full h-full rounded-full" style={{ background: 'var(--bloom-emerald)' }} />
      </motion.div>

      <motion.div
        style={{ y: rightRibbonY, scale: centerPulseScale }}
        className="absolute -right-[12%] top-[28%] w-[46vw] h-[46vw] max-w-[660px] max-h-[660px] rounded-full blur-[115px]"
      >
        <div className="w-full h-full rounded-full" style={{ background: 'var(--bloom-jade)' }} />
      </motion.div>

      <motion.div
        style={{ y: shardDriftUp }}
        className="absolute left-[28%] bottom-[-10%] w-[44vw] h-[34vw] max-w-[620px] max-h-[460px] rounded-full blur-[120px]"
      >
        <div className="w-full h-full rounded-full" style={{ background: 'var(--bloom-ochre)' }} />
      </motion.div>

      {/* 3. DUAL Symmetrical Vertical Architectural Scroll Rails (Left Side) */}
      <div className="hidden lg:block absolute inset-y-0 left-6 xl:left-11 w-px bg-[var(--rail-line)]">
        <motion.div
          style={{ height: guideProgress }}
          className="w-full bg-gradient-to-b from-[var(--accent-bright)] via-[var(--accent-primary)] to-[var(--accent-ochre)]"
        />
        <motion.span
          style={{ top: guideProgress }}
          className="absolute -left-[4.5px] w-[10px] h-[10px] rotate-45 bg-[var(--accent-bright)] shadow-[0_0_14px_var(--accent-bright)]"
        />
      </div>
      {/* Inner Left Dashed Secondary Telemetry Rail with Counter-Moving Gold Beacon */}
      <div
        className="hidden xl:block absolute inset-y-0 left-[62px] w-px opacity-55"
        style={{
          backgroundImage:
            'repeating-linear-gradient(to bottom, var(--line-vivid) 0px, var(--line-vivid) 6px, transparent 6px, transparent 14px)',
        }}
      >
        <motion.span
          style={{ top: reverseGuide }}
          className="absolute -left-[3px] w-[7px] h-[7px] rotate-45 border border-[var(--accent-ochre)] bg-[var(--bg-canvas)] shadow-[0_0_10px_var(--accent-ochre)]"
        />
      </div>

      {/* 4. DUAL Symmetrical Vertical Architectural Scroll Rails (Right Side) */}
      <div className="hidden lg:block absolute inset-y-0 right-6 xl:right-11 w-px bg-[var(--rail-line)]">
        <motion.div
          style={{ height: guideProgress }}
          className="w-full bg-gradient-to-b from-[var(--accent-ochre)] via-[var(--accent-bright)] to-[var(--accent-primary)]"
        />
        <motion.span
          style={{ top: guideProgress }}
          className="absolute -left-[4.5px] w-[10px] h-[10px] rotate-45 bg-[var(--accent-ochre)] shadow-[0_0_14px_var(--accent-ochre)]"
        />
      </div>
      {/* Inner Right Dashed Secondary Telemetry Rail with Counter-Moving Emerald Beacon */}
      <div
        className="hidden xl:block absolute inset-y-0 right-[62px] w-px opacity-55"
        style={{
          backgroundImage:
            'repeating-linear-gradient(to bottom, var(--line-gold) 0px, var(--line-gold) 6px, transparent 6px, transparent 14px)',
        }}
      >
        <motion.span
          style={{ top: reverseGuide }}
          className="absolute -left-[3px] w-[7px] h-[7px] rotate-45 border border-[var(--accent-bright)] bg-[var(--bg-canvas)] shadow-[0_0_10px_var(--accent-bright)]"
        />
      </div>

      {/* 5. RICH MIRRORED LEFT GEOMETRIC CONSTELLATION (Scroll Down & Up Animated) */}
      <motion.svg
        style={{ x: leftRailX, y: shardDriftUp }}
        viewBox="0 0 380 960"
        className="hidden md:block absolute left-0 top-[2%] w-[270px] xl:w-[350px] h-[94vh] opacity-80"
        fill="none"
      >
        {/* Upper diagonal vector rays + flowing dashed beam */}
        <motion.g style={{ rotate: diagRotate, originX: '110px', originY: '240px' }}>
          <line x1="12" y1="40" x2="230" y2="320" stroke="var(--line-vivid)" strokeWidth="1.4" />
          <line x1="38" y1="80" x2="256" y2="360" stroke="var(--line-gold)" strokeWidth="1.2" strokeDasharray="7 8" className="anim-dash" />
          <polygon points="34,260 128,324 58,432" stroke="var(--line-vivid)" strokeWidth="1.4" fill="var(--shard-fill)" />
        </motion.g>

        {/* Mid rotating geometric diamond + crosshairs */}
        <g transform="translate(88, 520)">
          <rect x="-14" y="-14" width="28" height="28" stroke="var(--line-gold)" strokeWidth="1.4" className="anim-diamond-spin" />
          <rect x="-7" y="-7" width="14" height="14" transform="rotate(45)" fill="var(--shard-fill)" stroke="var(--line-vivid)" strokeWidth="1.2" />
          <line x1="-28" y1="0" x2="-18" y2="0" stroke="var(--line-vivid)" strokeWidth="1" />
          <line x1="18" y1="0" x2="28" y2="0" stroke="var(--line-vivid)" strokeWidth="1" />
        </g>

        {/* Lower mirrored shard + flowing vector line */}
        <motion.g style={{ y: midDriftA }}>
          <line x1="18" y1="590" x2="210" y2="850" stroke="var(--line-vivid)" strokeWidth="1.3" strokeDasharray="5 7" className="anim-dash" />
          <polygon points="105,670 175,725 122,790" stroke="var(--line-gold)" strokeWidth="1.2" fill="var(--shard-fill)" className="anim-rail-glow" />
          <circle cx="52" cy="760" r="4" fill="var(--accent-bright)" className="anim-pulse" />
          <circle cx="152" cy="835" r="3" fill="var(--accent-ochre)" className="anim-pulse" />
        </motion.g>
      </motion.svg>

      {/* 6. RICH MIRRORED RIGHT GEOMETRIC CONSTELLATION (Exact Mirror on Scroll Down & Up) */}
      <motion.svg
        style={{ x: rightRailX, y: shardDriftDown }}
        viewBox="0 0 380 960"
        className="hidden md:block absolute right-0 top-[4%] w-[270px] xl:w-[350px] h-[94vh] opacity-80"
        fill="none"
      >
        {/* Upper diagonal vector rays + flowing dashed beam */}
        <motion.g style={{ rotate: counterRotate, originX: '270px', originY: '240px' }}>
          <line x1="368" y1="40" x2="150" y2="320" stroke="var(--line-vivid)" strokeWidth="1.4" />
          <line x1="342" y1="80" x2="124" y2="360" stroke="var(--line-gold)" strokeWidth="1.2" strokeDasharray="7 8" className="anim-dash" />
          <polygon points="346,260 252,324 322,432" stroke="var(--line-vivid)" strokeWidth="1.4" fill="var(--shard-fill)" />
        </motion.g>

        {/* Mid rotating geometric diamond + crosshairs */}
        <g transform="translate(292, 520)">
          <rect x="-14" y="-14" width="28" height="28" stroke="var(--line-vivid)" strokeWidth="1.4" className="anim-diamond-spin" />
          <rect x="-7" y="-7" width="14" height="14" transform="rotate(45)" fill="var(--shard-fill)" stroke="var(--line-gold)" strokeWidth="1.2" />
          <line x1="-28" y1="0" x2="-18" y2="0" stroke="var(--line-gold)" strokeWidth="1" />
          <line x1="18" y1="0" x2="28" y2="0" stroke="var(--line-gold)" strokeWidth="1" />
        </g>

        {/* Lower mirrored shard + flowing vector line */}
        <motion.g style={{ y: midDriftB }}>
          <line x1="362" y1="590" x2="170" y2="850" stroke="var(--line-gold)" strokeWidth="1.3" strokeDasharray="5 7" className="anim-dash" />
          <polygon points="275,670 205,725 258,790" stroke="var(--line-vivid)" strokeWidth="1.2" fill="var(--shard-fill)" className="anim-rail-glow" />
          <circle cx="328" cy="760" r="4" fill="var(--accent-ochre)" className="anim-pulse" />
          <circle cx="228" cy="835" r="3" fill="var(--accent-bright)" className="anim-pulse" />
        </motion.g>
      </motion.svg>

      {/* 7. Subtle Symmetrical Floating Center-Edge Accent Diamonds (Scroll Responsive) */}
      <motion.div
        style={{ y: midDriftA }}
        className="hidden lg:flex fixed left-[14%] top-[44%] flex-col items-center gap-6 opacity-45"
      >
        <span className="w-2 h-2 rotate-45 border border-[var(--accent-bright)] anim-rail-glow" />
        <span className="w-px h-14 bg-gradient-to-b from-[var(--accent-bright)] to-transparent" />
      </motion.div>
      <motion.div
        style={{ y: midDriftB }}
        className="hidden lg:flex fixed right-[14%] top-[44%] flex-col items-center gap-6 opacity-45"
      >
        <span className="w-px h-14 bg-gradient-to-t from-[var(--accent-ochre)] to-transparent" />
        <span className="w-2 h-2 rotate-45 border border-[var(--accent-ochre)] anim-rail-glow" />
      </motion.div>
    </div>
  );
}
