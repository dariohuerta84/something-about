import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  FolderGit2,
  Github,
  Layers,
  Plus,
  X,
} from 'lucide-react';
import {
  MORE_REPOS,
  PROJECTS,
  type ProjectItem,
} from '../data/portfolioData';
import { useLanguage } from '../i18n/LanguageContext';
import { getTranslations } from '../i18n/translations';
import {
  BlurReveal,
  EDITORIAL_EASE,
  runViewTransition,
} from './MotionPrimitives';

type ProjectFilter = 'all' | 'ia-cuantica' | 'salud-social' | 'sistemas';

// Harmonized 4-accent map per project
const PROJECT_ACCENT_MAP: Record<
  string,
  { card: string; catColor: string; barGradient: string; btnClass: string; simColor: string }
> = {
  myleento3: {
    card: 'brutal-card-violet',
    catColor: 'text-[var(--accent-violet-bright)]',
    barGradient: 'linear-gradient(90deg, #8b5cf6, #38bdf8, #e2be63)',
    btnClass: 'brutal-btn-violet',
    simColor: '#a78bfa',
  },
  odysmedic: {
    card: 'brutal-card-emerald',
    catColor: 'text-[var(--accent-emerald-bright)]',
    barGradient: 'linear-gradient(90deg, #19b880, #34d399, #e2be63)',
    btnClass: 'brutal-btn-emerald',
    simColor: '#34d399',
  },
  ampara: {
    card: 'brutal-card-crimson',
    catColor: 'text-[var(--accent-crimson-bright)]',
    barGradient: 'linear-gradient(90deg, #e5484d, #f87171, #e2be63)',
    btnClass: 'brutal-btn-crimson',
    simColor: '#f87171',
  },
  'quim-detect2': {
    card: 'brutal-card-emerald',
    catColor: 'text-[var(--accent-emerald-bright)]',
    barGradient: 'linear-gradient(90deg, #19b880, #e2be63, #56b4ff)',
    btnClass: 'brutal-btn-emerald',
    simColor: '#34d399',
  },
  rutasegura: {
    card: 'brutal-card-gold',
    catColor: 'text-[var(--accent-ochre-ink)]',
    barGradient: 'linear-gradient(90deg, #e2be63, #f3d584, #2f7df6)',
    btnClass: 'brutal-btn-gold',
    simColor: '#e2be63',
  },
  'c8286-hinton': {
    card: 'brutal-card-crimson',
    catColor: 'text-[var(--accent-crimson-bright)]',
    barGradient: 'linear-gradient(90deg, #e5484d, #2f7df6, #e2be63)',
    btnClass: 'brutal-btn-crimson',
    simColor: '#f87171',
  },
};

const REPO_THEMES = [
  { card: 'brutal-card-sky', icon: 'text-[var(--accent-sky)] border-[var(--accent-sky)]' },
  { card: 'brutal-card-violet', icon: 'text-[var(--accent-violet-bright)] border-[var(--accent-violet)]' },
  { card: 'brutal-card-crimson', icon: 'text-[var(--accent-crimson-bright)] border-[var(--accent-crimson)]' },
  { card: 'brutal-card-emerald', icon: 'text-[var(--accent-emerald-bright)] border-[var(--accent-emerald)]' },
];

/**
 * Rich, continuously animated, multi-layered technical scenes tailored to
 * what each system actually computes/visualizes.
 * Note: Every CSS-animated <g> is nested inside a positioning <g transform="translate(...)">
 * so CSS transforms never override SVG coordinate transforms.
 */
