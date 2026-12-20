import type { Lang } from './LanguageContext';

export interface UiStrings {
  nav: {
    searchLabel: string;
    searchPlaceholder: string;
    noResults: string;
    sectionTag: string;
    cvActionTitle: string;
    cvActionSub: string;
    themeToLight: string;
    themeToDark: string;
    openMenu: string;
    closeMenu: string;
    langLabel: string;
    hints: Record<'home' | 'me' | 'experience' | 'projects' | 'contacts' | 'direct', string>;
  };
  hero: {
    universityLine: string;
    positioningLine: string;
    awardChip: string;
    liveChip: string;
    cvBtn: string;
    projectsBtn: string;
    badgeTooltip: string;
    menu: Record<
      'me' | 'experience' | 'projects' | 'contacts' | 'direct',
      { tag: string; slogan: string; subline: string; portraitAlt: string }
    >;
  };
  me: {
    eyebrow: string;
    titlePrefix: string;
    titleSticker: string;
    photoCaption: string;
    whoTitle: string;
    whoText: string;
    approachTitle: string;
    approachText: string;
    facts: { label: string; value: string }[];
    careerEyebrow: string;
    careerPrefix: string;
    careerSticker: string;
    prevPhase: string;
    nextPhase: string;
    phaseWord: string;
    milestonesLabel: string;
    careerPlan: {
      phaseLabel: string;
      period: string;
      title: string;
      focus: string;
      description: string;
      milestones: string[];
    }[];
    hobbies: { name: string; tag: string; description: string }[];
    softEyebrow: string;
    softPrefix: string;
    softSticker: string;
    softReflection: string;
    softPillars: { name: string; detail: string }[];
    starLabels: { challenge: string; action: string; result: string };
    starCases: {
      label: string;
      context: string;
      situation: string;
      action: string;
      result: string;
    }[];
  };
  experience: {
    eyebrow: string;
    titlePrefix: string;
    titleSticker: string;
    zoomAria: string;
    experiences: {
      period: string;
      role: string;
      organization: string;
      bullets: string[];
      photoCaption: string;
    }[];
    cvEyebrow: string;
    cvHeading: string;
    cvPhotoBadge: string;
    openPdf: string;
    downloadPdf: string;
    cvTracks: { id: string; label: string; roleFocus: string }[];
    linkedinHeadline: string;
    viewLinkedin: string;
    certsEyebrow: string;
    certsPrefix: string;
    certsSticker: string;
    certTabs: { all: string; cyber: string; ai: string; pro: string };
    viewCert: string;
    eventsEyebrow: string;
    eventsPrefix: string;
    eventsSticker: string;
    eventTabs: { all: string; contests: string; talks: string; visits: string };
    postLink: string;
    viewOnLinkedin: string;
    events: Record<
      string,
      { title: string; typeLabel: string; date: string; highlight: string; summary: string }
    >;
    stackEyebrow: string;
    stackGroups: string[];
    closeLabel: string;
  };
  projects: {
    eyebrow: string;
    titlePrefix: string;
    titleSticker: string;
    tabs: { all: string; ai: string; health: string; systems: string };
    viewEvidence: string;
    projectWord: string;
    challengeLabel: string;
    archLabel: string;
    impactLabel: string;
    moreGithubEyebrow: string;
    fullCatalogTitle: string;
    fullCatalogSub: string;
    items: Record<
      string,
      {
        subtitle: string;
        period: string;
        categoryLabel: string;
        metricBadge: string;
        summary: string;
        problem: string;
        architecture: string;
        impact: string[];
        liveOrPostLabel?: string;
      }
    >;
    moreRepos: Record<string, { area: string; description: string }>;
  };
  contacts: {
    eyebrow: string;
    titlePrefix: string;
    titleSticker: string;
    recognitionsEyebrow: string;
    testimonials: Record<string, { role: string; quote: string }>;
    recognitions: { year: string; title: string; org: string }[];
    directEyebrow: string;
    directHeading: string;
    directSub: string;
    directBio: string;
    copiedEmail: string;
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    msgLabel: string;
    msgPlaceholder: string;
    sendBtn: string;
    sendingBtn: string;
    sentSuccess: string;
    sentError: string;
    fallbackMailto: string;
    draftReady: string;
    mailSubjectPrefix: string;
    mailGreeting: string;
    mailRegards: string;
  };
}

