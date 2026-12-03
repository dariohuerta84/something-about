import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Layers,
  X,
} from 'lucide-react';
import {
  MORE_REPOS,
  PROJECTS,
  type ProjectItem,
} from '../data/portfolioData';
import {
  BlurReveal,
  EDITORIAL_EASE,
  WordBlurHeading,
  runViewTransition,
} from './MotionPrimitives';

type ProjectFilter = 'all' | 'ia-cuantica' | 'salud-social' | 'sistemas';

/**
 * Rich, continuously animated, project-specific technical scenes tailored to
 * what each system actually computes/visualizes.
 */
function AnimatedProjectVisual({ project }: { project: ProjectItem }) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--hairline)] bg-[#07110d]">
      <svg
        viewBox="0 0 640 400"
        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        aria-hidden="true"
      >
        <defs>
          <pattern id={`pgrid-${project.id}`} width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#34d399" strokeOpacity="0.09" strokeWidth="1" />
          </pattern>
          <linearGradient id={`beam-${project.id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#34d399" stopOpacity="0" />
            <stop offset="50%" stopColor="#34d399" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="640" height="400" fill={`url(#pgrid-${project.id})`} />

        {/* 01 · MyLeenTo3: 3D Metrology Camera Scan + Rotating Quantum QUBO-MWIS Lattice */}
        {project.id === 'myleento3' && (
          <g>
            {/* Camera RGB frustum left */}
            <rect x="44" y="168" width="54" height="46" rx="5" fill="#0d2219" stroke="#34d399" strokeWidth="1.8" />
            <circle cx="71" cy="191" r="13" fill="none" stroke="#e5c158" strokeWidth="1.8" />
            <polygon points="98,176 235,108 235,280 98,206" fill="#10b981" fillOpacity="0.07" stroke="#34d399" strokeOpacity="0.35" strokeDasharray="5 5" className="anim-dash" />

            {/* Floating 3D 9-DOF Cuboid + Vertical Optical Laser Scan */}
            <g transform="translate(335, 195)">
              <g className="anim-float">
                <polygon points="-85,-48 32,-76 96,-28 -21,0" fill="#10b981" fillOpacity="0.14" stroke="#34d399" strokeWidth="1.8" />
                <polygon points="-85,-48 -85,56 -21,102 -21,0" fill="#064e3b" fillOpacity="0.28" stroke="#34d399" strokeWidth="1.5" />
                <polygon points="-21,0 96,-28 96,74 -21,102" fill="#e5c158" fillOpacity="0.1" stroke="#e5c158" strokeWidth="1.6" />
                {/* Scanning laser plane */}
                <g className="anim-scan-v">
                  <line x1="-102" y1="0" x2="112" y2="0" stroke="#e5c158" strokeWidth="2.2" />
                  <rect x="-102" y="-12" width="214" height="24" fill={`url(#beam-${project.id})`} />
                </g>
              </g>
            </g>

            {/* Rotating QUBO-MWIS Rydberg Atom Ring on Right */}
            <g transform="translate(525, 195)">
              <g className="anim-orbit">
                <circle cx="0" cy="0" r="64" fill="none" stroke="#e5c158" strokeDasharray="4 6" strokeOpacity="0.6" />
                {[0, 60, 120, 180, 240, 300].map((deg) => {
                  const rad = (deg * Math.PI) / 180;
                  const x = Math.cos(rad) * 64;
                  const y = Math.sin(rad) * 64;
                  return <circle key={deg} cx={x} cy={y} r="5.5" fill={deg % 120 === 0 ? '#e5c158' : '#34d399'} />;
                })}
              </g>
              <text x="0" y="4" textAnchor="middle" fill="#e5c158" fontFamily="JetBrains Mono" fontSize="11" fontWeight="700">
                QUBO
              </text>
            </g>
          </g>
        )}

        {/* 02 · OdysMedic: Live Clinical ECG Monitor + Ebbinghaus Retention & Cognitive Radar */}
        {project.id === 'odysmedic' && (
          <g>
            {/* Clinical Monitor Frame */}
            <rect x="44" y="72" width="372" height="242" fill="#091a14" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1.5" />
            <text x="62" y="98" fill="#6ee7b7" fontFamily="JetBrains Mono" fontSize="10.5">
              CLINICAL SIM · OCRI COGNITIVE ENGINE
            </text>
            {/* Animated ECG Waveform */}
            <path
              d="M 56 175 L 118 175 L 132 145 L 146 210 L 160 112 L 176 226 L 190 175 L 258 175 L 272 152 L 286 198 L 298 124 L 314 218 L 328 175 L 402 175"
              fill="none"
              stroke="#34d399"
              strokeWidth="2.4"
              className="anim-ecg"
            />
            {/* Ebbinghaus Retention Curve Below */}
            <path
              d="M 56 286 C 125 225, 195 268, 260 228 C 315 198, 355 240, 402 206"
              fill="none"
              stroke="#e5c158"
              strokeWidth="1.8"
              strokeDasharray="6 4"
              className="anim-dash"
            />
            <text x="62" y="302" fill="#e5c158" fontFamily="JetBrains Mono" fontSize="10">
              EBBINGHAUS RETENTION CURVE · 27 GUÍAS BMC
            </text>

            {/* Right Cognitive Bias Radar */}
            <g transform="translate(515, 194)">
              <polygon points="0,-72 62,-36 62,36 0,72 -62,36 -62,-36" fill="none" stroke="#34d399" strokeOpacity="0.28" />
              <polygon points="0,-46 40,-23 40,23 0,46 -40,23 -40,-23" fill="none" stroke="#34d399" strokeOpacity="0.45" />
              <polygon points="0,-58 48,-18 32,34 -12,48 -50,14 -36,-32" fill="#10b981" fillOpacity="0.22" stroke="#34d399" strokeWidth="2" className="anim-pulse" />
              <text x="0" y="96" textAnchor="middle" fill="#6ee7b7" fontFamily="JetBrains Mono" fontSize="10">
                SESGO · DIAGNÓSTICO
              </text>
            </g>
          </g>
        )}

        {/* 03 · AMPARA 2.0: Live Geospatial PostGIS Radar + Encrypted RAG Shield */}
        {project.id === 'ampara' && (
          <g>
            {/* Rotating PostGIS Map Radar */}
            <circle cx="320" cy="195" r="130" fill="none" stroke="#14b8a6" strokeOpacity="0.25" />
            <circle cx="320" cy="195" r="88" fill="none" stroke="#14b8a6" strokeOpacity="0.4" />
            <circle cx="320" cy="195" r="45" fill="#14b8a6" fillOpacity="0.09" stroke="#5eead4" strokeOpacity="0.65" />
            <g className="anim-radar">
              <path d="M 320 195 L 320 65 A 130 130 0 0 1 412 103 Z" fill="#14b8a6" fillOpacity="0.22" />
              <line x1="320" y1="195" x2="320" y2="65" stroke="#5eead4" strokeWidth="2" />
            </g>

            {/* Pulsing Emergency Centers (Comisarías, Hospitales, CEMs) */}
            {[
              { x: 245, y: 138, label: 'CEM' },
              { x: 398, y: 146, label: 'HOSP' },
              { x: 266, y: 256, label: 'PNP' },
              { x: 414, y: 238, label: 'CEM' },
              { x: 192, y: 196, label: 'HOSP' },
            ].map((node, i) => (
              <g key={i}>
                <circle cx={node.x} cy={node.y} r="9" fill="#e5c158" fillOpacity="0.22" className="anim-pulse" />
                <circle cx={node.x} cy={node.y} r="4" fill="#e5c158" />
                <text x={node.x + 11} y={node.y + 4} fill="#99f6e4" fontFamily="JetBrains Mono" fontSize="9.5">
                  {node.label}
                </text>
              </g>
            ))}

            {/* Center Shield Icon */}
            <path d="M 320 174 L 336 181 L 336 198 C 336 209 320 217 320 217 C 320 217 304 209 304 198 L 304 181 Z" fill="#064e3b" stroke="#5eead4" strokeWidth="2" />
            <text x="500" y="96" fill="#5eead4" fontFamily="JetBrains Mono" fontSize="10">
              RAG ANÓNIMO
            </text>
            <text x="500" y="114" fill="#e5c158" fontFamily="JetBrains Mono" fontSize="10">
              POSTGIS LIVE
            </text>
          </g>
        )}

        {/* 04 · QUIM-DETECT 2: Optical VIS/NIR Scanner over Strawberry + Live Spectral Curve */}
        {project.id === 'quim-detect2' && (
          <g>
            {/* Stylized Strawberry Specimen on Left */}
            <g transform="translate(155, 196)">
              <path
                d="M 0,-64 C 46,-64 62,-18 46,32 C 32,74 12,86 0,88 C -12,86 -32,74 -46,32 C -62,-18 -46,-64 0,-64 Z"
                fill="#10b981"
                fillOpacity="0.14"
                stroke="#34d399"
                strokeWidth="2"
              />
              {/* Calyx leaves */}
              <path d="M -28,-64 L 0,-80 L 28,-64 L 8,-52 L 0,-64 L -8,-52 Z" fill="#34d399" fillOpacity="0.55" />
              {/* Moving horizontal optical spectrometer beam */}
              <g className="anim-scan-v">
                <line x1="-68" y1="0" x2="68" y2="0" stroke="#e5c158" strokeWidth="2.4" />
                <rect x="-68" y="-10" width="136" height="20" fill={`url(#beam-${project.id})`} />
              </g>
              <text x="0" y="116" textAnchor="middle" fill="#e5c158" fontFamily="JetBrains Mono" fontSize="10">
                SENSOR AS7343 · 350–1000nm
              </text>
            </g>

            {/* Live VIS/NIR Reflectance Spectrum on Right */}
            <g transform="translate(275, 86)">
              <rect width="315" height="208" fill="#091a14" stroke="#34d399" strokeOpacity="0.35" />
              <path
                d="M 18 172 Q 66 168 96 112 T 164 46 T 232 132 T 300 72"
                fill="none"
                stroke="#e5c158"
                strokeWidth="2.6"
                className="anim-ecg"
              />
              <path
                d="M 18 178 Q 84 155 128 128 T 196 86 T 264 148 T 300 120"
                fill="none"
                stroke="#34d399"
                strokeWidth="1.8"
                strokeDasharray="5 5"
                className="anim-dash"
              />
              <text x="16" y="26" fill="#6ee7b7" fontFamily="JetBrains Mono" fontSize="10">
                FIRMA ESPECTRAL VIS/NIR · 304 MODELOS ML
              </text>
              <text x="16" y="194" fill="#e5c158" fontFamily="JetBrains Mono" fontSize="10">
                PROFENOFOS DETECTION · KIWIE PLATA
              </text>
            </g>
          </g>
        )}

        {/* 05 · RutaSegura: Panamericana Corridor + Gemma 4 Function Calling Live Flow */}
        {project.id === 'rutasegura' && (
          <g>
            {/* Highway Corridor with Animated Dash Flow */}
            <path
              d="M 65 310 C 165 255, 225 190, 315 178 S 475 125, 578 82"
              fill="none"
              stroke="#10b981"
              strokeWidth="14"
              strokeOpacity="0.16"
            />
            <path
              d="M 65 310 C 165 255, 225 190, 315 178 S 475 125, 578 82"
              fill="none"
              stroke="#34d399"
              strokeWidth="2.6"
              strokeDasharray="10 8"
              className="anim-dash"
            />

            {/* Pulsing Accident Hotspots */}
            {[
              { x: 175, y: 244, score: '94.2' },
              { x: 315, y: 178, score: '88.7' },
              { x: 465, y: 126, score: '91.5' },
            ].map((h, i) => (
              <g key={i}>
                <circle cx={h.x} cy={h.y} r="20" fill="#e5c158" fillOpacity="0.14" stroke="#e5c158" strokeOpacity="0.65" className="anim-pulse" />
                <circle cx={h.x} cy={h.y} r="5" fill="#e5c158" />
                <text x={h.x + 24} y={h.y + 4} fill="#e5c158" fontFamily="JetBrains Mono" fontSize="10">
                  RISK {h.score}
                </text>
              </g>
            ))}

            {/* Function Calling Agent Telemetry Box */}
            <rect x="44" y="64" width="236" height="92" fill="#091a14" stroke="#34d399" strokeOpacity="0.45" />
            <text x="58" y="88" fill="#34d399" fontFamily="JetBrains Mono" fontSize="10.5" fontWeight="700">
              GEMMA 4 · TOOL CALL
            </text>
            <text x="58" y="110" fill="#eef6f1" fontFamily="JetBrains Mono" fontSize="10">
              query_hotspots(&quot;Panamericana&quot;)
            </text>
            <text x="58" y="132" fill="#e5c158" fontFamily="JetBrains Mono" fontSize="10">
              → 75,400 registros ONSV/MTC
            </text>
          </g>
        )}

        {/* 06 · C8286 HPC & Gestión HINTON: Live Racing CPU/GPU Packets + Docker Racks */}
        {project.id === 'c8286-hinton' && (
          <g>
            <text x="64" y="86" fill="#6ee7b7" fontFamily="JetBrains Mono" fontSize="10.5">
              POSIX SHARED MEMORY (CPU)
            </text>
            <text x="392" y="86" fill="#e5c158" fontFamily="JetBrains Mono" fontSize="10.5">
              HINTON DOCKER GPU RACKS
            </text>

            {[0, 1, 2, 3].map((row) => {
              const y = 104 + row * 56;
              return (
                <g key={row}>
                  {/* CPU Worker Block */}
                  <rect x="64" y={y} width="160" height="36" fill="#0d231a" stroke="#34d399" strokeOpacity="0.6" />
                  <text x="78" y={y + 22} fill="#a7f3d0" fontFamily="JetBrains Mono" fontSize="10">
                    WORKER_0{row + 1} · ZERO-COPY
                  </text>

                  {/* Bus + Moving Data Packet */}
                  <line x1="224" y1={y + 18} x2="392" y2={y + 18} stroke="#34d399" strokeOpacity="0.3" strokeDasharray="4 4" />
                  <circle
                    cx="236"
                    cy={y + 18}
                    r="4.5"
                    fill={row % 2 === 0 ? '#e5c158' : '#34d399'}
                    className="anim-packet"
                    style={{ animationDelay: `${row * 0.45}s` }}
                  />

                  {/* Isolated Docker Container */}
                  <rect x="392" y={y} width="184" height="36" fill="#102218" stroke="#e5c158" strokeOpacity="0.55" />
                  <text x="406" y={y + 22} fill="#e5c158" fontFamily="JetBrains Mono" fontSize="10">
                    DOCKER · CUDA #{row + 1}
                  </text>
                </g>
              );
            })}
          </g>
        )}

        {/* Top-left & Bottom-left clean labels */}
        <text x="24" y="34" fill="#e5c158" fontFamily="JetBrains Mono, monospace" fontSize="11.5" letterSpacing="1.8">
          {project.index} // {project.categoryLabel.toUpperCase()}
        </text>
        <text x="24" y="376" fill="#6ee7b7" fontFamily="JetBrains Mono, monospace" fontSize="11" letterSpacing="1.1">
          {project.metricBadge}
        </text>
      </svg>
    </div>
  );
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const visibleProjects =
    filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  return (
    <section
      id="projects"
      className="py-16 md:py-22"
    >
      <div className="max-w-6xl mx-auto px-5 md:px-8 space-y-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div>
            <BlurReveal>
              <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--accent-primary)] mb-2">
                03 · Proyectos &amp; Repositorios
              </p>
            </BlurReveal>
            <WordBlurHeading
              text="Evidencia técnica y código abierto"
              as="h2"
              className="font-serif-editorial font-bold text-3xl sm:text-4xl tracking-[-0.02em] text-[var(--ink-primary)]"
            />
          </div>

          <div className="flex flex-wrap gap-2" role="tablist">
            {[
              { key: 'all', label: `Destacados (${PROJECTS.length})` },
              { key: 'ia-cuantica', label: 'IA & Cuántica' },
              { key: 'salud-social', label: 'Salud & Social' },
              { key: 'sistemas', label: 'HPC & DevSecOps' },
            ].map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => runViewTransition(() => setFilter(tab.key as ProjectFilter))}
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

        {/* 2-Column Animated Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {visibleProjects.map((project, idx) => (
            <BlurReveal
              key={project.id}
              delay={(idx % 2) * 0.08}
              className="group border border-[var(--hairline-strong)] bg-[var(--bg-surface)] flex flex-col justify-between transition-colors hover:border-[var(--accent-primary)]"
            >
              <div>
                <div
                  className="cursor-pointer"
                  onClick={() => runViewTransition(() => setActiveProject(project))}
                >
                  <AnimatedProjectVisual project={project} />
                </div>

                <div className="p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2 font-mono-tech text-[11px] text-[var(--ink-tertiary)] mb-1.5">
                    <span>{project.period}</span>
                    <span className="text-[var(--accent-primary)] font-semibold">
                      {project.categoryLabel}
                    </span>
                  </div>

                  <h3 className="font-serif-editorial font-bold text-2xl text-[var(--ink-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-[var(--ink-tertiary)] mt-0.5">
                    {project.subtitle}
                  </p>

                  <p className="text-sm leading-relaxed text-[var(--ink-secondary)] mt-3">
                    {project.summary}
                  </p>

                  <div className="flex flex-wrap gap-x-3 gap-y-1 mt-3.5 pt-3 border-t border-[var(--hairline)] font-mono-tech text-[11px] text-[var(--ink-tertiary)]">
                    {project.stack.slice(0, 5).map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-5 sm:px-6 py-3.5 border-t border-[var(--hairline)] flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => runViewTransition(() => setActiveProject(project))}
                  className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ink-primary)] hover:text-[var(--accent-primary)] transition-colors cursor-pointer group/btn"
                >
                  Ver Evidencia
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1" />
                </button>

                <div className="flex items-center gap-3">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--accent-primary)]"
                    >
                      <Github className="w-4 h-4" />
                      GitHub
                    </a>
                  )}
                  {project.liveOrPostUrl && (
                    <a
                      href={project.liveOrPostUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-primary)] hover:underline"
                    >
                      {project.liveOrPostLabel ?? 'Enlace'}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </BlurReveal>
          ))}
        </div>

        {/* Complementary GitHub Directory */}
        <div className="pt-4">
          <div className="flex items-center justify-between gap-3 mb-4">
            <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)]">
              Más en GitHub
            </p>
            <a
              href="https://github.com/dariohuerta84"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--accent-primary)] hover:underline"
            >
              <Github className="w-3.5 h-3.5" />
              github.com/dariohuerta84
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
            {MORE_REPOS.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 grid grid-cols-1 md:grid-cols-12 gap-2 items-center hover:bg-[var(--accent-soft)] transition-colors px-2.5 -mx-2.5 group"
              >
                <span className="md:col-span-3 font-display font-semibold text-sm text-[var(--ink-primary)] group-hover:text-[var(--accent-primary)]">
                  {repo.name}
                </span>
                <span className="md:col-span-3 font-mono-tech text-xs text-[var(--accent-primary)]">
                  {repo.area}
                </span>
                <span className="md:col-span-5 text-xs sm:text-sm text-[var(--ink-secondary)]">
                  {repo.description}
                </span>
                <span className="md:col-span-1 flex md:justify-end">
                  <ArrowUpRight className="w-4 h-4 text-[var(--ink-tertiary)] group-hover:text-[var(--accent-primary)]" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* PROJECT DETAIL MODAL */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => runViewTransition(() => setActiveProject(null))}
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--hairline-strong)' }}
              className="w-full max-w-3xl max-h-[90vh] overflow-y-auto border shadow-2xl"
            >
              <div
                className="sticky top-0 z-10 p-5 border-b border-[var(--hairline)] flex items-start justify-between gap-4"
                style={{ backgroundColor: 'var(--bg-surface)' }}
              >
                <div>
                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent-primary)]">
                    Proyecto {activeProject.index} · {activeProject.period}
                  </p>
                  <h3 className="font-serif-editorial font-bold text-2xl text-[var(--ink-primary)]">
                    {activeProject.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--ink-secondary)] mt-0.5">
                    {activeProject.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => runViewTransition(() => setActiveProject(null))}
                  aria-label="Cerrar"
                  className="w-8 h-8 flex items-center justify-center border border-[var(--hairline)] text-[var(--ink-primary)] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 sm:p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b border-[var(--hairline)]">
                  <span className="font-mono-tech text-xs text-[var(--accent-ochre)] font-semibold">
                    {activeProject.metricBadge}
                  </span>
                  <div className="flex items-center gap-2.5">
                    {activeProject.githubUrl && (
                      <a
                        href={activeProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ backgroundColor: 'var(--accent-primary)' }}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white"
                      >
                        <Github className="w-3.5 h-3.5" />
                        GitHub
                      </a>
                    )}
                    {activeProject.liveOrPostUrl && (
                      <a
                        href={activeProject.liveOrPostUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3.5 py-1.5 text-xs font-semibold border border-[var(--hairline-strong)] text-[var(--ink-primary)]"
                      >
                        {activeProject.liveOrPostLabel ?? 'Ver enlace'}
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                <div>
                  <h4 className="font-mono-tech text-[10.5px] uppercase tracking-[0.16em] text-[var(--ink-tertiary)] mb-1">
                    Reto
                  </h4>
                  <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {activeProject.problem}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono-tech text-[10.5px] uppercase tracking-[0.16em] text-[var(--ink-tertiary)] mb-1 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                    Arquitectura
                  </h4>
                  <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {activeProject.architecture}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono-tech text-[10.5px] uppercase tracking-[0.16em] text-[var(--ink-tertiary)] mb-2">
                    Impacto
                  </h4>
                  <ul className="space-y-1.5">
                    {activeProject.impact.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-[var(--ink-primary)]">
                        <CheckCircle2 className="w-4 h-4 text-[var(--accent-primary)] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 pt-3 border-t border-[var(--hairline)]">
                  {activeProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 font-mono-tech text-xs border border-[var(--hairline)] text-[var(--ink-secondary)] bg-[var(--bg-elevated)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