function AnimatedProjectVisual({
  project,
  categoryLabel,
  metricBadge,
  simColor,
}: {
  project: ProjectItem;
  categoryLabel: string;
  metricBadge: string;
  simColor: string;
}) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden border-b-2 border-[var(--brutal-border)] bg-[var(--project-stage-bg)]">
      <svg
        viewBox="0 0 640 400"
        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
        aria-hidden="true"
      >
        <defs>
          <pattern id={`pgrid-${project.id}`} width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#ffffff" strokeOpacity="0.085" strokeWidth="1" />
          </pattern>
          <linearGradient id={`beam-${project.id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`beam-h-${project.id}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="640" height="400" fill={`url(#pgrid-${project.id})`} />

        {/* 01 · MyLeenTo3 */}
        {project.id === 'myleento3' && (
          <g>
            <rect x="40" y="166" width="56" height="48" rx="5" fill="#24242c" stroke="#56b4ff" strokeWidth="1.8" />
            <g transform="translate(68, 190)">
              <circle cx="0" cy="0" r="14" fill="none" stroke="#e2be63" strokeWidth="1.8" />
              <circle cx="0" cy="0" r="7" fill="#56b4ff" fillOpacity="0.28" className="anim-pulse" />
              <circle cx="0" cy="0" r="2.5" fill="#e2be63" />
            </g>

            <polygon
              points="96,176 236,104 236,282 96,206"
              fill="#2f7df6"
              fillOpacity="0.1"
              stroke="#56b4ff"
              strokeOpacity="0.45"
              strokeDasharray="6 5"
              className="anim-dash"
            />
            <line x1="96" y1="190" x2="236" y2="152" stroke="#e2be63" strokeOpacity="0.55" strokeDasharray="5 7" className="anim-dash" />
            <line x1="96" y1="190" x2="236" y2="230" stroke="#56b4ff" strokeOpacity="0.55" strokeDasharray="5 7" className="anim-dash" />

            <g transform="translate(330, 194)">
              <g className="anim-float">
                <polygon points="-85,-48 32,-76 96,-28 -21,0" fill="#2f7df6" fillOpacity="0.18" stroke="#56b4ff" strokeWidth="1.8" />
                <polygon points="-85,-48 -85,56 -21,102 -21,0" fill="#13316b" fillOpacity="0.38" stroke="#56b4ff" strokeWidth="1.5" />
                <polygon points="-21,0 96,-28 96,74 -21,102" fill="#e2be63" fillOpacity="0.12" stroke="#e2be63" strokeWidth="1.6" />

                {[
                  { x: -55, y: -28, c: '#56b4ff', d: '0s' },
                  { x: 18, y: -48, c: '#e2be63', d: '0.4s' },
                  { x: 52, y: -22, c: '#7dd3fc', d: '0.9s' },
                  { x: -62, y: 24, c: '#7dd3fc', d: '1.2s' },
                  { x: -38, y: 66, c: '#56b4ff', d: '0.6s' },
                  { x: 24, y: 34, c: '#e2be63', d: '1.5s' },
                  { x: 64, y: 48, c: '#56b4ff', d: '0.2s' },
                  { x: 8, y: 74, c: '#e2be63', d: '1.1s' },
                ].map((pt, i) => (
                  <g key={i} transform={`translate(${pt.x}, ${pt.y})`}>
                    <circle r="3" fill={pt.c} className="anim-twinkle" style={{ animationDelay: pt.d }} />
                  </g>
                ))}

                <g className="anim-scan-v">
                  <line x1="-102" y1="0" x2="112" y2="0" stroke="#e2be63" strokeWidth="2.4" />
                  <rect x="-102" y="-13" width="214" height="26" fill={`url(#beam-${project.id})`} />
                </g>
              </g>
            </g>

            <g transform="translate(530, 194)">
              <g className="anim-orbit">
                <circle cx="0" cy="0" r="68" fill="none" stroke="#e2be63" strokeDasharray="5 6" strokeOpacity="0.7" />
                {[0, 60, 120, 180, 240, 300].map((deg) => {
                  const rad = (deg * Math.PI) / 180;
                  const x = Math.cos(rad) * 68;
                  const y = Math.sin(rad) * 68;
                  return (
                    <g key={deg}>
                      <line x1="0" y1="0" x2={x} y2={y} stroke="#56b4ff" strokeOpacity="0.22" strokeWidth="1" />
                      <circle cx={x} cy={y} r="5.5" fill={deg % 120 === 0 ? '#e2be63' : '#56b4ff'} />
                    </g>
                  );
                })}
              </g>
              <g className="anim-orbit-reverse">
                <circle cx="0" cy="0" r="40" fill="none" stroke="#56b4ff" strokeDasharray="3 5" strokeOpacity="0.6" />
                {[30, 150, 270].map((deg) => {
                  const rad = (deg * Math.PI) / 180;
                  return (
                    <circle
                      key={deg}
                      cx={Math.cos(rad) * 40}
                      cy={Math.sin(rad) * 40}
                      r="3.8"
                      fill="#7dd3fc"
                    />
                  );
                })}
              </g>
              <circle cx="0" cy="0" r="22" fill="#202027" stroke="#e2be63" strokeOpacity="0.65" />
              <text x="0" y="4" textAnchor="middle" fill="#e2be63" fontFamily="JetBrains Mono" fontSize="11" fontWeight="700">
                QUBO
              </text>
            </g>
          </g>
        )}

        {/* 02 · OdysMedic */}
        {project.id === 'odysmedic' && (
          <g>
            <rect x="40" y="72" width="378" height="244" fill="#202027" stroke="#19b880" strokeOpacity="0.58" strokeWidth="1.5" />
            <text x="58" y="98" fill="#34d399" fontFamily="JetBrains Mono" fontSize="10.5">
              CLINICAL SIM · OCRI COGNITIVE ENGINE
            </text>
            <g transform="translate(342, 94)">
              <circle r="4" fill="#34d399" className="anim-pulse" />
              <text x="10" y="4" fill="#34d399" fontFamily="JetBrains Mono" fontSize="9.5" fontWeight="700">
                74 BPM
              </text>
            </g>

            <g transform="translate(56, 112)">
              <g className="anim-scan-h">
                <rect x="-12" y="0" width="24" height="176" fill={`url(#beam-h-${project.id})`} />
                <line x1="0" y1="0" x2="0" y2="176" stroke="#34d399" strokeOpacity="0.7" strokeWidth="1.4" />
              </g>
            </g>

            <path
              d="M 56 175 L 118 175 L 132 145 L 146 210 L 160 112 L 176 226 L 190 175 L 258 175 L 272 152 L 286 198 L 298 124 L 314 218 L 328 175 L 404 175"
              fill="none"
              stroke="#34d399"
              strokeWidth="2.5"
              className="anim-ecg"
            />
            <path
              d="M 56 286 C 125 225, 195 268, 260 228 C 315 198, 355 240, 404 206"
              fill="none"
              stroke="#e2be63"
              strokeWidth="2"
              strokeDasharray="6 4"
              className="anim-dash"
            />
            {[
              { x: 132, y: 245, d: '0s' },
              { x: 260, y: 228, d: '0.6s' },
              { x: 356, y: 222, d: '1.2s' },
            ].map((node, i) => (
              <g key={i} transform={`translate(${node.x}, ${node.y})`}>
                <circle r="7" fill="#e2be63" fillOpacity="0.24" className="anim-ripple" style={{ animationDelay: node.d }} />
                <circle r="3.5" fill="#e2be63" />
              </g>
            ))}
            <text x="58" y="302" fill="#e2be63" fontFamily="JetBrains Mono" fontSize="10">
              EBBINGHAUS RETENTION · 27 BMC GUIDES
            </text>

            <g transform="translate(520, 194)">
              <polygon points="0,-74 64,-37 64,37 0,74 -64,37 -64,-37" fill="none" stroke="#34d399" strokeOpacity="0.32" />
              <polygon points="0,-48 42,-24 42,24 0,48 -42,24 -42,-24" fill="none" stroke="#34d399" strokeOpacity="0.52" />
              <polygon points="0,-60 50,-18 34,36 -14,50 -52,14 -38,-34" fill="#19b880" fillOpacity="0.24" stroke="#34d399" strokeWidth="2.2" className="anim-pulse" />
              <g className="anim-orbit">
                <line x1="0" y1="0" x2="0" y2="-70" stroke="#e2be63" strokeWidth="1.8" strokeOpacity="0.85" />
                <circle cx="0" cy="-70" r="3.5" fill="#e2be63" />
              </g>
              <circle cx="0" cy="0" r="4" fill="#34d399" />
              <text x="0" y="96" textAnchor="middle" fill="#34d399" fontFamily="JetBrains Mono" fontSize="10">
                BIAS · DIAGNOSTIC
              </text>
            </g>
          </g>
        )}

        {/* 03 · AMPARA 2.0 */}
        {project.id === 'ampara' && (
          <g>
            <circle cx="320" cy="195" r="134" fill="none" stroke="#f87171" strokeOpacity="0.3" strokeDasharray="6 6" className="anim-dash" />
            <circle cx="320" cy="195" r="90" fill="none" stroke="#f87171" strokeOpacity="0.46" />
            <circle cx="320" cy="195" r="46" fill="#e5484d" fillOpacity="0.14" stroke="#fca5a5" strokeOpacity="0.7" />
            <g className="anim-radar">
              <path d="M 320 195 L 320 61 A 134 134 0 0 1 415 100 Z" fill="#e5484d" fillOpacity="0.22" />
              <line x1="320" y1="195" x2="320" y2="61" stroke="#f87171" strokeWidth="2.2" />
            </g>

            {[
              { x: 242, y: 136, label: 'CEM', d: '0s' },
              { x: 400, y: 144, label: 'HOSP', d: '0.55s' },
              { x: 264, y: 258, label: 'PNP', d: '1.1s' },
              { x: 416, y: 240, label: 'CEM', d: '1.65s' },
              { x: 188, y: 196, label: 'HOSP', d: '2.1s' },
            ].map((node, i) => (
              <g key={i} transform={`translate(${node.x}, ${node.y})`}>
                <circle r="11" fill="none" stroke="#e2be63" strokeWidth="1.4" className="anim-ripple" style={{ animationDelay: node.d }} />
                <circle r="8" fill="#e2be63" fillOpacity="0.2" className="anim-pulse" />
                <circle r="4" fill="#e2be63" />
                <text x="12" y="4" fill="#fecaca" fontFamily="JetBrains Mono" fontSize="9.5" fontWeight="600">
                  {node.label}
                </text>
              </g>
            ))}

            <g transform="translate(320, 195)">
              <g className="anim-orbit-reverse">
                <circle cx="0" cy="-30" r="2.8" fill="#e2be63" />
                <circle cx="0" cy="30" r="2.8" fill="#f87171" />
              </g>
              <path d="M 0 -22 L 17 -15 L 17 3 C 17 15 0 23 0 23 C 0 23 -17 15 -17 3 L -17 -15 Z" fill="#2a1119" stroke="#f87171" strokeWidth="2.2" />
              <circle cx="0" cy="0" r="4" fill="#e2be63" className="anim-pulse" />
            </g>

            <text x="488" y="92" fill="#f87171" fontFamily="JetBrains Mono" fontSize="10">
              ZERO-PII RAG
            </text>
            <text x="488" y="110" fill="#e2be63" fontFamily="JetBrains Mono" fontSize="10">
              POSTGIS · 3,000+
            </text>
            <text x="488" y="128" fill="#93c5fd" fontFamily="JetBrains Mono" fontSize="9.5" opacity="0.82">
              AES-256 · PRIVACY
            </text>
          </g>
        )}

        {/* 04 · QUIM-DETECT 2 */}
        {project.id === 'quim-detect2' && (
          <g>
            <g transform="translate(150, 196)">
              <path
                d="M 0,-64 C 46,-64 62,-18 46,32 C 32,74 12,86 0,88 C -12,86 -32,74 -46,32 C -62,-18 -46,-64 0,-64 Z"
                fill="#19b880"
                fillOpacity="0.16"
                stroke="#34d399"
                strokeWidth="2.2"
              />
              <path d="M -28,-64 L 0,-80 L 28,-64 L 8,-52 L 0,-64 L -8,-52 Z" fill="#34d399" fillOpacity="0.68" />

              {[
                { x: -22, y: -22, d: '0s' },
                { x: 18, y: -10, d: '0.5s' },
                { x: -12, y: 24, d: '1.0s' },
                { x: 22, y: 34, d: '1.5s' },
                { x: 0, y: 58, d: '0.8s' },
              ].map((s, i) => (
                <g key={i} transform={`translate(${s.x}, ${s.y})`}>
                  <circle r="3.4" fill="#e2be63" className="anim-twinkle" style={{ animationDelay: s.d }} />
                </g>
              ))}

              <g className="anim-scan-v">
                <line x1="-68" y1="0" x2="68" y2="0" stroke="#e2be63" strokeWidth="2.5" />
                <rect x="-68" y="-12" width="136" height="24" fill={`url(#beam-${project.id})`} />
              </g>
              <text x="0" y="116" textAnchor="middle" fill="#e2be63" fontFamily="JetBrains Mono" fontSize="10">
                SENSOR AS7343 · 350–1000nm
              </text>
            </g>

            <g transform="translate(270, 84)">
              <rect width="322" height="212" fill="#202027" stroke="#34d399" strokeOpacity="0.45" />
              <g transform="translate(20, 34)">
                <g className="anim-scan-h">
                  <rect x="-10" y="0" width="20" height="148" fill={`url(#beam-h-${project.id})`} />
                  <line x1="0" y1="0" x2="0" y2="148" stroke="#e2be63" strokeOpacity="0.85" strokeWidth="1.5" />
                </g>
              </g>
              <path
                d="M 18 174 Q 66 170 98 112 T 166 48 T 236 134 T 304 72"
                fill="none"
                stroke="#e2be63"
                strokeWidth="2.6"
                className="anim-ecg"
              />
              <path
                d="M 18 180 Q 84 156 130 130 T 198 88 T 268 150 T 304 122"
                fill="none"
                stroke="#34d399"
                strokeWidth="1.9"
                strokeDasharray="5 5"
                className="anim-dash"
              />
              <text x="16" y="25" fill="#34d399" fontFamily="JetBrains Mono" fontSize="10">
                VIS/NIR SPECTRUM · 304 ML MODELS
              </text>
              <text x="16" y="198" fill="#e2be63" fontFamily="JetBrains Mono" fontSize="10">
                PROFENOFOS DETECTION · KIWIE SILVER
              </text>
            </g>
          </g>
        )}

        {/* 05 · RutaSegura */}
        {project.id === 'rutasegura' && (
          <g>
            <path
              id="ruta-corridor-path"
              d="M 62 312 C 165 256, 225 190, 315 178 S 475 125, 582 80"
              fill="none"
              stroke="#2f7df6"
              strokeWidth="15"
              strokeOpacity="0.2"
            />
            <path
              d="M 62 312 C 165 256, 225 190, 315 178 S 475 125, 582 80"
              fill="none"
              stroke="#56b4ff"
              strokeWidth="2.6"
              strokeDasharray="10 8"
              className="anim-dash"
            />

            <circle r="5.5" fill="#7dd3fc">
              <animateMotion dur="3.4s" repeatCount="indefinite" path="M 62 312 C 165 256, 225 190, 315 178 S 475 125, 582 80" />
            </circle>
            <circle r="4.5" fill="#e2be63">
              <animateMotion dur="3.4s" begin="1.7s" repeatCount="indefinite" path="M 62 312 C 165 256, 225 190, 315 178 S 475 125, 582 80" />
            </circle>

            {[
              { x: 175, y: 244, score: '94.2', d: '0s' },
              { x: 315, y: 178, score: '88.7', d: '0.7s' },
              { x: 465, y: 126, score: '91.5', d: '1.4s' },
            ].map((h, i) => (
              <g key={i} transform={`translate(${h.x}, ${h.y})`}>
                <circle r="18" fill="none" stroke="#e2be63" strokeWidth="1.5" className="anim-ripple" style={{ animationDelay: h.d }} />
                <circle r="14" fill="#e2be63" fillOpacity="0.18" className="anim-pulse" />
                <circle r="5" fill="#e2be63" />
                <text x="24" y="4" fill="#e2be63" fontFamily="JetBrains Mono" fontSize="10" fontWeight="700">
                  RISK {h.score}
                </text>
              </g>
            ))}

            <rect x="42" y="62" width="244" height="96" fill="#202027" stroke="#e2be63" strokeOpacity="0.6" />
            <circle cx="268" cy="78" r="4" fill="#e2be63" className="anim-pulse" />
            <text x="56" y="86" fill="#e2be63" fontFamily="JetBrains Mono" fontSize="10.5" fontWeight="700">
              GEMMA 4 · TOOL CALL
            </text>
            <text x="56" y="109" fill="#f4f7fc" fontFamily="JetBrains Mono" fontSize="10">
              query_hotspots(&quot;Panamericana&quot;)
            </text>
            <text x="56" y="132" fill="#56b4ff" fontFamily="JetBrains Mono" fontSize="10">
              → 75,400 ONSV / MTC RECORDS
            </text>
            <rect x="234" y="122" width="7" height="12" fill="#e2be63" className="animate-cursor" />
          </g>
        )}

        {/* 06 · C8286 HPC & Gestión HINTON */}
        {project.id === 'c8286-hinton' && (
          <g>
            <text x="54" y="84" fill="#93c5fd" fontFamily="JetBrains Mono" fontSize="10.5">
              POSIX SHARED MEMORY (CPU)
            </text>
            <text x="386" y="84" fill="#f87171" fontFamily="JetBrains Mono" fontSize="10.5">
              HINTON DOCKER GPU RACKS
            </text>

            {[0, 1, 2, 3].map((row) => {
              const y = 102 + row * 56;
              return (
                <g key={row}>
                  <rect x="54" y={y} width="168" height="38" fill="#24242c" stroke="#56b4ff" strokeOpacity="0.62" />
                  <text x="68" y={y + 23} fill="#bfdbfe" fontFamily="JetBrains Mono" fontSize="10">
                    WORKER_0{row + 1} · ZERO-COPY
                  </text>

                  <line x1="222" y1={y + 19} x2="386" y2={y + 19} stroke="#f87171" strokeOpacity="0.4" strokeDasharray="5 4" className="anim-dash" />
                  <circle
                    cx="232"
                    cy={y + 19}
                    r="4.5"
                    fill={row % 2 === 0 ? '#f87171' : '#e2be63'}
                    className="anim-packet"
                    style={{ animationDelay: `${row * 0.4}s` }}
                  />
                  <circle
                    cx="232"
                    cy={y + 19}
                    r="3"
                    fill="#7dd3fc"
                    className="anim-packet"
                    style={{ animationDelay: `${row * 0.4 + 1.05}s` }}
                  />

                  <rect x="386" y={y} width="198" height="38" fill="#18122b" stroke="#f87171" strokeOpacity="0.6" />
                  <text x="400" y={y + 17} fill="#fca5a5" fontFamily="JetBrains Mono" fontSize="10">
                    DOCKER · CUDA #{row + 1}
                  </text>
                  <rect x="400" y={y + 24} width="166" height="6" fill="#191920" />
                  <rect
                    x="400"
                    y={y + 24}
                    width="148"
                    height="6"
                    fill={row % 2 === 0 ? '#f87171' : '#e2be63'}
                    className="anim-bar-load"
                    style={{ animationDelay: `${row * 0.55}s` }}
                  />
                </g>
              );
            })}
          </g>
        )}

        <text x="24" y="34" fill="#e2be63" fontFamily="JetBrains Mono, monospace" fontSize="11.5" letterSpacing="1.8">
          {project.index} // {categoryLabel.toUpperCase()}
        </text>
        <text x="24" y="376" fill={simColor} fontFamily="JetBrains Mono, monospace" fontSize="11" letterSpacing="1.1">
          {metricBadge}
        </text>
      </svg>

      {/* Live Telemetry Indicator Badge */}
      <span
        className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2 py-0.5 bg-[#1b1b21] border-2 shadow-[2px_2px_0px_#09090b] font-mono-tech text-[9.5px] font-bold uppercase tracking-[0.12em] pointer-events-none"
        style={{ borderColor: simColor, color: simColor }}
      >
        <span className="w-1.5 h-1.5 anim-pulse" style={{ backgroundColor: simColor }} />
        Live Sim
      </span>

      <div className="project-card-sheen" aria-hidden="true" />
    </div>
  );
}