export const TRANSLATIONS: Record<Lang, UiStrings> = {
  // =========================================================================
  // ENGLISH (DEFAULT)
  // =========================================================================
  en: {
    nav: {
      searchLabel: 'search',
      searchPlaceholder: 'Jump to section, project (MyLeenTo3, OdysMedic...) or CV...',
      noResults: 'No results for',
      sectionTag: 'SECTION',
      cvActionTitle: 'Download Resume with Photo (EN · PDF)',
      cvActionSub: 'Formal UPCH Resume with Portrait · 2 pages',
      themeToLight: 'Switch to light mode',
      themeToDark: 'Switch to dark mode',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      langLabel: 'Select language',
      hints: {
        home: 'Home & Interactive ID Badge',
        me: 'Profile, Career Roadmap & LEAD UPCH',
        experience: 'L.I.A. Lab, CV, Certifications & Events',
        projects: '6 Projects & GitHub Repositories',
        contacts: 'Testimonials & Recognitions',
        direct: 'Direct Contact & Email',
      },
    },
    hero: {
      universityLine: 'UPCH · COMPUTER ENGINEERING',
      positioningLine: 'Computer Engineering @ UPCH · Applied AI, Cybersecurity & 3D Vision Researcher',
      awardChip: 'L.I.A. UPCH · KIWIE SILVER',
      liveChip: 'OPEN TO 2026',
      cvBtn: 'CV with Photo',
      projectsBtn: 'Projects',
      badgeTooltip: 'Drag freely, tilt with cursor, or double-click to spin 360°',
      menu: {
        me: {
          tag: 'Profile & Roadmap',
          slogan: 'Identity, mindset, and phased growth',
          subline: 'From software engineering fundamentals to cybersecurity and applied quantum optimization at UPCH.',
          portraitAlt: 'Matias Darío — calm confident expression for About Me',
        },
        experience: {
          tag: 'CV · Certs · Events',
          slogan: 'L.I.A. UPCH · 11 Certifications · 8 Events',
          subline: 'Applied AI research, hardened Docker pipelines (-60% LLM cost), Cisco Credly badges, and tech talks.',
          portraitAlt: 'Matias Darío — analytical expression for Experience and Cybersecurity',
        },
        projects: {
          tag: 'Evidence & GitHub',
          slogan: 'AI, 3D Vision, Security & Quantum QUBO',
          subline: 'MyLeenTo3, OdysMedic, AMPARA 2.0, QUIM-DETECT 2 (KIWIE Seoul Silver), RutaSegura & HINTON HPC.',
          portraitAlt: 'Matias Darío — focused builder expression for Projects',
        },
        contacts: {
          tag: 'Testimonials',
          slogan: 'Endorsed by mentors and engineering teammates',
          subline: 'Verified references from L.I.A. UPCH research, backend engineering, security testing, and team projects.',
          portraitAlt: 'Matias Darío — warm smiling expression for Testimonials',
        },
        direct: {
          tag: 'Direct Message',
          slogan: 'Let’s talk directly — Internships & R&D 2026',
          subline: 'Reach out via email, LinkedIn, GitHub, or download my formal resume PDF directly.',
          portraitAlt: 'Matias Darío — curious engaging expression for Direct Contact',
        },
      },
    },
    me: {
      eyebrow: '01 // ABOUT ME',
      titlePrefix: 'Professional profile &',
      titleSticker: 'engineering rigor.',
      photoCaption: 'PROFESSIONAL PROFILE · UPCH',
      whoTitle: 'Who I Am',
      whoText:
        'I am an 8th-semester Computer Engineering student at UPCH (Lima, Peru). I conduct applied AI research at the Artificial Intelligence Laboratory (L.I.A.) and lead the Professional Development pillar at LEAD UPCH volunteering.',
      approachTitle: 'My Approach',
      approachText:
        'I build verifiable software, hardened containers, and reproducible ML/quantum models—bringing leadership, clear communication, teamwork, adaptability, resilience, and ethics to health, safety, and research.',
      facts: [
        { label: 'Full Name', value: 'Matias Darío Huerta Cruz' },
        { label: 'University', value: 'UPCH — Faculty of Science & Engineering' },
        { label: 'Degree', value: 'Computer Engineering · 8th Semester' },
        { label: 'Languages', value: 'Spanish (Native) · English (Advanced)' },
      ],
      careerEyebrow: 'Career Roadmap · Phased Evolution',
      careerPrefix: 'Foundations → Cybersecurity →',
      careerSticker: 'AI & Quantum.',
      prevPhase: 'Previous phase',
      nextPhase: 'Next phase',
      phaseWord: 'PHASE',
      milestonesLabel: 'Phase Milestones',
      careerPlan: [
        {
          phaseLabel: 'PHASE 01 · BASICS',
          period: '2023 – 2025',
          title: 'Foundations & Software Engineering',
          focus: 'Programming · Architecture · Linux',
          description:
            'Strong foundations in algorithms, data structures, Full-Stack engineering (Python, TypeScript, React, FastAPI, PostgreSQL), and Linux, Git & Docker workflows.',
          milestones: [
            'Solid programming and clean architecture fundamentals',
            'Reproducible Linux + Docker containerized environments',
            'Automated Pytest suites (71–82 passing tests)',
          ],
        },
        {
          phaseLabel: 'PHASE 02 · SECURITY',
          period: '2025 – 2026',
          title: 'Defensive & Offensive Cybersecurity',
          focus: 'Ethical Hacking · Networks · Hardening',
          description:
            'Controlled penetration testing, vulnerability assessment, network defense, CTF problem-solving, and Linux/container server hardening.',
          milestones: [
            '7 official Cisco Networking Academy credentials',
            'MTPE #CyberGames scholarship (5 courses in 10 days)',
            'Server hardening on HINTON nodes (-60% LLM compute)',
          ],
        },
        {
          phaseLabel: 'PHASE 03 · FRONTIER',
          period: '2026 – Future',
          title: 'Applied AI & Quantum Computing',
          focus: '3D Vision · AI Agents · QUBO-MWIS',
          description:
            'Combining multimodal AI with combinatorial quantum optimization in projects like MyLeenTo3 (QUBO-MWIS solver inspired by Harvard HQI).',
          milestones: [
            'MyLeenTo3: 3D perception + 360° quantum registration',
            'Silver Medal at XIX KIWIE 2026 (Seoul, South Korea)',
            'Focus on R&D, secure AI, and international grad research',
          ],
        },
      ],
      hobbies: [
        { name: 'Surf & Boxing', tag: 'Tactics & Focus', description: 'Mental agility, adaptability, and composure under pressure.' },
        { name: 'Music (Piano)', tag: 'Precision', description: 'Attention to detail, discipline, and logical structure.' },
        { name: 'Strategic Reading', tag: 'Growth', description: 'Systems architecture, progress philosophy, and deep focus.' },
      ],
      softEyebrow: 'Soft Skills & Volunteering',
      softPrefix: 'Leadership, judgment &',
      softSticker: 'execution.',
      softReflection:
        'Engineering scales when anchored in human purpose: from leading freshman development in LEAD UPCH volunteering to coordinating multidisciplinary teams and communicating complex security findings clearly.',
      softPillars: [
        {
          name: 'Volunteering & Leadership (LEAD UPCH)',
          detail: 'Professional Development Lead: holistic freshman workshops and mentoring 3 students on their first scientific paper.',
        },
        {
          name: 'Multidisciplinary Teamwork',
          detail: 'Bridging software, electronics, medicine, and law across high-impact applied projects.',
        },
        {
          name: 'Technical Communication',
          detail: 'Speaker at UNICTEC UNI, IX Raspberry Jam ESAN, and clear executive security reporting.',
        },
        {
          name: 'Time Management',
          detail: 'Balancing coursework, L.I.A. research lab, LEAD UPCH volunteering, and competitive hackathons.',
        },
      ],
      starLabels: { challenge: 'Challenge', action: 'Action', result: 'Result' },
      starCases: [
        {
          label: 'LEAD UPCH · Volunteering, Leadership & Research Mentorship',
          context: 'Professional Development Lead · Student Volunteering',
          situation: 'Incoming university freshmen started without practical guidance in soft skills or early scientific research.',
          action: 'Led workshops on leadership, assertive communication, and teamwork while building methodological and academic writing paths.',
          result: 'Elevated student readiness across the new cohort and successfully guided 3 students in drafting their first scientific paper.',
        },
        {
          label: 'QUIM DETECT 2 · Multidisciplinary Execution (KIWIE Seoul)',
          context: 'Optical Hardware + Machine Learning under tight deadlines',
          situation: 'Timing mismatches between the physical AS7343 spectral sensor readout and predictive ML pipelines.',
          action: 'Coordinated serial calibration directly with electronics engineers and benchmarked 304 supervised ML models.',
          result: 'Won 2nd Place (Silver Medal) at XIX KIWIE 2026 in Seoul, South Korea.',
        },
        {
          label: 'HINTON GPU Servers · Technical Leadership & Infrastructure (L.I.A.)',
          context: '15 concurrent AI projects on shared Ubuntu GPU servers',
          situation: 'Dependency clashes, port collisions, and VRAM contention across research teams.',
          action: 'Engineered 6 hardened non-root Docker templates and automated Bash network/port allocation.',
          result: '-60% LLM compute overhead and 85% dependency isolation across the lab.',
        },
      ],
    },
    experience: {
      eyebrow: '02 // PROFESSIONAL DEVELOPMENT',
      titlePrefix: 'Research & leadership',
      titleSticker: 'experience.',
      zoomAria: 'Enlarge photo of',
      experiences: [
        {
          period: 'MAY 2026 – PRESENT',
          role: 'R&D Research Member',
          organization: 'Artificial Intelligence Laboratory (L.I.A.) — UPCH',
          bullets: [
            'Benchmarked frontier LLMs (Gemini, Claude, Gemma) for autonomous RAG and Function Calling agents.',
            'Architected Docker environments achieving 85% isolation and secure port/IP routing on Ubuntu/JupyterLab.',
            'Built institutional AI prototypes representing UPCH with >90% verified analytical accuracy.',
          ],
          photoCaption: 'Architecture Whiteboard · L.I.A. UPCH',
        },
        {
          period: 'MAR 2026 – PRESENT',
          role: 'Professional Development Pillar Lead',
          organization: 'LEAD UPCH — Student Leadership Volunteering',
          bullets: [
            'Directed technical and soft-skills workshops for incoming engineering freshmen.',
            'Provided research mentorship guiding 3 students in structuring their first scientific paper.',
          ],
          photoCaption: 'LEAD UPCH · Student Volunteering',
        },
        {
          period: 'NOV 2025 – APR 2026',
          role: 'Research & Infrastructure Rotating Member',
          organization: 'Artificial Intelligence Laboratory (L.I.A.) — UPCH',
          bullets: [
            'Engineered hardened multi-stage Dockerfiles that cut LLM compute overhead by 60%.',
            'Balanced GPU VRAM, CPU, and thread scheduling to sustain 15 concurrent projects on HINTON 1 & 2.',
          ],
          photoCaption: 'HINTON2 Server · Dual RTX A6000',
        },
      ],
      cvEyebrow: 'CURRICULUM VITAE · VERIFIED PDF',
      cvHeading: 'Professional CV & ATS',
      cvPhotoBadge: 'With Portrait · EN PDF',
      openPdf: 'Open PDF',
      downloadPdf: 'Download',
      cvTracks: [
        { id: 'upch-foto', label: 'CV with Photo', roleFocus: 'Formal Resume with Professional Portrait (EN)' },
        { id: 'empresas-grandes', label: 'ATS · Enterprise', roleFocus: 'Generalist · Impact, Leadership & Large-Scale Systems (EN)' },
        { id: 'ia', label: 'ATS · AI & ML', roleFocus: 'AI, LLMs & 3D Vision Intern (EN)' },
        { id: 'software', label: 'ATS · Full-Stack', roleFocus: 'Software Engineering Intern (EN)' },
        { id: 'ciber', label: 'ATS · Security', roleFocus: 'Blue Team / Ethical Hacking Intern (EN)' },
        { id: 'automatizacion', label: 'ATS · Automation', roleFocus: 'DevOps, CI/CD, Scripting & Office Intern (EN)' },
        { id: 'investigacion', label: 'ATS · R&D / Grants', roleFocus: 'Research & International Fellowships (EN)' },
      ],
      linkedinHeadline:
        'Ethical Hacker & Cybersecurity | Pentesting, Linux Hardening, Docker | Computer Engineering @ UPCH | L.I.A.',
      viewLinkedin: 'View LinkedIn Profile',
      certsEyebrow: 'CLICKABLE CREDENTIALS & DIGITAL BADGES',
      certsPrefix: 'Verified',
      certsSticker: 'certifications.',
      certTabs: { all: 'All (11)', cyber: 'Cybersecurity', ai: 'AI & Data', pro: 'Remote' },
      viewCert: 'View',
      eventsEyebrow: 'VERIFIED GALLERY · LINKEDIN',
      eventsPrefix: 'Events, contests &',
      eventsSticker: 'talks.',
      eventTabs: { all: 'All (8)', contests: 'Contests', talks: 'Talks', visits: 'Conferences' },
      postLink: 'Post',
      viewOnLinkedin: 'View on LinkedIn',
      events: {
        'unictec-2026': {
          title: 'UNICTEC 2026 · AMPARA 2.0 Speaker',
          typeLabel: 'Talk',
          date: 'Oct 2026',
          highlight: 'UPCH Stand · L.I.A.',
          summary: 'Official presentation of AMPARA 2.0 (anonymous legal RAG triage & national aid map) representing UPCH.',
        },
        'kiwie-2026': {
          title: 'XIX KIWIE 2026 · Silver Medal',
          typeLabel: 'Global Contest',
          date: 'Jul 2026',
          highlight: '2nd Place · INDECOPI Delegation',
          summary: 'International Silver Medal for the portable fruit pesticide optical detector (QUIM DETECT 2).',
        },
        'hackathons-gemma-bioincuba': {
          title: 'Build with Gemma & The Next Craft',
          typeLabel: 'Hackathons',
          date: 'Oct 2026',
          highlight: 'Finalist · 250+ builders',
          summary: 'Back-to-back AI marathons: RutaSegura with Gemma 4 (GDG Lima) and 12h BioIncuba UPCH challenge.',
        },
        'raspberry-jam-esan': {
          title: 'IX Raspberry Jam · Hinton Safe',
          typeLabel: 'Talk',
          date: 'Jun 2026',
          highlight: 'Raspberry Pi 5 Prototype',
          summary: 'First technical talk showcasing a self-hosted PostgreSQL server and Ampara app on Raspberry Pi 5.',
        },
        'kcd-lima-2026': {
          title: 'KCD Lima 2026 · Cloud Native',
          typeLabel: 'Conference',
          date: 'Jul 2026',
          highlight: 'CNCF · Kubernetes & DevSecOps',
          summary: 'Cloud Native, GitOps, and container cybersecurity sessions with international CNCF speakers.',
        },
        'build-with-ai-lima': {
          title: 'Build With AI Open Lima',
          typeLabel: 'AI Conference',
          date: 'May 2026',
          highlight: 'Autonomous Agents & Antigravity',
          summary: 'Deep-dive sessions on agentic AI architectures and modern software engineering workflows.',
        },
        'acelerafest-lindley': {
          title: '#AceleraFest · Lindley Plant',
          typeLabel: 'Tech Visit',
          date: 'Apr 2026',
          highlight: 'Industrial Automation & Networking',
          summary: 'Technical visit to Arca Continental Lindley plant observing large-scale automation and data pipelines.',
        },
        'cybergames-mtpe': {
          title: '#CyberGames Scholarship · Ethical Hacker',
          typeLabel: 'Merit Grant',
          date: 'Jun 2026',
          highlight: '5 Cisco courses in 10 days',
          summary: 'Intensive pentesting, Kali Linux, Red Team, and Blue Team scholarship program.',
        },
      },
      stackEyebrow: 'TECHNICAL STACK',
      stackGroups: ['AI, Vision & Quantum', 'Full-Stack & Data', 'Cybersecurity & Networks', 'DevOps & Hardware', 'Office & Productivity'],
      closeLabel: 'Close',
    },
    projects: {
      eyebrow: '03 // PROJECTS & REPOSITORIES',
      titlePrefix: 'Technical evidence &',
      titleSticker: 'open source.',
      tabs: { all: 'Featured (6)', ai: 'AI & Quantum', health: 'Health & Social', systems: 'HPC & DevSecOps' },
      viewEvidence: 'Inspect Evidence',
      projectWord: 'Project',
      challengeLabel: 'Challenge',
      archLabel: 'Architecture',
      impactLabel: 'Verified Impact',
      moreGithubEyebrow: 'MORE REPOSITORIES ON GITHUB',
      fullCatalogTitle: 'Explore full catalog on GitHub',
      fullCatalogSub: 'Open-source systems, benchmarking suites, hardened Dockerfiles & lab research · github.com/dariohuerta84',
      items: {
        myleento3: {
          subtitle: '3D Spatial Perception, Edge → VLM Gate & Quantum Optimization',
          period: 'Nov 2026',
          categoryLabel: '3D Vision · Quantum',
          metricBadge: '71/71 Pytest · QUBO-MWIS',
          summary:
            'Millimeter-accurate RGB 3D metrology without LiDAR (80k surfels) and 360° registration solved via a Harvard HQI-inspired QUBO-MWIS quantum solver.',
          problem:
            '3D metrology usually demands expensive LiDAR hardware and floods VLMs with redundant frames, raising latency and failing on symmetric objects.',
          architecture:
            'Local GPU MoGe-2 ViT + YOLOE with deterministic physics audit (15-axis SAT collision, GFI) before escalating to Gemini Interactions API (8 tools). Phase 4: QUBO-MWIS quantum solver in React 19 + Three.js + FastAPI.',
          impact: [
            '80,000 2DGS surfels and 9-DOF cuboids calibrated in millimeters (ArUco/ISO).',
            '95% Bootstrap CIs (SEED=42) and 71/71 automated Pytest checks passing.',
          ],
        },
        odysmedic: {
          subtitle: 'Adaptive Clinical Training · BioIncubadora Cayetano',
          period: 'Aug 2026 – Pres.',
          categoryLabel: 'HealthTech · EdTech',
          metricBadge: '82 Pytest · 27 Guides',
          summary:
            'Adaptive medical simulator detecting diagnostic cognitive biases in real time and pacing clinical cases with Ebbinghaus retention curves.',
          problem:
            'Traditional medical quizzes grade only the final answer without diagnosing cognitive traps like premature closure.',
          architecture:
            'React 18 + TypeScript + FastAPI + SQLAlchemy 2.0 + PostgreSQL with RBAC/JWT, OCRI taxonomy over BMC Case Reports, and spaced repetition.',
          impact: [
            'Officially incubated at BioIncubadora Cayetano 2026.',
            '82 automated Pytest suites covering API contracts, security, and DB integrity.',
          ],
        },
        ampara: {
          subtitle: 'Secure Legal RAG & National Aid Geolocation',
          period: 'Jun 2026 – Pres.',
          categoryLabel: 'Social AI · Security',
          metricBadge: '3,000+ Centers · UNICTEC',
          summary:
            'Mobile app and web dashboard for violence prevention featuring confidential RAG legal triage and live maps of police stations, hospitals, and CEM centers.',
          problem:
            'Victims lack immediate anonymous legal guidance and unified live coordinates for verified emergency centers.',
          architecture:
            'React Native (Expo) + FastAPI + PostgreSQL/PostGIS + identity anonymization and Peruvian statutory RAG pipeline.',
          impact: [
            'Official speaker showcase at UNICTEC 2026 (UNI) and IX Raspberry Jam (ESAN).',
            '3,000+ geolocated official aid centers with >90% operational accuracy.',
          ],
          liveOrPostLabel: 'UNICTEC Talk',
        },
        'quim-detect2': {
          subtitle: 'Pesticide Detection via VIS/NIR Optical Spectroscopy',
          period: 'Aug – Dec 2025',
          categoryLabel: 'ML · Optical Hardware',
          metricBadge: 'KIWIE Silver · 304 Models',
          summary:
            'Non-destructive portable device detecting Profenofos pesticide on strawberries in seconds using 350–1000 nm optical signatures.',
          problem:
            'Lab chromatography takes days, costs hundreds per sample, and destroys the tested fruit.',
          architecture:
            'AS7343 multichannel optical sensor + rotary mechatronic stage + SNV/Savitzky-Golay preprocessing + 304 supervised ML models.',
          impact: [
            'Silver Medal (2nd Place) at XIX KIWIE 2026 in Seoul, South Korea.',
            'Real-time accuracy comparable to commercial benchtop spectrometers.',
          ],
          liveOrPostLabel: 'KIWIE Medal',
        },
        rutasegura: {
          subtitle: 'Road Safety AI Agent · Gemma 4 & Function Calling',
          period: 'Jul – Oct 2026',
          categoryLabel: 'LLM Agents · GIS',
          metricBadge: '75,400 ONSV Records',
          summary:
            'Conversational agent querying 75,400 official MTC/SUTRAN crash records in natural language to prioritize high-risk road interventions.',
          problem:
            'Massive scattered crash logs make rapid highway safety auditing slow for municipal planners.',
          architecture:
            'Google Gemma 4 with Function Calling + regulatory MTC RAG + FastAPI/GeoPandas + interactive React 19 & Leaflet GIS viewer.',
          impact: [
            'Finalist at Build with Gemma Hackathon (GDG Lima @ ESAN).',
            'Instant algorithmic risk scoring by corridor segment and time window.',
          ],
        },
        'c8286-hinton': {
          subtitle: 'POSIX/CUDA Parallel Vision & Containerized MLOps',
          period: 'Feb – Nov 2026',
          categoryLabel: 'HPC · DevSecOps',
          metricBadge: '-60% LLM Cost · 15 Pipelines',
          summary:
            'Parallel compute benchmark (POSIX SharedMemory vs MobileNetV2 CUDA/INT8) and hardened Docker infrastructure for lab GPU servers.',
          problem:
            'IPC serialization bottlenecks, CUDA version conflicts, and VRAM saturation across shared research hosts.',
          architecture:
            'POSIX SharedMemory + NVIDIA NVML telemetry + TFLite INT8 + 6 non-root Dockerfile templates automated in Bash/Tmux.',
          impact: [
            '-60% LLM compute overhead and 85% runtime isolation across researchers.',
            '15 concurrent AI pipelines running stably on HINTON 1 & 2.',
          ],
          liveOrPostLabel: 'HINTON Repo',
        },
      },
      moreRepos: {
        AURA: { area: '3D AI · TripoSR + Three.js', description: '3D avatars reconstructed from a single photo with habit gamification.' },
        'Archlinux · Caelestia Shell': { area: 'Linux · Hyprland Multi-GPU', description: 'Reproducible dotfiles for hybrid AMD + RTX workstation on Wayland.' },
        'Proyecto-Calidad': { area: 'Auditing & KPIs', description: 'Document control, audit checklists, and operational quality dashboards.' },
        DeliverySystem: { area: 'Web Logistics', description: 'Order management, courier dispatch, and real-time delivery tracking.' },
      },
    },
    contacts: {
      eyebrow: '04 // ANNEXES — TESTIMONIALS',
      titlePrefix: 'References from mentors &',
      titleSticker: 'teammates.',
      recognitionsEyebrow: 'RECOGNITIONS & HONORS',
      testimonials: {
        'moises-meza': {
          role: 'Professor & Researcher · L.I.A. UPCH',
          quote:
            'Both as a student and as a rotating lab member, he delivered outstanding support in research and project development with sound engineering judgment.',
        },
        'luis-valenzuela': {
          role: 'Teammate · Backend & Security',
          quote:
            'Darío stands out for his backend solidity and his rigor validating vulnerabilities through controlled exploitation tests. He communicates impact clearly and helps the team prioritize fixes.',
        },
        'victor-rivera': {
          role: 'Project Teammate · UPCH',
          quote:
            'I had the chance to work with Darío across several projects; his drive to always deliver the strongest possible version stands out—he is always ready to stay an extra hour polishing the deliverable.',
        },
        'juan-diego': {
          role: 'Engineering Peer · UPCH',
          quote:
            'A responsible, committed, and creative teammate with strong curiosity to learn and collaborate. I highlight his dedication and effort to achieve great outcomes on every project.',
        },
        'tomas-mogollon': {
          role: 'Team Member · UPCH',
          quote:
            'Darío is an excellent teammate. His ability to solve tough problems consistently makes the difference.',
        },
      },
      recognitions: [
        { year: '2026', title: '2nd Place (Silver Medal) — XIX KIWIE', org: 'KIWA / KIPO · INDECOPI & UPCH Delegation (Seoul)' },
        { year: '2026', title: 'Incubated Project — OdysMedic', org: 'BioIncubadora Cayetano 2026 (UPCH)' },
        { year: '2026', title: 'Tech Speaker — UNICTEC (UNI) & IX Raspberry Jam (ESAN)', org: 'Artificial Intelligence Laboratory (L.I.A. UPCH)' },
        { year: '2026', title: 'Finalist — Build with Gemma (GDG Lima) & The Next Craft Hackathon', org: 'ESAN University & BioIncuba UPCH' },
        { year: '2026', title: 'Official #CyberGames_Hacker_Ético Scholarship', org: 'MTPE & Cisco Networking Academy' },
      ],
      directEyebrow: '05 // DIRECT · AVAILABLE 2026',
      directHeading: 'Let’s talk directly.',
      directSub: 'Internships · R&D · Engineering',
      directBio: 'Open to software/AI/security internships, applied research collaborations, and ambitious engineering builds.',
      copiedEmail: 'Email copied',
      formTitle: 'Direct Message',
      nameLabel: 'Name or Organization',
      namePlaceholder: 'e.g. Engineering Team',
      emailLabel: 'Your Email',
      emailPlaceholder: 'you@company.com',
      msgLabel: 'Message',
      msgPlaceholder: 'Tell me about the role, research project, or collaboration...',
      sendBtn: 'Send Message',
      sendingBtn: 'Sending...',
      sentSuccess: 'Message delivered directly to Matias Darío. Thank you for reaching out!',
      sentError: 'Could not reach the mail relay. Please use direct email:',
      fallbackMailto: 'Open email client',
      draftReady: 'Draft opened in your email client.',
      mailSubjectPrefix: 'Contact from Something About — ',
      mailGreeting: 'Hi Matias Darío,',
      mailRegards: 'Best regards,',
    },
  },

  // =========================================================================
  // FRANÇAIS (FRENCH)
  // =========================================================================
  fr: {
    nav: {
      searchLabel: 'chercher',
      searchPlaceholder: 'Aller à une section, projet (MyLeenTo3, OdysMedic...) ou CV...',
      noResults: 'Aucun résultat pour',
      sectionTag: 'SECTION',
      cvActionTitle: 'Télécharger le CV avec Photo (FR · PDF)',
      cvActionSub: 'CV formel UPCH avec photo · 2 pages',
      themeToLight: 'Passer en mode clair',
      themeToDark: 'Passer en mode sombre',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
      langLabel: 'Choisir la langue',
      hints: {
        home: 'Accueil & Badge Interactif',
        me: 'Profil, Parcours & LEAD UPCH',
        experience: 'Labo L.I.A., CV, Certificats & Événements',
        projects: '6 Projets & Dépôts GitHub',
        contacts: 'Témoignages & Distinctions',
        direct: 'Contact Direct & E-mail',
      },
    },
    hero: {
      universityLine: 'UPCH · GÉNIE INFORMATIQUE',
      positioningLine: 'Génie Informatique @ UPCH · Chercheur en IA Appliquée, Cybersécurité & Vision 3D',
      awardChip: 'L.I.A. UPCH · ARGENT KIWIE',
      liveChip: 'OUVERT 2026',
      cvBtn: 'CV avec Photo',
      projectsBtn: 'Projets',
      badgeTooltip: 'Glissez librement, inclinez avec le curseur ou double-cliquez pour tourner à 360°',
      menu: {
        me: {
          tag: 'Profil & Plan',
          slogan: 'Identité, approche et évolution par phases',
          subline: 'Des fondamentaux logiciels vers la cybersécurité et l’optimisation quantique appliquée à l’UPCH.',
          portraitAlt: 'Matias Darío — expression calme et assurée pour À propos',
        },
        experience: {
          tag: 'CV · Certs · Événements',
          slogan: 'L.I.A. UPCH · 11 Certifications · 8 Événements',
          subline: 'Recherche en IA, pipelines Docker sécurisés (-60% coût LLM), badges Cisco Credly et conférences.',
          portraitAlt: 'Matias Darío — expression analytique pour Expérience et Cybersécurité',
        },
        projects: {
          tag: 'Preuves & GitHub',
          slogan: 'IA, Vision 3D, Sécurité & Quantique QUBO',
          subline: 'MyLeenTo3, OdysMedic, AMPARA 2.0, QUIM-DETECT 2 (Argent KIWIE Séoul), RutaSegura & HPC HINTON.',
          portraitAlt: 'Matias Darío — expression concentrée de bâtisseur pour Projets',
        },
        contacts: {
          tag: 'Témoignages',
          slogan: 'Recommandé par des mentors et coéquipiers',
          subline: 'Références réelles de recherche au L.I.A. UPCH, développement backend, sécurité et projets d’équipe.',
          portraitAlt: 'Matias Darío — expression souriante et chaleureuse pour Témoignages',
        },
        direct: {
          tag: 'Message Direct',
          slogan: 'Parlons directement — Stages & R&D 2026',
          subline: 'Contact immédiat par e-mail, LinkedIn, GitHub ou téléchargement direct de mon CV PDF.',
          portraitAlt: 'Matias Darío — expression curieuse pour Contact Direct',
        },
      },
    },
    me: {
      eyebrow: '01 // À PROPOS DE MOI',
      titlePrefix: 'Profil professionnel &',
      titleSticker: 'rigueur technique.',
      photoCaption: 'PROFIL PROFESSIONNEL · UPCH',
      whoTitle: 'Qui Je Suis',
      whoText:
        'Je suis étudiant en 8e semestre de Génie Informatique à l’UPCH (Lima, Pérou). Je mène des recherches au Laboratoire d’Intelligence Artificielle (L.I.A.) et je dirige le pilier Développement Professionnel à LEAD UPCH.',
      approachTitle: 'Mon Approche',
      approachText:
        'Je conçois des logiciels vérifiables, des conteneurs durcis et des modèles IA/quantiques reproductibles en associant leadership, communication efficace, travail d’équipe, adaptabilité, résilience et éthique.',
      facts: [
        { label: 'Nom Complet', value: 'Matias Darío Huerta Cruz' },
        { label: 'Université', value: 'UPCH — Faculté des Sciences et d’Ingénierie' },
        { label: 'Formation', value: 'Génie Informatique · 8e Semestre' },
        { label: 'Langues', value: 'Espagnol (Natif) · Anglais (Avancé)' },
      ],
      careerEyebrow: 'Plan de Carrière · Évolution par Phases',
      careerPrefix: 'Bases → Cybersécurité →',
      careerSticker: 'IA & Quantique.',
      prevPhase: 'Phase précédente',
      nextPhase: 'Phase suivante',
      phaseWord: 'PHASE',
      milestonesLabel: 'Jalons clés',
      careerPlan: [
        {
          phaseLabel: 'PHASE 01 · BASES',
          period: '2023 – 2025',
          title: 'Fondamentaux & Génie Logiciel',
          focus: 'Programmation · Architecture · Linux',
          description:
            'Bases solides en algorithmes, structures de données, développement Full-Stack (Python, TypeScript, React, FastAPI, PostgreSQL) et maîtrise de Linux, Git et Docker.',
          milestones: [
            'Bases solides en programmation et architecture propre',
            'Environnements reproductibles Linux + Docker',
            'Suites automatisées Pytest (71–82 tests validés)',
          ],
        },
        {
          phaseLabel: 'PHASE 02 · SÉCURITÉ',
          period: '2025 – 2026',
          title: 'Cybersécurité Défensive & Offensive',
          focus: 'Ethical Hacking · Réseaux · Hardening',
          description:
            'Tests d’intrusion contrôlés, analyse de vulnérabilités, défense réseau, CTF et durcissement de serveurs Linux et conteneurs.',
          milestones: [
            '7 certifications officielles Cisco Networking Academy',
            'Bourse MTPE #CyberGames (5 cours en 10 jours)',
            'Durcissement des serveurs HINTON (-60% coût LLM)',
          ],
        },
        {
          phaseLabel: 'PHASE 03 · FRONTIÈRE',
          period: '2026 – Futur',
          title: 'IA & Informatique Quantique Appliquée',
          focus: 'Vision 3D · Agents IA · QUBO-MWIS',
          description:
            'Convergence entre IA multimodale et optimisation combinatoire quantique dans des projets comme MyLeenTo3 (solveur QUBO-MWIS inspiré de Harvard HQI).',
          milestones: [
            'MyLeenTo3 : perception 3D + recalage quantique 360°',
            'Médaille d’Argent au XIX KIWIE 2026 (Séoul)',
            'Cap sur la R&D, l’IA sécurisée et la recherche internationale',
          ],
        },
      ],
      hobbies: [
        { name: 'Surf & Boxe', tag: 'Tactique & Calme', description: 'Agilité mentale, adaptabilité et sang-froid sous pression.' },
        { name: 'Musique (Piano)', tag: 'Précision', description: 'Sens du détail, constance et structure logique.' },
        { name: 'Lecture Stratégique', tag: 'Progression', description: 'Architecture système, philosophie du progrès et concentration.' },
      ],
      softEyebrow: 'Compétences Humaines & Bénévolat',
      softPrefix: 'Leadership, jugement &',
      softSticker: 'exécution.',
      softReflection:
        'La technique passe à l’échelle lorsqu’elle s’appuie sur un sens humain : de mon bénévolat à LEAD UPCH pour former les nouveaux étudiants jusqu’à la coordination d’équipes pluridisciplinaires.',
      softPillars: [
        {
          name: 'Bénévolat & Leadership (LEAD UPCH)',
          detail: 'Responsable Développement Professionnel : ateliers pour nouveaux étudiants et mentorat de 3 articles scientifiques.',
        },
        {
          name: 'Travail Multidisciplinaire',
          detail: 'Passerelle entre informatique, électronique, médecine et droit sur des projets concrets.',
        },
        {
          name: 'Communication Technique',
          detail: 'Intervenant à UNICTEC UNI, IX Raspberry Jam ESAN et rapports clairs de sécurité.',
        },
        {
          name: 'Gestion du Temps',
          detail: 'Équilibre rigoureux entre études, laboratoire L.I.A., bénévolat LEAD UPCH et hackathons.',
        },
      ],
      starLabels: { challenge: 'Défi', action: 'Action', result: 'Résultat' },
      starCases: [
        {
          label: 'LEAD UPCH · Bénévolat, Leadership & Mentorat Scientifique',
          context: 'Responsable Développement Professionnel · Bénévolat Étudiant',
          situation: 'Les nouveaux étudiants entraient à l’université sans accompagnement pratique en soft skills ni initiation à la recherche.',
          action: 'Direction d’ateliers en leadership, communication et travail d’équipe, avec parcours de rédaction académique.',
          result: 'Renforcement de la préparation étudiante et accompagnement réussi de 3 étudiants dans leur premier article scientifique.',
        },
        {
          label: 'QUIM DETECT 2 · Travail Multidisciplinaire (KIWIE Séoul)',
          context: 'Matériel optique + Machine Learning sous pression',
          situation: 'Décalages entre la capture physique du capteur AS7343 et les modèles prédictifs.',
          action: 'Calibration série coordonnée avec l’électronique et évaluation de 304 modèles ML supervisés.',
          result: 'Médaille d’Argent (2e place) au XIX KIWIE 2026 en Corée du Sud.',
        },
        {
          label: 'Serveurs HINTON · Leadership Technique & Infrastructure (L.I.A.)',
          context: '15 projets simultanés sur serveurs GPU Ubuntu',
          situation: 'Conflits de dépendances, collisions de ports et saturation VRAM entre équipes.',
          action: 'Création de 6 modèles Docker durcis et automatisation réseau/ports en Bash.',
          result: '-60% de coût de calcul LLM et 85% d’isolation des dépendances.',
        },
      ],
    },
    experience: {
      eyebrow: '02 // DÉVELOPPEMENT PROFESSIONNEL',
      titlePrefix: 'Expérience en recherche &',
      titleSticker: 'leadership.',
      zoomAria: 'Agrandir la photo de',
      experiences: [
        {
          period: 'MAI 2026 – PRÉSENT',
          role: 'Membre Recherche & Développement',
          organization: 'Laboratoire d’Intelligence Artificielle (L.I.A.) — UPCH',
          bullets: [
            'Benchmarks de LLMs de pointe (Gemini, Claude, Gemma) pour agents RAG et Function Calling.',
            'Architectures Docker offrant 85% d’isolation et routage sécurisé ports/IPs sous Ubuntu/JupyterLab.',
            'Prototypes IA représentant l’UPCH avec >90% de précision analytique vérifiée.',
          ],
          photoCaption: 'Tableau d’Architecture · L.I.A. UPCH',
        },
        {
          period: 'MARS 2026 – PRÉSENT',
          role: 'Responsable du Pilier Développement Professionnel',
          organization: 'LEAD UPCH — Bénévolat de Leadership Étudiant',
          bullets: [
            'Ateliers techniques et soft skills pour les nouveaux étudiants de la faculté.',
            'Mentorat méthodologique guidant 3 étudiants dans leur premier article scientifique.',
          ],
          photoCaption: 'LEAD UPCH · Bénévolat Étudiant',
        },
        {
          period: 'NOV 2025 – AVR 2026',
          role: 'Membre Rotatif Recherche & Infrastructure',
          organization: 'Laboratoire d’Intelligence Artificielle (L.I.A.) — UPCH',
          bullets: [
            'Dockerfiles durcis réduisant de 60% les coûts de calcul des pipelines LLM.',
            'Équilibrage VRAM, CPU et threads soutenant 15 projets simultanés sur HINTON 1 & 2.',
          ],
          photoCaption: 'Serveur HINTON2 · Dual RTX A6000',
        },
      ],
      cvEyebrow: 'CURRICULUM VITAE · PDF VÉRIFIÉ',
      cvHeading: 'CV Professionnel & ATS',
      cvPhotoBadge: 'Avec Photo · PDF FR',
      openPdf: 'Ouvrir PDF',
      downloadPdf: 'Télécharger',
      cvTracks: [
        { id: 'upch-foto', label: 'CV avec Photo', roleFocus: 'CV Formel avec Portrait Professionnel (FR)' },
        { id: 'empresas-grandes', label: 'ATS · Grandes Entr.', roleFocus: 'Généraliste · Impact, Leadership & Échelle (FR)' },
        { id: 'ia', label: 'ATS · IA & ML', roleFocus: 'Stagiaire IA, LLMs & Vision 3D (FR)' },
        { id: 'software', label: 'ATS · Full-Stack', roleFocus: 'Stagiaire Génie Logiciel (FR)' },
        { id: 'ciber', label: 'ATS · Sécurité', roleFocus: 'Stagiaire Blue Team / Ethical Hacking (FR)' },
        { id: 'automatizacion', label: 'ATS · Automatisation', roleFocus: 'Stagiaire DevOps, CI/CD & Bureautique (FR)' },
        { id: 'investigacion', label: 'ATS · R&D / Bourses', roleFocus: 'Recherche & Stages Internationaux (FR)' },
      ],
      linkedinHeadline:
        'Ethical Hacker & Cybersécurité | Pentesting, Linux Hardening, Docker | Génie Informatique @ UPCH | L.I.A.',
      viewLinkedin: 'Voir le profil LinkedIn',
      certsEyebrow: 'CERTIFICATS & BADGES CLIQUABLES',
      certsPrefix: 'Certifications',
      certsSticker: 'vérifiées.',
      certTabs: { all: 'Toutes (11)', cyber: 'Cybersécurité', ai: 'IA & Données', pro: 'Télétravail' },
      viewCert: 'Voir',
      eventsEyebrow: 'GALERIE VÉRIFIÉE · LINKEDIN',
      eventsPrefix: 'Événements, concours &',
      eventsSticker: 'conférences.',
      eventTabs: { all: 'Tous (8)', contests: 'Concours', talks: 'Conférences', visits: 'Visites' },
      postLink: 'Post',
      viewOnLinkedin: 'Voir sur LinkedIn',
      events: {
        'unictec-2026': {
          title: 'UNICTEC 2026 · Intervenant AMPARA 2.0',
          typeLabel: 'Conférence',
          date: 'Oct 2026',
          highlight: 'Stand UPCH · L.I.A.',
          summary: 'Présentation officielle d’AMPARA 2.0 (triage juridique anonyme RAG & carte nationale) pour l’UPCH.',
        },
        'kiwie-2026': {
          title: 'XIX KIWIE 2026 · Médaille d’Argent',
          typeLabel: 'Concours Mondial',
          date: 'Juil 2026',
          highlight: '2e Place · Délégation INDECOPI',
          summary: 'Argent international pour le détecteur optique portable de pesticides sur fruits (QUIM DETECT 2).',
        },
        'hackathons-gemma-bioincuba': {
          title: 'Build with Gemma & The Next Craft',
          typeLabel: 'Hackathons',
          date: 'Oct 2026',
          highlight: 'Finaliste · +250 builders',
          summary: 'Double marathon IA : RutaSegura avec Gemma 4 (GDG Lima) et défi 12h à BioIncuba UPCH.',
        },
        'raspberry-jam-esan': {
          title: 'IX Raspberry Jam · Hinton Safe',
          typeLabel: 'Conférence',
          date: 'Juin 2026',
          highlight: 'Prototype Raspberry Pi 5',
          summary: 'Première conférence présentant serveur PostgreSQL et application mobile Ampara sur Raspberry Pi 5.',
        },
        'kcd-lima-2026': {
          title: 'KCD Lima 2026 · Cloud Native',
          typeLabel: 'Conférence',
          date: 'Juil 2026',
          highlight: 'CNCF · Kubernetes & DevSecOps',
          summary: 'Journée Cloud Native, GitOps et cybersécurité avec des intervenants internationaux CNCF.',
        },
        'build-with-ai-lima': {
          title: 'Build With AI Open Lima',
          typeLabel: 'Conférence IA',
          date: 'Mai 2026',
          highlight: 'Agents Autonomes & Antigravity',
          summary: 'Sessions techniques sur les architectures d’agents IA et les flux modernes de développement.',
        },
        'acelerafest-lindley': {
          title: '#AceleraFest · Usine Lindley',
          typeLabel: 'Visite Technique',
          date: 'Avr 2026',
          highlight: 'Automatisation industrielle',
          summary: 'Visite technique d’usine observant l’automatisation industrielle à grande échelle et les flux de données.',
        },
        'cybergames-mtpe': {
          title: 'Bourse #CyberGames · Ethical Hacker',
          typeLabel: 'Bourse & Mérite',
          date: 'Juin 2026',
          highlight: '5 cours Cisco en 10 jours',
          summary: 'Programme intensif de pentesting, Kali Linux, Red Team et Blue Team.',
        },
      },
      stackEyebrow: 'STACK TECHNIQUE',
      stackGroups: ['IA, Vision & Quantique', 'Full-Stack & Données', 'Cybersécurité & Réseaux', 'DevOps & Matériel', 'Bureautique & Productivité'],
      closeLabel: 'Fermer',
    },
    projects: {
      eyebrow: '03 // PROJETS & DÉPÔTS',
      titlePrefix: 'Preuves techniques &',
      titleSticker: 'open source.',
      tabs: { all: 'Phares (6)', ai: 'IA & Quantique', health: 'Santé & Social', systems: 'HPC & DevSecOps' },
      viewEvidence: 'Voir Preuve',
      projectWord: 'Projet',
      challengeLabel: 'Défi',
      archLabel: 'Architecture',
      impactLabel: 'Impact Vérifié',
      moreGithubEyebrow: 'PLUS DE DÉPÔTS SUR GITHUB',
      fullCatalogTitle: 'Explorer le catalogue complet sur GitHub',
      fullCatalogSub: 'Projets open source, benchmarks, Dockerfiles durcis et recherche · github.com/dariohuerta84',
      items: {
        myleento3: {
          subtitle: 'Perception 3D, Passerelle Edge → VLM & Optimisation Quantique',
          period: 'Nov 2026',
          categoryLabel: 'Vision 3D · Quantique',
          metricBadge: '71/71 Pytest · QUBO-MWIS',
          summary:
            'Métrologie 3D millimétrique par caméra RGB sans LiDAR (80k surfels) et recalage 360° via solveur quantique QUBO-MWIS inspiré de Harvard HQI.',
          problem:
            'La métrologie 3D exige souvent des LiDAR coûteux et surcharge les VLMs avec des images redondantes.',
          architecture:
            'MoGe-2 ViT + YOLOE sur GPU local avec audit physique déterministe (SAT 15-axes, GFI) avant Gemini Interactions API (8 outils). Phase 4 : solveur quantique QUBO-MWIS en React 19 + Three.js + FastAPI.',
          impact: [
            '80 000 surfels 2DGS et cuboïdes 9-DOF calibrés au millimètre (ArUco/ISO).',
            'Bootstrap 95% (SEED=42) et 71/71 tests automatisés Pytest réussis.',
          ],
        },
        odysmedic: {
          subtitle: 'Entraînement Clinique Adaptatif · BioIncubadora Cayetano',
          period: 'Août 2026 – Prés.',
          categoryLabel: 'HealthTech · EdTech',
          metricBadge: '82 Pytest · 27 Guides',
          summary:
            'Simulateur médical adaptatif détectant les biais cognitifs en temps réel et modulant les cas cliniques via les courbes d’Ebbinghaus.',
          problem:
            'L’évaluation médicale classique ne mesure que la réponse finale sans diagnostiquer les biais cognitifs.',
          architecture:
            'React 18 + TypeScript + FastAPI + SQLAlchemy 2.0 + PostgreSQL avec RBAC/JWT, taxonomie OCRI et répétition espacée.',
          impact: [
            'Incubé officiellement à BioIncubadora Cayetano 2026.',
            '82 tests automatisés Pytest couvrant API, sécurité et intégrité.',
          ],
        },
        ampara: {
          subtitle: 'RAG Juridique Sécurisé & Géolocalisation Nationale',
          period: 'Juin 2026 – Prés.',
          categoryLabel: 'IA Sociale · Sécurité',
          metricBadge: '3 000+ Centres · UNICTEC',
          summary:
            'App mobile et tableau de bord contre la violence avec triage juridique anonyme RAG et carte en direct des commissariats, hôpitaux et CEMs.',
          problem:
            'Manque d’orientation juridique anonyme immédiate et données dispersées des centres d’aide.',
          architecture:
            'React Native (Expo) + FastAPI + PostgreSQL/PostGIS + anonymisation et pipeline RAG juridique péruvien.',
          impact: [
            'Présentation officielle à UNICTEC 2026 (UNI) et IX Raspberry Jam (ESAN).',
            '3 000+ centres géoréférencés avec >90% de précision opérationnelle.',
          ],
          liveOrPostLabel: 'Conférence UNICTEC',
        },
        'quim-detect2': {
          subtitle: 'Détection de Pesticides par Spectroscopie VIS/NIR',
          period: 'Août – Déc 2025',
          categoryLabel: 'ML · Optique',
          metricBadge: 'Argent KIWIE · 304 Modèles',
          summary:
            'Appareil portable non destructif détectant le pesticide Profenofos sur les fraises en quelques secondes via signatures optiques 350–1000 nm.',
          problem:
            'La chromatographie en laboratoire prend plusieurs jours et détruit le fruit analysé.',
          architecture:
            'Capteur optique multicanal AS7343 + plateau rotatif mécatronique + SNV/Savitzky-Golay + 304 modèles ML supervisés.',
          impact: [
            'Médaille d’Argent (2e place) au XIX KIWIE 2026 (Séoul, Corée du Sud).',
            'Précision temps réel comparable aux spectromètres commerciaux.',
          ],
          liveOrPostLabel: 'Médaille KIWIE',
        },
        rutasegura: {
          subtitle: 'Agent de Sécurité Routière · Gemma 4 & Function Calling',
          period: 'Juil – Oct 2026',
          categoryLabel: 'Agents LLM · SIG',
          metricBadge: '75 400 Dossiers ONSV',
          summary:
            'Agent conversationnel interrogeant 75 400 dossiers d’accidents MTC/SUTRAN en langage naturel pour prioriser les infrastructures critiques.',
          problem:
            'Volume massif de données dispersées freinant les décisions rapides de sécurité routière.',
          architecture:
            'Google Gemma 4 avec Function Calling + RAG réglementaire MTC + FastAPI/GeoPandas + carte interactive React 19 & Leaflet.',
          impact: [
            'Finaliste au Hackathon Build with Gemma (GDG Lima @ ESAN).',
            'Score algorithmique instantané de dangerosité par tronçon et horaire.',
          ],
        },
        'c8286-hinton': {
          subtitle: 'Vision Parallèle POSIX/CUDA & MLOps Conteneurisé',
          period: 'Fév – Nov 2026',
          categoryLabel: 'HPC · DevSecOps',
          metricBadge: '-60% Coût LLM · 15 Pipelines',
          summary:
            'Benchmark de calcul parallèle (POSIX SharedMemory vs MobileNetV2 CUDA/INT8) et infrastructure Docker durcie pour serveurs GPU.',
          problem:
            'Surcharge de sérialisation IPC, conflits CUDA et saturation VRAM sur serveurs partagés.',
          architecture:
            'POSIX SharedMemory + télémétrie NVIDIA NVML + TFLite INT8 + 6 modèles Dockerfile non-root automatisés en Bash/Tmux.',
          impact: [
            '-60% de coût de calcul LLM et 85% d’isolation entre chercheurs.',
            '15 pipelines IA stables en parallèle sur HINTON 1 & 2.',
          ],
          liveOrPostLabel: 'Dépôt HINTON',
        },
      },
      moreRepos: {
        AURA: { area: 'IA 3D · TripoSR + Three.js', description: 'Avatars 3D générés à partir d’une photo avec gamification d’habitudes.' },
        'Archlinux · Caelestia Shell': { area: 'Linux · Hyprland Multi-GPU', description: 'Dotfiles reproductibles pour station hybride AMD + RTX sous Wayland.' },
        'Proyecto-Calidad': { area: 'Audit & KPIs', description: 'Contrôle documentaire, grilles d’audit et indicateurs opérationnels.' },
        DeliverySystem: { area: 'Logistique Web', description: 'Gestion des commandes, livreurs et traçabilité en temps réel.' },
      },
    },
    contacts: {
      eyebrow: '04 // ANNEXES — TÉMOIGNAGES',
      titlePrefix: 'Références de mentors &',
      titleSticker: 'coéquipiers.',
      recognitionsEyebrow: 'DISTINCTIONS & PRIX',
      testimonials: {
        'moises-meza': {
          role: 'Professeur & Chercheur · L.I.A. UPCH',
          quote:
            'Tant comme étudiant que comme membre rotatif, il a apporté un soutien remarquable en recherche et en développement de projets avec un jugement technique optimal.',
        },
        'luis-valenzuela': {
          role: 'Coéquipier · Backend & Sécurité',
          quote:
            'Darío se distingue par sa solidité en backend et sa rigueur dans la validation de vulnérabilités via des tests contrôlés. Il communique clairement l’impact et aide à prioriser les correctifs.',
        },
        'victor-rivera': {
          role: 'Coéquipier de Projets · UPCH',
          quote:
            'J’ai travaillé avec Darío sur plusieurs projets ; sa volonté d’obtenir la meilleure version possible est remarquable, toujours prêt à consacrer une heure de plus pour parfaire le livrable.',
        },
        'juan-diego': {
          role: 'Camarade de Promotion · UPCH',
          quote:
            'Un coéquipier responsable, engagé et créatif, toujours prêt à apprendre et à collaborer pour obtenir d’excellents résultats sur chaque projet.',
        },
        'tomas-mogollon': {
          role: 'Coéquipier · UPCH',
          quote:
            'Darío est un excellent coéquipier. Sa capacité à résoudre des problèmes complexes fait toujours la différence.',
        },
      },
      recognitions: [
        { year: '2026', title: '2e Place (Médaille d’Argent) — XIX KIWIE', org: 'KIWA / KIPO · Délégation INDECOPI & UPCH (Séoul)' },
        { year: '2026', title: 'Projet Incubé — OdysMedic', org: 'BioIncubadora Cayetano 2026 (UPCH)' },
        { year: '2026', title: 'Intervenant Tech — UNICTEC (UNI) & IX Raspberry Jam (ESAN)', org: 'Laboratoire d’IA (L.I.A. UPCH)' },
        { year: '2026', title: 'Finaliste — Build with Gemma (GDG Lima) & The Next Craft', org: 'Université ESAN & BioIncuba UPCH' },
        { year: '2026', title: 'Bourse Officielle #CyberGames_Hacker_Ético', org: 'MTPE & Cisco Networking Academy' },
      ],
      directEyebrow: '05 // DIRECT · DISPONIBLE 2026',
      directHeading: 'Parlons directement.',
      directSub: 'Stages · R&D · Ingénierie',
      directBio: 'Disponible pour des stages en génie logiciel/IA/sécurité, des collaborations de recherche et des projets ambitieux.',
      copiedEmail: 'E-mail copié',
      formTitle: 'Message Direct',
      nameLabel: 'Nom ou Organisation',
      namePlaceholder: 'Ex. Équipe Ingénierie',
      emailLabel: 'Votre E-mail',
      emailPlaceholder: 'vous@entreprise.com',
      msgLabel: 'Message',
      msgPlaceholder: 'Parlez-moi de votre projet, opportunité ou collaboration...',
      sendBtn: 'Envoyer le Message',
      sendingBtn: 'Envoi en cours...',
      sentSuccess: 'Message envoyé directement à Matias Darío. Merci pour votre contact !',
      sentError: 'Impossible de joindre le relais mail. Utilisez le lien direct :',
      fallbackMailto: 'Ouvrir le client mail',
      draftReady: 'Brouillon prêt dans votre client mail.',
      mailSubjectPrefix: 'Contact depuis Something About — ',
      mailGreeting: 'Bonjour Matias Darío,',
      mailRegards: 'Cordialement,',
    },
  },

  // =========================================================================
  // PORTUGUÊS (PORTUGUESE)
  // =========================================================================
  pt: {
    nav: {
      searchLabel: 'buscar',
      searchPlaceholder: 'Ir para seção, projeto (MyLeenTo3, OdysMedic...) ou CV...',
      noResults: 'Sem resultados para',
      sectionTag: 'SEÇÃO',
      cvActionTitle: 'Baixar CV com Foto (PT · PDF)',
      cvActionSub: 'Currículo formal UPCH com foto · 2 páginas',
      themeToLight: 'Mudar para modo claro',
      themeToDark: 'Mudar para modo escuro',
      openMenu: 'Abrir menu',
      closeMenu: 'Fechar menu',
      langLabel: 'Selecionar idioma',
      hints: {
        home: 'Início & Crachá Interativo',
        me: 'Perfil, Plano de Carreira & LEAD UPCH',
        experience: 'Lab L.I.A., CV, Certificados & Eventos',
        projects: '6 Projetos & Repositórios GitHub',
        contacts: 'Depoimentos & Reconhecimentos',
        direct: 'Contato Direto & E-mail',
      },
    },
    hero: {
      universityLine: 'UPCH · ENGENHARIA INFORMÁTICA',
      positioningLine: 'Engenharia Informática @ UPCH · Pesquisador em IA Aplicada, Cibersegurança & Visão 3D',
      awardChip: 'L.I.A. UPCH · PRATA KIWIE',
      liveChip: 'DISPONÍVEL 2026',
      cvBtn: 'CV com Foto',
      projectsBtn: 'Projetos',
      badgeTooltip: 'Arraste livremente, incline com o cursor ou dê duplo clique para girar 360°',
      menu: {
        me: {
          tag: 'Perfil & Plano',
          slogan: 'Identidade, visão e evolução por fases',
          subline: 'Dos fundamentos de engenharia de software à cibersegurança e otimização quântica aplicada na UPCH.',
          portraitAlt: 'Matias Darío — expressão serena e confiante para Sobre Mim',
        },
        experience: {
          tag: 'CV · Certs · Eventos',
          slogan: 'L.I.A. UPCH · 11 Certificações · 8 Eventos',
          subline: 'Pesquisa em IA, pipelines Docker seguros (-60% custo LLM), credenciais Cisco Credly e palestras.',
          portraitAlt: 'Matias Darío — expressão analítica para Experiência e Cibersegurança',
        },
        projects: {
          tag: 'Evidências & GitHub',
          slogan: 'IA, Visão 3D, Segurança & Quântica QUBO',
          subline: 'MyLeenTo3, OdysMedic, AMPARA 2.0, QUIM-DETECT 2 (Prata KIWIE Seul), RutaSegura & HPC HINTON.',
          portraitAlt: 'Matias Darío — expressão focada de criador para Projetos',
        },
        contacts: {
          tag: 'Depoimentos',
          slogan: 'Recomendações de mentores e colegas de equipe',
          subline: 'Referências reais de pesquisa no L.I.A. UPCH, desenvolvimento backend, segurança e projetos.',
          portraitAlt: 'Matias Darío — expressão amigável e sorridente para Depoimentos',
        },
        direct: {
          tag: 'Mensagem Direta',
          slogan: 'Vamos conversar — Estágios & P&D 2026',
          subline: 'Contato imediato por e-mail, LinkedIn, GitHub ou download direto do meu CV com foto.',
          portraitAlt: 'Matias Darío — expressão direta e curiosa para Contato Direto',
        },
      },
    },
    me: {
      eyebrow: '01 // SOBRE MIM',
      titlePrefix: 'Perfil profissional &',
      titleSticker: 'rigor técnico.',
      photoCaption: 'PERFIL PROFISSIONAL · UPCH',
      whoTitle: 'Quem Sou',
      whoText:
        'Sou estudante do 8º ciclo de Engenharia Informática na UPCH (Lima, Peru). Pesquiso no Laboratório de Inteligência Artificial (L.I.A.) e lidero o pilar de Desenvolvimento Profissional no voluntariado LEAD UPCH.',
      approachTitle: 'Minha Abordagem',
      approachText:
        'Construo software verificável, contêineres blindados e modelos reproduzíveis de IA e computação quântica, unindo liderança, comunicação eficaz, trabalho em equipe, adaptabilidade, resiliência e ética.',
      facts: [
        { label: 'Nome Completo', value: 'Matias Darío Huerta Cruz' },
        { label: 'Universidade', value: 'UPCH — Faculdade de Ciências e Engenharia' },
        { label: 'Curso', value: 'Engenharia Informática · 8º Ciclo' },
        { label: 'Idiomas', value: 'Espanhol (Nativo) · Inglês (Avançado)' },
      ],
      careerEyebrow: 'Plano de Carreira · Evolução por Fases',
      careerPrefix: 'Bases → Cibersegurança →',
      careerSticker: 'IA & Quântica.',
      prevPhase: 'Fase anterior',
      nextPhase: 'Próxima fase',
      phaseWord: 'FASE',
      milestonesLabel: 'Marcos desta fase',
      careerPlan: [
        {
          phaseLabel: 'FASE 01 · BASES',
          period: '2023 – 2025',
          title: 'Fundamentos & Engenharia de Software',
          focus: 'Programação · Arquitetura · Linux',
          description:
            'Base sólida em algoritmos, estruturas de dados, desenvolvimento Full-Stack (Python, TypeScript, React, FastAPI, PostgreSQL) e domínio de Linux, Git e Docker.',
          milestones: [
            'Bases sólidas em programação e arquitetura limpa',
            'Ambientes reproduzíveis Linux + Docker',
            'Suítes automatizadas em Pytest (71–82 testes)',
          ],
        },
        {
          phaseLabel: 'FASE 02 · SEGURANÇA',
          period: '2025 – 2026',
          title: 'Cibersegurança Defensiva e Ofensiva',
          focus: 'Ethical Hacking · Redes · Hardening',
          description:
            'Pentesting controlado, análise de vulnerabilidades, defesa de redes, resolução de CTFs e hardening de servidores Linux e contêineres.',
          milestones: [
            '7 credenciais oficiais Cisco Networking Academy',
            'Bolsa MTPE #CyberGames (5 cursos em 10 dias)',
            'Hardening nos servidores HINTON (-60% custo LLM)',
          ],
        },
        {
          phaseLabel: 'FASE 03 · FRONTEIRA',
          period: '2026 – Futuro',
          title: 'IA & Computação Quântica Aplicada',
          focus: 'Visão 3D · Agentes IA · QUBO-MWIS',
          description:
            'Integração de IA multimodal e otimização combinatória quântica em projetos como MyLeenTo3 (solver QUBO-MWIS inspirado em Harvard HQI).',
          milestones: [
            'MyLeenTo3: percepção 3D + registro quântico 360°',
            'Medalha de Prata no XIX KIWIE 2026 (Seul)',
            'Foco em P&D, IA segura e pós-graduação internacional',
          ],
        },
      ],
      hobbies: [
        { name: 'Surf & Boxe', tag: 'Tática e Foco', description: 'Agilidade mental, adaptabilidade e calma sob pressão.' },
        { name: 'Música (Piano)', tag: 'Precisão', description: 'Atenção aos detalhes, constância e estrutura lógica.' },
        { name: 'Leitura Estratégica', tag: 'Crescimento', description: 'Arquitetura de sistemas, filosofia do progresso e foco.' },
      ],
      softEyebrow: 'Competências Comportamentais & Voluntariado',
      softPrefix: 'Liderança, critério &',
      softSticker: 'execução.',
      softReflection:
        'A técnica escala quando se apoia em propósito humano: do meu voluntariado no LEAD UPCH formando calouros à coordenação de equipes multidisciplinares comunicando descobertas complexas com clareza.',
      softPillars: [
        {
          name: 'Voluntariado & Liderança (LEAD UPCH)',
          detail: 'Líder de Desenvolvimento Profissional: oficinas para calouros e mentoria em 3 artigos científicos.',
        },
        {
          name: 'Trabalho Multidisciplinar',
          detail: 'Ponte entre computação, eletrônica, medicina e direito em projetos de impacto real.',
        },
        {
          name: 'Comunicação Técnica',
          detail: 'Palestrante no UNICTEC UNI, IX Raspberry Jam ESAN e relatórios executivos de segurança.',
        },
        {
          name: 'Gestão do Tempo',
          detail: 'Equilíbrio eficaz entre graduação, laboratório L.I.A., voluntariado LEAD UPCH e hackathons.',
        },
      ],
      starLabels: { challenge: 'Desafio', action: 'Ação', result: 'Resultado' },
      starCases: [
        {
          label: 'LEAD UPCH · Voluntariado, Liderança e Mentoria Científica',
          context: 'Líder de Desenvolvimento Profissional · Voluntariado Estudantil',
          situation: 'Calouros iniciavam a universidade sem acompanhamento prático em soft skills ou iniciação científica.',
          action: 'Conduzi capacitações em liderança, comunicação e trabalho colaborativo, desenhando trilhas de escrita acadêmica.',
          result: 'Fortaleci a projeção da nova turma e orientei com êxito 3 estudantes na elaboração do seu primeiro artigo científico.',
        },
        {
          label: 'QUIM DETECT 2 · Trabalho Multidisciplinar (KIWIE Seul)',
          context: 'Hardware óptico + Machine Learning sob pressão',
          situation: 'Descompassos entre a captura física do sensor AS7343 e os modelos preditivos.',
          action: 'Coordenei a calibração serial com eletrônica e validei 304 modelos supervisionados de ML.',
          result: 'Medalha de Prata (2º Lugar) no XIX KIWIE 2026 na Coreia do Sul.',
        },
        {
          label: 'Servidores HINTON · Liderança Técnica e Infraestrutura (L.I.A.)',
          context: '15 projetos simultâneos em servidores GPU Ubuntu',
          situation: 'Conflitos de dependências, portas e saturação de VRAM entre equipes.',
          action: 'Criei 6 templates Docker seguros e automação de rede/portas em Bash.',
          result: '-60% de custo computacional LLM e 85% de isolamento de dependências.',
        },
      ],
    },
    experience: {
      eyebrow: '02 // DESENVOLVIMENTO PROFISSIONAL',
      titlePrefix: 'Experiência em pesquisa &',
      titleSticker: 'liderança.',
      zoomAria: 'Ampliar foto de',
      experiences: [
        {
          period: 'MAI 2026 – ATUAL',
          role: 'Membro de Pesquisa & Desenvolvimento',
          organization: 'Laboratório de Inteligência Artificial (L.I.A.) — UPCH',
          bullets: [
            'Benchmarks de LLMs de fronteira (Gemini, Claude, Gemma) para agentes RAG e Function Calling.',
            'Arquiteturas Docker com 85% de isolamento e mapeamento seguro de portas/IPs em Ubuntu/JupyterLab.',
            'Protótipos de IA representando a UPCH com >90% de precisão analítica.',
          ],
          photoCaption: 'Quadro de Arquitetura · L.I.A. UPCH',
        },
        {
          period: 'MAR 2026 – ATUAL',
          role: 'Líder do Pilar de Desenvolvimento Profissional',
          organization: 'LEAD UPCH — Voluntariado de Liderança Estudantil',
          bullets: [
            'Oficinas técnicas e comportamentais para calouros da faculdade.',
            'Mentoria metodológica guiando 3 estudantes no seu primeiro artigo científico.',
          ],
          photoCaption: 'LEAD UPCH · Voluntariado Estudantil',
        },
        {
          period: 'NOV 2025 – ABR 2026',
          role: 'Membro Rotativo de Pesquisa e Infraestrutura',
          organization: 'Laboratório de Inteligência Artificial (L.I.A.) — UPCH',
          bullets: [
            'Dockerfiles blindados que reduziram em 60% os custos computacionais de LLMs.',
            'Balanceamento de VRAM, CPU e threads sustentando 15 projetos simultâneos em HINTON 1 e 2.',
          ],
          photoCaption: 'Servidor HINTON2 · Dual RTX A6000',
        },
      ],
      cvEyebrow: 'CURRÍCULO VITAE · PDF VERIFICADO',
      cvHeading: 'CV Profissional & ATS',
      cvPhotoBadge: 'Com Foto · PDF PT',
      openPdf: 'Abrir PDF',
      downloadPdf: 'Baixar',
      cvTracks: [
        { id: 'upch-foto', label: 'CV com Foto', roleFocus: 'Currículo Formal com Foto Profissional (PT)' },
        { id: 'empresas-grandes', label: 'ATS · Grandes Emp.', roleFocus: 'Generalista · Impacto, Liderança & Escala (PT)' },
        { id: 'ia', label: 'ATS · IA & ML', roleFocus: 'Estagiário em IA, LLMs & Visão 3D (PT)' },
        { id: 'software', label: 'ATS · Full-Stack', roleFocus: 'Estagiário de Engenharia de Software (PT)' },
        { id: 'ciber', label: 'ATS · Segurança', roleFocus: 'Estagiário Blue Team / Ethical Hacking (PT)' },
        { id: 'automatizacion', label: 'ATS · Automação', roleFocus: 'Estagiário DevOps, CI/CD & Office (PT)' },
        { id: 'investigacion', label: 'ATS · P&D / Bolsas', roleFocus: 'Pesquisa & Estágios Internacionais (PT)' },
      ],
      linkedinHeadline:
        'Ethical Hacker & Cibersegurança | Pentesting, Linux Hardening, Docker | Eng. Informática @ UPCH | L.I.A.',
      viewLinkedin: 'Ver Perfil no LinkedIn',
      certsEyebrow: 'CREDENCIAIS & BADGES CLICÁVEIS',
      certsPrefix: 'Certificações',
      certsSticker: 'verificadas.',
      certTabs: { all: 'Todas (11)', cyber: 'Cibersegurança', ai: 'IA & Dados', pro: 'Remoto' },
      viewCert: 'Ver',
      eventsEyebrow: 'GALERIA VERIFICADA · LINKEDIN',
      eventsPrefix: 'Eventos, concursos &',
      eventsSticker: 'palestras.',
      eventTabs: { all: 'Todos (8)', contests: 'Concursos', talks: 'Palestras', visits: 'Conferências' },
      postLink: 'Post',
      viewOnLinkedin: 'Ver no LinkedIn',
      events: {
        'unictec-2026': {
          title: 'UNICTEC 2026 · Palestrante AMPARA 2.0',
          typeLabel: 'Palestra',
          date: 'Out 2026',
          highlight: 'Stand UPCH · L.I.A.',
          summary: 'Apresentação oficial do AMPARA 2.0 (triagem anônima RAG e mapa nacional) representando a UPCH.',
        },
        'kiwie-2026': {
          title: 'XIX KIWIE 2026 · Medalha de Prata',
          typeLabel: 'Concurso Global',
          date: 'Jul 2026',
          highlight: '2º Lugar · Delegação INDECOPI',
          summary: 'Prata internacional com o detector portátil óptico de pesticidas em frutas (QUIM DETECT 2).',
        },
        'hackathons-gemma-bioincuba': {
          title: 'Build with Gemma & The Next Craft',
          typeLabel: 'Hackathons',
          date: 'Out 2026',
          highlight: 'Finalista · +250 builders',
          summary: 'Maratona dupla de IA: RutaSegura com Gemma 4 (GDG Lima) e desafio 12h na BioIncuba UPCH.',
        },
        'raspberry-jam-esan': {
          title: 'IX Raspberry Jam · Hinton Safe',
          typeLabel: 'Palestra',
          date: 'Jun 2026',
          highlight: 'Protótipo Raspberry Pi 5',
          summary: 'Primeira palestra apresentando servidor PostgreSQL e app móvel Ampara em Raspberry Pi 5.',
        },
        'kcd-lima-2026': {
          title: 'KCD Lima 2026 · Cloud Native',
          typeLabel: 'Conferência',
          date: 'Jul 2026',
          highlight: 'CNCF · Kubernetes & DevSecOps',
          summary: 'Jornada de Cloud Native, GitOps e cibersegurança com palestrantes internacionais.',
        },
        'build-with-ai-lima': {
          title: 'Build With AI Open Lima',
          typeLabel: 'Conferência IA',
          date: 'Mai 2026',
          highlight: 'Agentes Autônomos & Antigravity',
          summary: 'Sessões técnicas sobre arquiteturas de agentes de IA e fluxos modernos de engenharia.',
        },
        'acelerafest-lindley': {
          title: '#AceleraFest · Planta Lindley',
          typeLabel: 'Visita Técnica',
          date: 'Abr 2026',
          highlight: 'Automação industrial & Networking',
          summary: 'Visita técnica industrial observando automação em larga escala e fluxos de dados.',
        },
        'cybergames-mtpe': {
          title: 'Bolsa #CyberGames · Ethical Hacker',
          typeLabel: 'Bolsa & Mérito',
          date: 'Jun 2026',
          highlight: '5 cursos Cisco em 10 dias',
          summary: 'Programa intensivo de pentesting, Kali Linux, Red Team e Blue Team.',
        },
      },
      stackEyebrow: 'STACK TÉCNICA',
      stackGroups: ['IA, Visão & Quântica', 'Full-Stack & Dados', 'Cibersegurança & Redes', 'DevOps & Hardware', 'Escritório & Produtividade'],
      closeLabel: 'Fechar',
    },
    projects: {
      eyebrow: '03 // PROJETOS & REPOSITÓRIOS',
      titlePrefix: 'Evidência técnica &',
      titleSticker: 'código aberto.',
      tabs: { all: 'Destaques (6)', ai: 'IA & Quântica', health: 'Saúde & Social', systems: 'HPC & DevSecOps' },
      viewEvidence: 'Ver Evidência',
      projectWord: 'Projeto',
      challengeLabel: 'Desafio',
      archLabel: 'Arquitetura',
      impactLabel: 'Impacto Verificado',
      moreGithubEyebrow: 'MAIS REPOSITÓRIOS NO GITHUB',
      fullCatalogTitle: 'Explorar catálogo completo no GitHub',
      fullCatalogSub: 'Código aberto, scripts de benchmark, Dockerfiles blindados e pesquisa · github.com/dariohuerta84',
      items: {
        myleento3: {
          subtitle: 'Percepção 3D, Porta Edge → VLM & Otimização Quântica',
          period: 'Nov 2026',
          categoryLabel: 'Visão 3D · Quântica',
          metricBadge: '71/71 Pytest · QUBO-MWIS',
          summary:
            'Metrologia 3D milimétrica via câmera RGB sem LiDAR (80k surfels) e registro 360° resolvido com solver quântico QUBO-MWIS inspirado em Harvard HQI.',
          problem:
            'Metrologia 3D costuma exigir LiDAR caro e sobrecarrega VLMs com quadros redundantes.',
          architecture:
            'MoGe-2 ViT + YOLOE em GPU local com auditoria física determinística (SAT 15-eixos, GFI) antes da Gemini Interactions API (8 ferramentas). Fase 4: solver quântico QUBO-MWIS em React 19 + Three.js + FastAPI.',
          impact: [
            '80.000 surfels 2DGS e cuboides 9-DOF calibrados em milímetros (ArUco/ISO).',
            'Bootstrap 95% (SEED=42) e 71/71 testes automatizados no Pytest.',
          ],
        },
        odysmedic: {
          subtitle: 'Treinamento Clínico Adaptativo · BioIncubadora Cayetano',
          period: 'Ago 2026 – Atual',
          categoryLabel: 'HealthTech · EdTech',
          metricBadge: '82 Pytest · 27 Guias',
          summary:
            'Simulador médico adaptativo que detecta vieses cognitivos em tempo real e modula casos clínicos com curvas de retenção de Ebbinghaus.',
          problem:
            'Avaliações médicas tradicionais medem apenas a resposta final sem diagnosticar vieses cognitivos.',
          architecture:
            'React 18 + TypeScript + FastAPI + SQLAlchemy 2.0 + PostgreSQL com RBAC/JWT, taxonomia OCRI e repetição espaçada.',
          impact: [
            'Incubado oficialmente na BioIncubadora Cayetano 2026.',
            '82 testes automatizados no Pytest cobrindo API, segurança e integridade.',
          ],
        },
        ampara: {
          subtitle: 'RAG Jurídico Seguro & Geolocalização Nacional',
          period: 'Jun 2026 – Atual',
          categoryLabel: 'IA Social · Segurança',
          metricBadge: '3.000+ Centros · UNICTEC',
          summary:
            'App móvel e dashboard para prevenção da violência com triagem confidencial RAG e mapa ao vivo de delegacias, hospitais e CEMs.',
          problem:
            'Falta de orientação jurídica anônima imediata e localização dispersa dos centros oficiais de auxílio.',
          architecture:
            'React Native (Expo) + FastAPI + PostgreSQL/PostGIS + anonimização e pipeline RAG jurídico peruano.',
          impact: [
            'Palestra oficial no UNICTEC 2026 (UNI) e IX Raspberry Jam (ESAN).',
            '3.000+ centros georreferenciados com >90% de precisão operacional.',
          ],
          liveOrPostLabel: 'Palestra UNICTEC',
        },
        'quim-detect2': {
          subtitle: 'Detecção de Pesticidas via Espectroscopia VIS/NIR',
          period: 'Ago – Dez 2025',
          categoryLabel: 'ML · Hardware Óptico',
          metricBadge: 'Prata KIWIE · 304 Modelos',
          summary:
            'Dispositivo portátil não destrutivo que detecta o pesticida Profenofos em morangos em segundos por assinaturas ópticas 350–1000 nm.',
          problem:
            'A cromatografia de laboratório leva dias e destrói a fruta analisada.',
          architecture:
            'Sensor óptico multicanal AS7343 + base rotativa mecatrônica + SNV/Savitzky-Golay + 304 modelos supervisionados.',
          impact: [
            'Medalha de Prata (2º Lugar) no XIX KIWIE 2026 (Seul, Coreia do Sul).',
            'Precisão em tempo real comparável a espectrômetros comerciais.',
          ],
          liveOrPostLabel: 'Medalha KIWIE',
        },
        rutasegura: {
          subtitle: 'Agente de Segurança Viária · Gemma 4 & Function Calling',
          period: 'Jul – Out 2026',
          categoryLabel: 'Agentes LLM · GIS',
          metricBadge: '75.400 Registros ONSV',
          summary:
            'Agente conversacional que consulta 75.400 registros viários MTC/SUTRAN em linguagem natural para priorizar infraestrutura crítica.',
          problem:
            'Volume massivo de sinistros históricos dispersos dificulta decisões rápidas de fiscalização.',
          architecture:
            'Google Gemma 4 com Function Calling + RAG normativo MTC + FastAPI/GeoPandas + mapa interativo React 19 & Leaflet.',
          impact: [
            'Finalista no Hackathon Build with Gemma (GDG Lima @ ESAN).',
            'Pontuação algorítmica instantânea de risco por trecho e horário.',
          ],
        },
        'c8286-hinton': {
          subtitle: 'Visão Paralela POSIX/CUDA & MLOps em Contêineres',
          period: 'Fev – Nov 2026',
          categoryLabel: 'HPC · DevSecOps',
          metricBadge: '-60% Custo LLM · 15 Pipelines',
          summary:
            'Benchmark de computação paralela (POSIX SharedMemory vs MobileNetV2 CUDA/INT8) e infraestrutura Docker segura para servidores GPU.',
          problem:
            'Sobrecarga de serialização IPC, conflitos CUDA e saturação de VRAM em servidores compartilhados.',
          architecture:
            'POSIX SharedMemory + telemetria NVIDIA NVML + TFLite INT8 + 6 templates Dockerfile non-root automatizados em Bash/Tmux.',
          impact: [
            '-60% em custos computacionais LLM e 85% de isolamento entre pesquisadores.',
            '15 pipelines de IA operando simultaneamente com estabilidade.',
          ],
          liveOrPostLabel: 'Repo HINTON',
        },
      },
      moreRepos: {
        AURA: { area: 'IA 3D · TripoSR + Three.js', description: 'Avatares 3D gerados a partir de uma foto com gamificação de hábitos.' },
        'Archlinux · Caelestia Shell': { area: 'Linux · Hyprland Multi-GPU', description: 'Dotfiles reproduzíveis para workstation híbrida AMD + RTX em Wayland.' },
        'Proyecto-Calidad': { area: 'Auditoria & KPIs', description: 'Controle documental, checklists de auditoria e indicadores operacionais.' },
        DeliverySystem: { area: 'Logística Web', description: 'Gestão de pedidos, entregadores e rastreabilidade em tempo real.' },
      },
    },
    contacts: {
      eyebrow: '04 // ANEXOS — DEPOIMENTOS',
      titlePrefix: 'Referências de mentores &',
      titleSticker: 'equipe.',
      recognitionsEyebrow: 'RECONHECIMENTOS & PRÊMIOS',
      testimonials: {
        'moises-meza': {
          role: 'Professor & Pesquisador · L.I.A. UPCH',
          quote:
            'Tanto como aluno quanto como membro rotativo, ofereceu grande apoio em pesquisa e desenvolvimento de projetos com ótimo critério técnico.',
        },
        'luis-valenzuela': {
          role: 'Colega · Backend & Segurança',
          quote:
            'Darío se destaca pela solidez em backend e pelo rigor ao validar vulnerabilidades mediante testes controlados. Comunica claramente o impacto e ajuda a priorizar correções.',
        },
        'victor-rivera': {
          role: 'Colega de Projetos · UPCH',
          quote:
            'Trabalhei com Darío em vários projetos e destaco sua disposição para alcançar sempre a melhor versão possível, ficando o tempo extra necessário para aperfeiçoar a entrega.',
        },
        'juan-diego': {
          role: 'Colega de Curso · UPCH',
          quote:
            'Um colega responsável, comprometido e criativo, sempre disposto a aprender e trabalhar em equipe para obter excelentes resultados em cada projeto.',
        },
        'tomas-mogollon': {
          role: 'Colega de Equipe · UPCH',
          quote:
            'Darío é um excelente colega de equipe. Sua capacidade de resolver problemas difíceis sempre faz a diferença.',
        },
      },
      recognitions: [
        { year: '2026', title: '2º Lugar (Medalha de Prata) — XIX KIWIE', org: 'KIWA / KIPO · Delegação INDECOPI & UPCH (Seul)' },
        { year: '2026', title: 'Projeto Incubado — OdysMedic', org: 'BioIncubadora Cayetano 2026 (UPCH)' },
        { year: '2026', title: 'Palestrante Tech — UNICTEC (UNI) & IX Raspberry Jam (ESAN)', org: 'Laboratório de IA (L.I.A. UPCH)' },
        { year: '2026', title: 'Finalista — Build with Gemma (GDG Lima) & The Next Craft', org: 'Universidade ESAN & BioIncuba UPCH' },
        { year: '2026', title: 'Bolsa Oficial #CyberGames_Hacker_Ético', org: 'MTPE & Cisco Networking Academy' },
      ],
      directEyebrow: '05 // DIRECT · DISPONÍVEL 2026',
      directHeading: 'Vamos conversar.',
      directSub: 'Estágios · P&D · Engenharia',
      directBio: 'Disponível para estágios em software/IA/segurança, pesquisa aplicada e projetos de engenharia de alto impacto.',
      copiedEmail: 'E-mail copiado',
      formTitle: 'Mensagem Direta',
      nameLabel: 'Nome ou Organização',
      namePlaceholder: 'Ex. Equipe de Engenharia',
      emailLabel: 'Seu E-mail',
      emailPlaceholder: 'voce@empresa.com',
      msgLabel: 'Mensagem',
      msgPlaceholder: 'Conte-me sobre a oportunidade, projeto ou colaboração...',
      sendBtn: 'Enviar Mensagem',
      sendingBtn: 'Enviando...',
      sentSuccess: 'Mensagem enviada diretamente para Matias Darío. Obrigado pelo contato!',
      sentError: 'Não foi possível conectar ao servidor de envio. Use o e-mail direto:',
      fallbackMailto: 'Abrir cliente de e-mail',
      draftReady: 'Rascunho aberto no seu cliente de e-mail.',
      mailSubjectPrefix: 'Contato via Something About — ',
      mailGreeting: 'Olá Matias Darío,',
      mailRegards: 'Atenciosamente,',
    },
  },

  // =========================================================================
  // ESPAÑOL (SPANISH)
  // =========================================================================
  es: {
    nav: {
      searchLabel: 'buscar',
      searchPlaceholder: 'Ir a sección, proyecto (MyLeenTo3, OdysMedic...) o CV...',
      noResults: 'Sin resultados para',
      sectionTag: 'SECCIÓN',
      cvActionTitle: 'Descargar CV con Foto (PDF)',
      cvActionSub: 'Currículum formal UPCH · 2 páginas',
      themeToLight: 'Cambiar a modo claro',
      themeToDark: 'Cambiar a modo oscuro',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
      langLabel: 'Cambiar idioma',
      hints: {
        home: 'Inicio & Fotocheck',
        me: 'Perfil, Plan de Carrera & LEAD UPCH',
        experience: 'L.I.A., CV, Certificados & Eventos',
        projects: '6 Proyectos & Repositorios GitHub',
        contacts: 'Testimonios & Reconocimientos',
        direct: 'Contacto directo & Correo',
      },
    },
    hero: {
      universityLine: 'UPCH · INGENIERÍA INFORMÁTICA',
      positioningLine: 'Ingeniería Informática @ UPCH · Investigador en IA Aplicada, Ciberseguridad y Visión 3D',
      awardChip: 'L.I.A. UPCH · KIWIE PLATA',
      liveChip: 'DISPONIBLE 2026',
      cvBtn: 'CV con Foto',
      projectsBtn: 'Proyectos',
      badgeTooltip: 'Arrastra libremente, inclina con el cursor o haz doble clic para girar 360°',
      menu: {
        me: {
          tag: 'Perfil & Plan',
          slogan: 'Identidad, enfoque y evolución por fases',
          subline: 'De los fundamentos en programación hacia la ciberseguridad y el desarrollo cuántico en UPCH.',
          portraitAlt: 'Matias Darío — expresión serena y segura para Acerca de Mí',
        },
        experience: {
          tag: 'CV · Certs · Eventos',
          slogan: 'L.I.A. UPCH · 11 Certificaciones · 8 Eventos',
          subline: 'Investigación en IA, Docker seguro (-60% costo LLM), credenciales Cisco Credly y ponencias internacionales.',
          portraitAlt: 'Matias Darío — expresión analítica enfocada para Experiencia y Ciberseguridad',
        },
        projects: {
          tag: 'Evidencia & GitHub',
          slogan: 'IA, Visión 3D, Ciberseguridad & Cuántica QUBO',
          subline: 'MyLeenTo3, OdysMedic, AMPARA 2.0, QUIM-DETECT 2 (Plata KIWIE Seúl), RutaSegura y HPC HINTON.',
          portraitAlt: 'Matias Darío — expresión decidida de creador para Proyectos',
        },
        contacts: {
          tag: 'Testimonios',
          slogan: 'Respaldo de mentores y compañeros de equipo',
          subline: 'Referencias reales de investigación en L.I.A. UPCH, desarrollo backend, seguridad y proyectos.',
          portraitAlt: 'Matias Darío — expresión amigable y sonriente para Testimonios y Equipo',
        },
        direct: {
          tag: 'Mensaje Directo',
          slogan: 'Hablemos directo — Prácticas e I+D 2026',
          subline: 'Contacto inmediato por correo, LinkedIn, GitHub o descarga directa de mi CV con foto profesional.',
          portraitAlt: 'Matias Darío — expresión directa y carismática para Contacto Directo',
        },
      },
    },
    me: {
      eyebrow: '01 // ACERCA DE MÍ',
      titlePrefix: 'Perfil profesional y',
      titleSticker: 'rigor técnico.',
      photoCaption: 'PERFIL PROFESIONAL · UPCH',
      whoTitle: 'Quién Soy',
      whoText:
        'Soy estudiante de 8vo ciclo de Ingeniería Informática en la UPCH. Investigo en el Laboratorio de Inteligencia Artificial (L.I.A.) y lidero el Pilar de Desarrollo Profesional en el voluntariado LEAD UPCH.',
      approachTitle: 'Mi Enfoque',
      approachText:
        'Construyo software verificable, contenedores endurecidos y modelos reproducibles, integrando liderazgo, comunicación efectiva, trabajo en equipo, adaptabilidad, resiliencia, ética e inteligencia emocional.',
      facts: [
        { label: 'Nombre Completo', value: 'Matias Darío Huerta Cruz' },
        { label: 'Universidad', value: 'UPCH — Facultad de Ciencias e Ingeniería' },
        { label: 'Carrera', value: 'Ingeniería Informática · 8vo Ciclo' },
        { label: 'Idiomas', value: 'Español (Nativo) · Inglés (Avanzado)' },
      ],
      careerEyebrow: 'Plan de Carrera · Evolución por Fases',
      careerPrefix: 'Bases → Ciberseguridad →',
      careerSticker: 'IA & Cuántica.',
      prevPhase: 'Fase anterior',
      nextPhase: 'Siguiente fase',
      phaseWord: 'FASE',
      milestonesLabel: 'Hitos de esta fase',
      careerPlan: [
        {
          phaseLabel: 'FASE 01 · BASES',
          period: '2023 – 2025',
          title: 'Fundamentos & Ingeniería de Software',
          focus: 'Programación · Arquitectura · Linux',
          description:
            'Bases de algoritmos, estructuras de datos, desarrollo Full-Stack (Python, TypeScript, React, FastAPI, PostgreSQL) y dominio de Linux, Git y Docker.',
          milestones: [
            'Bases sólidas en programación y arquitectura limpia',
            'Entornos reproducibles Linux + Docker',
            'Suites automatizadas en Pytest (71–82 tests)',
          ],
        },
        {
          phaseLabel: 'FASE 02 · SEGURIDAD',
          period: '2025 – 2026',
          title: 'Ciberseguridad Defensiva y Ofensiva',
          focus: 'Ethical Hacking · Redes · Hardening',
          description:
            'Pentesting controlado, análisis de vulnerabilidades, defensa de redes, resolución de CTFs y endurecimiento de servidores Linux y contenedores.',
          milestones: [
            '7 credenciales oficiales Cisco Networking Academy',
            'Beca MTPE #CyberGames (5 cursos en 10 días)',
            'Hardening en servidores HINTON (-60% costo LLM)',
          ],
        },
        {
          phaseLabel: 'FASE 03 · FRONTERA',
          period: '2026 – Futuro',
          title: 'IA & Desarrollo Cuántico Aplicado',
          focus: 'Visión 3D · Agentes · QUBO-MWIS',
          description:
            'Integración de IA multimodal y optimización combinatoria cuántica en proyectos como MyLeenTo3 (solver QUBO-MWIS inspirado en Harvard HQI).',
          milestones: [
            'MyLeenTo3: percepción 3D + registro cuántico 360°',
            'Medalla de Plata XIX KIWIE 2026 (Seúl)',
            'Proyección en I+D, IA segura y posgrado internacional',
          ],
        },
      ],
      hobbies: [
        { name: 'Surf & Boxeo', tag: 'Táctica y Enfoque', description: 'Agilidad mental, adaptabilidad y calma bajo presión.' },
        { name: 'Música (Piano)', tag: 'Precisión', description: 'Atención al detalle, constancia y estructura lógica.' },
        { name: 'Lectura Estratégica', tag: 'Crecimiento', description: 'Arquitectura de sistemas, filosofía del progreso y foco.' },
      ],
      softEyebrow: 'Competencias Blandas & Voluntariado',
      softPrefix: 'Liderazgo, criterio y',
      softSticker: 'ejecución.',
      softReflection:
        'La técnica escala cuando se sostiene en propósito humano: desde mi voluntariado en LEAD UPCH liderando la formación de ingresantes, hasta coordinar equipos multidisciplinarios comunicando hallazgos complejos con claridad.',
      softPillars: [
        {
          name: 'Voluntariado & Liderazgo (LEAD UPCH)',
          detail: 'Líder del Pilar de Desarrollo Profesional: formación integral a ingresantes y mentoría en 3 artículos científicos.',
        },
        {
          name: 'Trabajo Multidisciplinario',
          detail: 'Puente entre informática, electrónica, medicina y derecho en proyectos de impacto real.',
        },
        {
          name: 'Comunicación Técnica',
          detail: 'Ponente en UNICTEC UNI, IX Raspberry Jam ESAN y reportes ejecutivos de seguridad.',
        },
        {
          name: 'Gestión del Tiempo',
          detail: 'Equilibrio efectivo entre la carrera, laboratorio L.I.A., voluntariado LEAD UPCH y hackathons.',
        },
      ],
      starLabels: { challenge: 'Reto', action: 'Acción', result: 'Resultado' },
      starCases: [
        {
          label: 'LEAD UPCH · Voluntariado, Liderazgo y Mentoría Científica',
          context: 'Líder del Pilar de Desarrollo Profesional · Voluntariado Estudiantil',
          situation: 'Estudiantes recién ingresantes afrontaban el inicio universitario sin acompañamiento práctico en habilidades blandas ni iniciación en investigación.',
          action: 'Dirigí capacitaciones en liderazgo, comunicación asertiva y trabajo colaborativo, diseñando rutas de rigor metodológico y redacción académica.',
          result: 'Fortalecí la proyección estudiantil de la nueva generación y guié exitosamente a 3 estudiantes en la formulación de su primer artículo científico.',
        },
        {
          label: 'QUIM DETECT 2 · Trabajo Multidisciplinario (KIWIE Seúl)',
          context: 'Hardware + Machine Learning bajo presión',
          situation: 'Desfases entre la captura física del sensor AS7343 y los modelos predictivos.',
          action: 'Coordiné calibración serial con electrónica y validé 304 modelos ML.',
          result: 'Medalla de Plata (2do Puesto) en la XIX KIWIE 2026 en Corea del Sur.',
        },
        {
          label: 'Servidores HINTON · Liderazgo Técnico e Infraestructura (L.I.A.)',
          context: '15 proyectos concurrentes en servidores Ubuntu',
          situation: 'Conflictos de dependencias, puertos y saturación de VRAM entre equipos.',
          action: 'Creé 6 plantillas Docker seguras y automatización de red/puertos en Bash.',
          result: '-60% costo computacional LLM y 85% aislamiento de dependencias.',
        },
      ],
    },
    experience: {
      eyebrow: '02 // DESARROLLO PROFESIONAL',
      titlePrefix: 'Experiencia en investigación y',
      titleSticker: 'liderazgo.',
      zoomAria: 'Ampliar foto de',
      experiences: [
        {
          period: 'MAY 2026 – ACTUALIDAD',
          role: 'Miembro de Investigación & Desarrollo',
          organization: 'Laboratorio de Inteligencia Artificial (L.I.A.) — UPCH',
          bullets: [
            'Benchmarks de LLMs frontera (Gemini, Claude, Gemma) para agentes RAG y Function Calling.',
            'Arquitecturas Docker con 85% de aislamiento y mapeo seguro de puertos/IPs en Ubuntu/JupyterLab.',
            'Prototipos de IA representando a la UPCH con >90% de precisión analítica.',
          ],
          photoCaption: 'Pizarra de Arquitectura · L.I.A. UPCH',
        },
        {
          period: 'MAR 2026 – ACTUALIDAD',
          role: 'Líder del Pilar de Desarrollo Profesional',
          organization: 'LEAD UPCH — Voluntariado de Liderazgo Estudiantil',
          bullets: [
            'Talleres técnicos y habilidades blandas para ingresantes de la facultad.',
            'Mentoría metodológica guiando a 3 estudiantes en su primer artículo científico.',
          ],
          photoCaption: 'LEAD UPCH · Voluntariado Estudiantil',
        },
        {
          period: 'NOV 2025 – ABR 2026',
          role: 'Rotante de Investigación e Infraestructura',
          organization: 'Laboratorio de Inteligencia Artificial (L.I.A.) — UPCH',
          bullets: [
            'Dockerfiles endurecidos que redujeron 60% los costos computacionales de LLMs.',
            'Balanceo de VRAM, CPU e hilos sosteniendo 15 proyectos concurrentes en HINTON 1 y 2.',
          ],
          photoCaption: 'Servidor HINTON2 · Dual RTX A6000',
        },
      ],
      cvEyebrow: 'CURRÍCULUM VITAE · PDF VERIFICADO',
      cvHeading: 'CV Profesional & ATS',
      cvPhotoBadge: 'Con foto profesional · ES',
      openPdf: 'Abrir PDF',
      downloadPdf: 'Descargar',
      cvTracks: [
        { id: 'upch-foto', label: 'CV con Foto', roleFocus: 'Formato formal UPCH con fotografía profesional (ES)' },
        { id: 'empresas-grandes', label: 'Empresas Grandes', roleFocus: 'Generalista · Impacto, Liderazgo & Proyectos a Escala (ES)' },
        { id: 'ia', label: 'ATS · IA & ML', roleFocus: 'Practicante de IA, LLMs & Visión 3D (ES)' },
        { id: 'software', label: 'ATS · Full-Stack', roleFocus: 'Practicante de Ingeniería de Software (ES)' },
        { id: 'ciber', label: 'ATS · Ciberseguridad', roleFocus: 'Practicante Blue Team / Ethical Hacking (ES)' },
        { id: 'automatizacion', label: 'ATS · Automatización', roleFocus: 'Practicante DevOps, CI/CD, Scripting & Ofimática (ES)' },
        { id: 'investigacion', label: 'ATS · I+D / Becas', roleFocus: 'Investigación & Pasantías Internacionales (ES)' },
      ],
      linkedinHeadline:
        'Ethical Hacker & Ciberseguridad | Pentesting, Linux Hardening, Docker | Ing. Informática @ UPCH | L.I.A.',
      viewLinkedin: 'Ver Perfil Optimizado',
      certsEyebrow: 'CREDENCIALES & INSIGNIAS CLICKEABLES',
      certsPrefix: 'Certificaciones',
      certsSticker: 'verificadas.',
      certTabs: { all: 'Todas (11)', cyber: 'Ciberseguridad', ai: 'IA & Datos', pro: 'Remoto' },
      viewCert: 'Ver',
      eventsEyebrow: 'GALERÍA VERIFICADA · LINKEDIN',
      eventsPrefix: 'Eventos, concursos y',
      eventsSticker: 'ponencias.',
      eventTabs: { all: 'Todos (8)', contests: 'Concursos', talks: 'Ponencias', visits: 'Salidas & Conf.' },
      postLink: 'Post',
      viewOnLinkedin: 'Ver en LinkedIn',
      events: {
        'unictec-2026': {
          title: 'UNICTEC 2026 · Ponente AMPARA 2.0',
          typeLabel: 'Ponencia',
          date: 'Oct 2026',
          highlight: 'Stand UPCH · L.I.A.',
          summary: 'Presentación oficial de AMPARA 2.0 (triaje anónimo RAG y mapa nacional) representando a la UPCH.',
        },
        'kiwie-2026': {
          title: 'XIX KIWIE 2026 · Medalla de Plata',
          typeLabel: 'Concurso Global',
          date: 'Jul 2026',
          highlight: '2do Puesto · Delegación INDECOPI',
          summary: 'Plata internacional con el Sistema de Detección de Pesticidas en Frutas (QUIM DETECT 2).',
        },
        'hackathons-gemma-bioincuba': {
          title: 'Build with Gemma & The Next Craft',
          typeLabel: 'Hackathons',
          date: 'Oct 2026',
          highlight: 'Finalista · +250 builders',
          summary: 'Doble maratón de IA: RutaSegura con Gemma 4 (GDG Lima) y reto 12h en BioIncuba UPCH.',
        },
        'raspberry-jam-esan': {
          title: 'IX Raspberry Jam · Hinton Safe',
          typeLabel: 'Ponencia',
          date: 'Jun 2026',
          highlight: 'Prototipo en Raspberry Pi 5',
          summary: 'Primera ponencia mostrando servidor PostgreSQL y app móvil Ampara sobre Raspberry Pi 5.',
        },
        'kcd-lima-2026': {
          title: 'KCD Lima 2026 · Cloud Native',
          typeLabel: 'Conferencia',
          date: 'Jul 2026',
          highlight: 'CNCF · Kubernetes & DevSecOps',
          summary: 'Jornada de Cloud Native, GitOps y ciberseguridad con speakers internacionales.',
        },
        'build-with-ai-lima': {
          title: 'Build With AI Open Lima',
          typeLabel: 'Conferencia IA',
          date: 'May 2026',
          highlight: 'Agentes Autónomos & Antigravity',
          summary: 'Sesiones técnicas sobre arquitecturas de agentes de IA y rediseño de flujos de desarrollo.',
        },
        'acelerafest-lindley': {
          title: '#AceleraFest · Planta Lindley',
          typeLabel: 'Salida Técnica',
          date: 'Abr 2026',
          highlight: 'Automatización industrial & Networking',
          summary: 'Visita técnica a planta industrial observando automatización a gran escala y flujos de datos.',
        },
        'cybergames-mtpe': {
          title: 'Beca #CyberGames · Ethical Hacker',
          typeLabel: 'Beca & Mérito',
          date: 'Jun 2026',
          highlight: '5 cursos Cisco en 10 días',
          summary: 'Culminación del programa intensivo de pentesting, Kali Linux, Red Team y Blue Team.',
        },
      },
      stackEyebrow: 'STACK TÉCNICO',
      stackGroups: ['IA, Visión & Cuántica', 'Full-Stack & Datos', 'Ciberseguridad & Redes', 'DevOps & Hardware', 'Ofimática & Productividad'],
      closeLabel: 'Cerrar',
    },
    projects: {
      eyebrow: '03 // PROYECTOS & REPOSITORIOS',
      titlePrefix: 'Evidencia técnica y',
      titleSticker: 'código abierto.',
      tabs: { all: 'Destacados (6)', ai: 'IA & Cuántica', health: 'Salud & Social', systems: 'HPC & DevSecOps' },
      viewEvidence: 'Ver Evidencia',
      projectWord: 'Proyecto',
      challengeLabel: 'Reto',
      archLabel: 'Arquitectura',
      impactLabel: 'Impacto',
      moreGithubEyebrow: 'MÁS REPOSITORIOS EN GITHUB',
      fullCatalogTitle: 'Ver catálogo completo en GitHub',
      fullCatalogSub: 'Código abierto, scripts de benchmarking, Dockerfiles y proyectos de investigación · github.com/dariohuerta84',
      items: {
        myleento3: {
          subtitle: 'Percepción 3D, Compuerta Edge → VLM & Optimización Cuántica',
          period: 'Nov 2026',
          categoryLabel: 'Visión 3D · Cuántica',
          metricBadge: '71/71 Pytest · QUBO-MWIS',
          summary:
            'Metrología 3D milimétrica desde cámara RGB sin LiDAR (80k surfels) y registro 360° resuelto con solver cuántico QUBO-MWIS inspirado en Harvard HQI.',
          problem:
            'La metrología 3D suele exigir sensores LiDAR costosos y envía imágenes redundantes a VLMs, elevando latencia y fallando en objetos simétricos.',
          architecture:
            'MoGe-2 ViT + YOLOE en GPU local con auditoría física determinista (colisión SAT 15-ejes, GFI) antes de escalar a Gemini Interactions API (8 tools). Fase 4: QUBO-MWIS cuántico en React 19 + Three.js + FastAPI.',
          impact: [
            '80,000 surfels 2DGS y cuboides 9-DOF calibrados en milímetros (ArUco/ISO).',
            'Bootstrap 95% (SEED=42) y 71/71 pruebas automatizadas en Pytest.',
          ],
        },
        odysmedic: {
          subtitle: 'Entrenamiento Clínico Adaptativo · BioIncubadora Cayetano',
          period: 'Ago 2026 – Act.',
          categoryLabel: 'HealthTech · EdTech',
          metricBadge: '82 Pytest · 27 Guías',
          summary:
            'Simulador médico adaptativo que detecta sesgos cognitivos en tiempo real y modula casos clínicos con curvas de retención de Ebbinghaus.',
          problem:
            'La evaluación médica tradicional mide solo la respuesta final sin diagnosticar sesgos cognitivos como el cierre prematuro.',
          architecture:
            'React 18 + TypeScript + FastAPI + SQLAlchemy 2.0 + PostgreSQL con RBAC/JWT, taxonomía OCRI sobre BMC Case Reports y repetición espaciada.',
          impact: [
            'Incubado oficialmente en BioIncubadora Cayetano 2026.',
            '82 pruebas automatizadas en Pytest cubriendo API, seguridad e integridad.',
          ],
        },
        ampara: {
          subtitle: 'RAG Jurídico Seguro & Geolocalización Nacional',
          period: 'Jun 2026 – Act.',
          categoryLabel: 'IA Social · Seguridad',
          metricBadge: '3,000+ Centros · UNICTEC',
          summary:
            'App móvil y dashboard para prevención de violencia con triaje confidencial RAG y mapas en vivo de comisarías, hospitales y CEMs.',
          problem:
            'Falta de orientación legal anónima inmediata y ubicación dispersa de centros oficiales de auxilio.',
          architecture:
            'React Native (Expo) + FastAPI + PostgreSQL/PostGIS + anonimización de identidades y pipeline RAG normativo peruano.',
          impact: [
            'Ponencia oficial en UNICTEC 2026 (UNI) e IX Raspberry Jam (ESAN).',
            '3,000+ centros georreferenciados con >90% de precisión operativa.',
          ],
          liveOrPostLabel: 'Ver ponencia UNICTEC',
        },
        'quim-detect2': {
          subtitle: 'Detección de Pesticidas vía Espectroscopía VIS/NIR',
          period: 'Ago – Dic 2025',
          categoryLabel: 'ML · Hardware Óptico',
          metricBadge: 'Plata XIX KIWIE · 304 Modelos',
          summary:
            'Dispositivo portátil no destructivo que detecta pesticida Profenofos en fresas en segundos mediante firmas ópticas 350–1000 nm.',
          problem:
            'La cromatografía de laboratorio tarda días y destruye la fruta analizada.',
          architecture:
            'Sensor óptico multicanal AS7343 + plataforma rotativa mecatrónica + preprocesamiento SNV/Savitzky-Golay + 304 modelos supervisados.',
          impact: [
            'Medalla de Plata (2do Puesto) en XIX KIWIE 2026 (Seúl, Corea del Sur).',
            'Precisión comparable a espectrómetros comerciales en tiempo real.',
          ],
          liveOrPostLabel: 'Ver medalla KIWIE',
        },
        rutasegura: {
          subtitle: 'Agente de Seguridad Vial · Gemma 4 & Function Calling',
          period: 'Jul – Oct 2026',
          categoryLabel: 'Agentes LLM · GIS',
          metricBadge: '75,400 Registros ONSV',
          summary:
            'Agente conversacional que consulta 75,400 registros viales del MTC/SUTRAN en lenguaje natural para priorizar infraestructura crítica.',
          problem:
            'Volumen masivo de siniestros históricos dispersos que dificulta decisiones rápidas de fiscalización vial.',
          architecture:
            'Google Gemma 4 con Function Calling + RAG normativo MTC + FastAPI/GeoPandas + visor interactivo React 19 y Leaflet GIS.',
          impact: [
            'Finalista en Hackathon Build with Gemma (GDG Lima @ ESAN).',
            'Score algorítmico instantáneo de peligrosidad por tramo y horario.',
          ],
        },
        'c8286-hinton': {
          subtitle: 'Visión Paralela POSIX/CUDA & MLOps Contenerizado',
          period: 'Feb – Nov 2026',
          categoryLabel: 'HPC · DevSecOps',
          metricBadge: '-60% Costo LLM · 15 Pipelines',
          summary:
            'Benchmark de cómputo paralelo (POSIX SharedMemory vs MobileNetV2 CUDA/INT8) e infraestructura Docker endurecida para servidores GPU.',
          problem:
            'Sobrecarga de serialización IPC, conflictos de CUDA y consumo excesivo de VRAM en servidores compartidos.',
          architecture:
            'Memoria compartida POSIX + telemetría NVIDIA NVML + TFLite INT8 + 6 plantillas Dockerfile non-root automatizadas en Bash/Tmux.',
          impact: [
            '-60% en costos computacionales LLM y 85% aislamiento entre investigadores.',
            '15 pipelines de IA operando simultáneamente con estabilidad.',
          ],
          liveOrPostLabel: 'Repo HINTON',
        },
      },
      moreRepos: {
        AURA: { area: 'IA 3D · TripoSR + Three.js', description: 'Avatares 3D generados desde una foto con gamificación de hábitos.' },
        'Archlinux · Caelestia Shell': { area: 'Linux · Hyprland Multi-GPU', description: 'Dotfiles reproducibles para workstation híbrida AMD + RTX bajo Wayland.' },
        'Proyecto-Calidad': { area: 'Auditoría & KPIs', description: 'Control documental, checklists de auditoría e indicadores operativos.' },
        DeliverySystem: { area: 'Logística Web', description: 'Gestión de órdenes, repartidores y trazabilidad de entregas.' },
      },
    },
    contacts: {
      eyebrow: '04 // ANEXOS — TESTIMONIOS',
      titlePrefix: 'Referencias de mentores y',
      titleSticker: 'equipo.',
      recognitionsEyebrow: 'RECONOCIMIENTOS & MÉRITOS',
      testimonials: {
        'moises-meza': {
          role: 'Docente e Investigador · L.I.A. UPCH',
          quote:
            'Tanto como alumno y como rotante brindó bastante apoyo tanto en investigación como en el desarrollo de proyectos con criterio óptimo.',
        },
        'luis-valenzuela': {
          role: 'Compañero · Backend & Seguridad',
          quote:
            'Darío destaca por su solidez en desarrollo backend y su rigor al validar vulnerabilidades mediante pruebas controladas de explotación. Comunica con claridad el impacto de sus hallazgos y ayuda al equipo a priorizar las correcciones.',
        },
        'victor-rivera': {
          role: 'Compañero de Proyectos · UPCH',
          quote:
            'Tuve la oportunidad de trabajar con Darío en varios proyectos; puedo recalcar su disponibilidad para conseguir siempre la mejor versión posible de cualquier trabajo. Darío siempre es un participante dispuesto a quedarse una hora de más perfeccionando el entregable.',
        },
        'juan-diego': {
          role: 'Compañero de Carrera · UPCH',
          quote:
            'Es un compañero responsable, comprometido y creativo, que demuestra una gran disposición para aprender y trabajar en equipo. Destaco su dedicación y esfuerzo por obtener buenos resultados en cada proyecto.',
        },
        'tomas-mogollon': {
          role: 'Compañero de Equipo · UPCH',
          quote:
            'Darío es un compañero de equipo excelente. Su capacidad de resolver problemas siempre marca la diferencia.',
        },
      },
      recognitions: [
        { year: '2026', title: '2do Puesto (Medalla de Plata) — XIX KIWIE', org: 'KIWA / KIPO · Delegación INDECOPI & UPCH (Seúl)' },
        { year: '2026', title: 'Proyecto Incubado — OdysMedic', org: 'BioIncubadora Cayetano 2026 (UPCH)' },
        { year: '2026', title: 'Ponente Tecnológico — UNICTEC (UNI) & IX Raspberry Jam (ESAN)', org: 'Laboratorio de Inteligencia Artificial (L.I.A. UPCH)' },
        { year: '2026', title: 'Finalista — Build with Gemma (GDG Lima) & The Next Craft Hackathon', org: 'Universidad ESAN & BioIncuba UPCH' },
        { year: '2026', title: 'Beca Oficial #CyberGames_Hacker_Ético', org: 'MTPE & Cisco Networking Academy' },
      ],
      directEyebrow: '05 // DIRECT · DISPONIBLE 2026',
      directHeading: 'Hablemos directo.',
      directSub: 'Prácticas · I+D · Ingeniería',
      directBio: 'Disponible para prácticas preprofesionales, investigación aplicada en IA/seguridad y proyectos de ingeniería.',
      copiedEmail: 'Correo copiado',
      formTitle: 'Mensaje Directo',
      nameLabel: 'Nombre o Institución',
      namePlaceholder: 'Ej. Equipo de Ingeniería',
      emailLabel: 'Tu Correo',
      emailPlaceholder: 'tu@correo.com',
      msgLabel: 'Mensaje',
      msgPlaceholder: 'Cuéntame sobre la oportunidad, proyecto o colaboración...',
      sendBtn: 'Enviar Mensaje',
      sendingBtn: 'Enviando...',
      sentSuccess: 'Mensaje enviado directamente a Matias Darío. ¡Gracias por escribir!',
      sentError: 'No se pudo conectar con el servidor de envío. Usa el correo directo:',
      fallbackMailto: 'Abrir cliente de correo',
      draftReady: 'Borrador listo en tu cliente de correo.',
      mailSubjectPrefix: 'Contacto desde Something About — ',
      mailGreeting: 'Hola Matias Darío,',
      mailRegards: 'Saludos,',
    },
  },
};

export function getTranslations(lang: Lang): UiStrings {
  return TRANSLATIONS[lang];
}