export function ProjectsSection() {
  const { lang } = useLanguage();
  const t = getTranslations(lang).projects;
  const closeLabel = getTranslations(lang).experience.closeLabel;

  const [filter, setFilter] = useState<ProjectFilter>('all');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!activeProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeProject]);

  const visibleProjects =
    filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  const activeText = activeProject ? t.items[activeProject.id] : null;

  return (
    <section id="projects" className="py-12 sm:py-16 md:py-22">
      <div className="max-w-6xl mx-auto px-4 sm:px-5 md:px-8 space-y-10 sm:space-y-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div>
            <BlurReveal>
              <p className="font-mono-tech text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-violet-bright)] mb-2.5">
                {t.eyebrow}
              </p>
            </BlurReveal>
            <BlurReveal delay={0.05}>
              <h2 className="font-brutal uppercase text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.02] text-[var(--ink-primary)]">
                {t.titlePrefix}{' '}
                <span className="brutal-sticker-violet">{t.titleSticker}</span>
              </h2>
            </BlurReveal>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist">
            {[
              { key: 'all' as ProjectFilter, label: t.tabs.all, activeClass: 'brutal-btn-blue' },
              { key: 'ia-cuantica' as ProjectFilter, label: t.tabs.ai, activeClass: 'brutal-btn-gold' },
              { key: 'salud-social' as ProjectFilter, label: t.tabs.health, activeClass: 'brutal-btn-emerald' },
              { key: 'sistemas' as ProjectFilter, label: t.tabs.systems, activeClass: 'brutal-btn-crimson' },
            ].map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => runViewTransition(() => setFilter(tab.key))}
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

        {/* 2-Column Harmonized Multi-Accent Animated Project Cards */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-7">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => {
              const pText = t.items[project.id];
              const accent = PROJECT_ACCENT_MAP[project.id] ?? PROJECT_ACCENT_MAP.myleento3;
              const categoryLabel = pText?.categoryLabel ?? project.categoryLabel;
              const metricBadge = pText?.metricBadge ?? project.metricBadge;

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{
                    opacity: 0,
                    x: idx % 2 === 0 ? -28 : 28,
                    y: 22,
                    scale: 0.97,
                  }}
                  whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94, y: 12 }}
                  viewport={{ once: false, amount: 0.14 }}
                  transition={{
                    duration: 0.52,
                    delay: (idx % 2) * 0.08,
                    ease: EDITORIAL_EASE,
                    layout: { duration: 0.36, ease: EDITORIAL_EASE },
                  }}
                  className={`group relative brutal-card brutal-card-interactive ${accent.card} !bg-[var(--project-card-bg)] flex flex-col justify-between overflow-hidden`}
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-0 inset-x-0 h-[3.5px] z-20 scale-x-0 group-hover:scale-x-100 transition-transform duration-450 origin-left"
                    style={{ background: accent.barGradient }}
                  />

                  <div>
                    <div
                      className="cursor-pointer"
                      onClick={() => runViewTransition(() => setActiveProject(project))}
                    >
                      <AnimatedProjectVisual
                        project={project}
                        categoryLabel={categoryLabel}
                        metricBadge={metricBadge}
                        simColor={accent.simColor}
                      />
                    </div>

                    <div className="p-5 sm:p-6">
                      <div className="flex items-center justify-between gap-2 font-mono-tech text-[11px] mb-2">
                        <span className="brutal-kbd">{pText?.period ?? project.period}</span>
                        <span className={`font-bold uppercase tracking-wider ${accent.catColor}`}>
                          {categoryLabel}
                        </span>
                      </div>

                      <h3 className="font-brutal uppercase text-xl sm:text-2xl text-[var(--ink-primary)] group-hover:text-[var(--accent-bright)] transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs font-medium text-[var(--ink-tertiary)] mt-0.5">
                        {pText?.subtitle ?? project.subtitle}
                      </p>

                      <p className="text-sm leading-relaxed text-[var(--ink-secondary)] mt-3">
                        {pText?.summary ?? project.summary}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mt-4 pt-3.5 border-t-2 border-[var(--hairline)]">
                        {project.stack.slice(0, 5).map((tech) => (
                          <span key={tech} className="brutal-kbd">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-4 sm:px-6 py-3.5 border-t-2 border-[var(--brutal-border-soft)] bg-[var(--project-card-footer)] flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
                    <button
                      type="button"
                      onClick={() => runViewTransition(() => setActiveProject(project))}
                      className={`brutal-btn ${accent.btnClass} px-3.5 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.08em] group/btn`}
                    >
                      {t.viewEvidence}
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-1" />
                    </button>

                    <div className="flex items-center gap-2.5">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="brutal-btn px-2.5 py-1.5 bg-[var(--bg-surface)] text-[var(--ink-primary)] font-mono-tech text-[11px] uppercase"
                        >
                          <Github className="w-3.5 h-3.5" />
                          GitHub
                        </a>
                      )}
                      {project.liveOrPostUrl && (
                        <a
                          href={project.liveOrPostUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1 font-mono-tech text-[11px] font-bold uppercase hover:underline ${accent.catColor}`}
                        >
                          {pText?.liveOrPostLabel ?? project.liveOrPostLabel ?? 'Link'}
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Complementary GitHub Directory — Multi-Accent 2-Column Grid + Dashed Slot */}
        <div className="pt-4">
          <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3 mb-4">
            <p className="font-mono-tech text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-violet-bright)]">
              {t.moreGithubEyebrow}
            </p>
            <a
              href="https://github.com/dariohuerta84"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-bold text-[var(--accent-violet-bright)] hover:underline"
            >
              <Github className="w-3.5 h-3.5" />
              github.com/dariohuerta84
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {MORE_REPOS.map((repo, idx) => {
              const rText = t.moreRepos[repo.name];
              const theme = REPO_THEMES[idx % REPO_THEMES.length];
              return (
                <motion.a
                  key={repo.name}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.25 }}
                  transition={{ duration: 0.4, delay: idx * 0.05, ease: EDITORIAL_EASE }}
                  className={`brutal-card brutal-card-interactive ${theme.card} !bg-[var(--project-card-bg)] p-4 flex items-center justify-between gap-4 group`}
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <span className={`w-10 h-10 shrink-0 border-2 bg-[var(--bg-elevated)] shadow-[2px_2px_0px_var(--brutal-shadow)] flex items-center justify-center ${theme.icon}`}>
                      <FolderGit2 className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-display font-bold text-sm sm:text-base text-[var(--ink-primary)] group-hover:text-[var(--accent-bright)]">
                          {repo.name}
                        </span>
                        <span className="font-mono-tech text-[10px] font-bold uppercase text-[var(--accent-ochre-ink)]">
                          {rText?.area ?? repo.area}
                        </span>
                      </div>
                      <p className="text-xs text-[var(--ink-secondary)] mt-0.5 line-clamp-2">
                        {rText?.description ?? repo.description}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 shrink-0 text-[var(--ink-tertiary)] group-hover:text-[var(--accent-bright)] group-hover:translate-x-1 transition-all" />
                </motion.a>
              );
            })}

            {/* Dashed Callout Slot */}
            <a
              href="https://github.com/dariohuerta84?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="md:col-span-2 brutal-dashed-slot p-4 flex items-center justify-between gap-4 group"
            >
              <div className="flex items-center gap-3.5">
                <span className="w-10 h-10 shrink-0 border-2 border-dashed border-[var(--accent-emerald)] flex items-center justify-center text-[var(--accent-emerald-bright)]">
                  <Plus className="w-5 h-5" />
                </span>
                <div>
                  <p className="font-display font-bold text-sm text-[var(--ink-primary)] group-hover:text-[var(--accent-emerald-bright)]">
                    {t.fullCatalogTitle}
                  </p>
                  <p className="font-mono-tech text-xs text-[var(--ink-secondary)]">
                    {t.fullCatalogSub}
                  </p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 shrink-0 text-[var(--ink-tertiary)] group-hover:text-[var(--accent-emerald-bright)] group-hover:translate-x-1 transition-all" />
            </a>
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
            className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => runViewTransition(() => setActiveProject(null))}
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl max-h-[88dvh] overflow-y-auto brutal-card"
            >
              <div className="sticky top-0 z-10 p-4 sm:p-5 border-b-2 border-[var(--brutal-border)] flex items-start justify-between gap-3 sm:gap-4 bg-[var(--bg-elevated)]">
                <div>
                  <p className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--accent-bright)]">
                    {t.projectWord} {activeProject.index} · {activeText?.period ?? activeProject.period}
                  </p>
                  <h3 className="font-brutal uppercase text-xl sm:text-2xl text-[var(--ink-primary)]">
                    {activeProject.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--ink-secondary)] mt-0.5">
                    {activeText?.subtitle ?? activeProject.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => runViewTransition(() => setActiveProject(null))}
                  aria-label={closeLabel}
                  className="brutal-btn w-10 h-10 shrink-0 bg-[var(--bg-surface)] text-[var(--ink-primary)]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 sm:p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b-2 border-[var(--hairline)]">
                  <span className="px-2.5 py-1 bg-[#e2be63] text-[#091324] border-2 border-[#091324] font-mono-tech text-xs font-bold uppercase">
                    {activeText?.metricBadge ?? activeProject.metricBadge}
                  </span>
                  <div className="flex items-center gap-2.5">
                    {activeProject.githubUrl && (
                      <a
                        href={activeProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="brutal-btn brutal-btn-blue px-3.5 py-1.5 text-xs uppercase"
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
                        className="brutal-btn brutal-btn-emerald px-3.5 py-1.5 text-xs uppercase"
                      >
                        {activeText?.liveOrPostLabel ?? activeProject.liveOrPostLabel ?? 'Link'}
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                <div>
                  <h4 className="font-mono-tech text-[10.5px] font-bold uppercase tracking-[0.16em] text-[var(--accent-crimson-bright)] mb-1">
                    {t.challengeLabel}
                  </h4>
                  <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {activeText?.problem ?? activeProject.problem}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono-tech text-[10.5px] font-bold uppercase tracking-[0.16em] text-[var(--accent-bright)] mb-1 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-[var(--accent-bright)]" />
                    {t.archLabel}
                  </h4>
                  <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {activeText?.architecture ?? activeProject.architecture}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono-tech text-[10.5px] font-bold uppercase tracking-[0.16em] text-[var(--accent-emerald-bright)] mb-2">
                    {t.impactLabel}
                  </h4>
                  <ul className="space-y-1.5">
                    {(activeText?.impact ?? activeProject.impact).map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-[var(--ink-primary)]">
                        <CheckCircle2 className="w-4 h-4 text-[var(--accent-emerald-bright)] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 pt-3 border-t-2 border-[var(--hairline)]">
                  {activeProject.stack.map((tech) => (
                    <span key={tech} className="brutal-kbd">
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
