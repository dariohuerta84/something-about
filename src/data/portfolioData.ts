export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: 'ciberseguridad' | 'ia-datos' | 'profesional';
  certId?: string;
  credlyUrl?: string;
  fileUrl?: string;
  fileType?: 'pdf' | 'image';
  externalUrl?: string;
}

export interface LinkedInEventItem {
  id: string;
  title: string;
  type: 'concurso' | 'ponencia' | 'conferencia-salida';
  typeLabel: string;
  date: string;
  location: string;
  highlight: string;
  summary: string;
  photo: string;
  photoPosition?: string;
  postUrl: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  period: string;
  category: 'ia-cuantica' | 'salud-social' | 'sistemas';
  categoryLabel: string;
  metricBadge: string;
  summary: string;
  problem: string;
  architecture: string;
  impact: string[];
  stack: string[];
  githubUrl?: string;
  liveOrPostUrl?: string;
  liveOrPostLabel?: string;
}

export interface TestimonialItem {
  id: string;
  author: string;
  role: string;
  quote: string;
  initials: string;
}

export interface CvTrack {
  id: string;
  label: string;
  roleFocus: string;
  files: Record<'es' | 'en' | 'fr' | 'pt', string>;
  hasPhoto?: boolean;
  updatedBadge?: string;
}

export function getPrimaryCvUrl(lang: 'en' | 'fr' | 'pt' | 'es'): string {
  switch (lang) {
    case 'es':
      return './cv/CV_Matias_Huerta_UPCH_Foto.pdf';
    case 'fr':
      return './cv/CV_Matias_Huerta_UPCH_Foto_FR.pdf';
    case 'pt':
      return './cv/CV_Matias_Huerta_UPCH_Foto_PT.pdf';
    default:
      return './cv/CV_Matias_Huerta_UPCH_Foto_EN.pdf';
  }
}

export function getCvTrackFile(
  track: CvTrack,
  lang: 'en' | 'fr' | 'pt' | 'es'
): string {
  return track.files[lang];
}

export const PROFILE = {
  brand: 'Something About',
  fullName: 'Matias Darío Huerta Cruz',
  university: 'Universidad Peruana Cayetano Heredia (UPCH)',
  degree: 'Ingeniería Informática · 8vo Ciclo',
  location: 'Lima, Perú',
  email: 'matihuerta.c@gmail.com',
  phone: '+51 954 636 733',
  linkedinUrl: 'https://www.linkedin.com/in/matias-dario-huerta-cruz-76b059355/',
  linkedinHeadline:
    'Ethical Hacker & Ciberseguridad | Pentesting, Linux Hardening, Docker | Ing. Informática @ UPCH | L.I.A.',
  githubUrl: 'https://github.com/dariohuerta84',
  roles: [
    'Ingeniería Informática · UPCH',
    'Ciberseguridad & Ethical Hacking',
    'Inteligencia Artificial & Visión 3D',
    'Optimización Cuántica · MyLeenTo3',
    'Desarrollo Full-Stack & MLOps',
  ],
  heroBio:
    'Ingeniería de software, ciberseguridad, IA aplicada y computación cuántica. Investigador/Researcher en el L.I.A. UPCH y Medalla de Plata en XIX KIWIE 2026 (Seúl).',
  whoAmI:
    'Soy estudiante de 8vo ciclo de Ingeniería Informática en la UPCH. Investigo en el Laboratorio de Inteligencia Artificial (L.I.A.) y lidero el Pilar de Desarrollo Profesional en el voluntariado LEAD UPCH.',
  myApproach:
    'Construyo software verificable, contenedores endurecidos y modelos reproducibles, aplicando liderazgo, comunicación efectiva, trabajo en equipo, adaptabilidad, resiliencia y ética para resolver problemas de alto impacto en salud, seguridad e investigación científica.',
};

export type CareerIconKey = 'code' | 'shield' | 'atom';
export type SoftSkillIconKey = 'heart-handshake' | 'users' | 'mic' | 'clock' | 'award' | 'server';

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  bullets: string[];
  tags: string[];
  photo: string;
  photoAlt: string;
  photoCaption: string;
  photoFit?: 'cover' | 'contain';
  photoBg?: string;
}

export const CAREER_PLAN: {
  step: string;
  icon: CareerIconKey;
  phaseLabel: string;
  period: string;
  title: string;
  focus: string;
  description: string;
  milestones: string[];
}[] = [
  {
    step: '01',
    icon: 'code',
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
    step: '02',
    icon: 'shield',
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
    step: '03',
    icon: 'atom',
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
];

export const HOBBIES = [
  {
    name: 'Surf & Boxeo',
    tag: 'Táctica y Enfoque',
    description: 'Agilidad mental, adaptabilidad y calma bajo presión.',
  },
  {
    name: 'Música (Piano)',
    tag: 'Precisión',
    description: 'Atención al detalle, constancia y estructura lógica.',
  },
  {
    name: 'Lectura Estratégica',
    tag: 'Crecimiento',
    description: 'Arquitectura de sistemas, filosofía del progreso y foco.',
  },
];

export const SOFT_SKILLS: {
  reflection: string;
  pillars: { icon: SoftSkillIconKey; name: string; detail: string }[];
  starCases: {
    icon: SoftSkillIconKey;
    label: string;
    context: string;
    situation: string;
    action: string;
    result: string;
  }[];
} = {
  reflection:
    'La técnica escala cuando se sostiene en propósito humano: desde mi voluntariado en LEAD UPCH liderando la formación de ingresantes, hasta coordinar equipos multidisciplinarios comunicando hallazgos complejos con claridad.',
  pillars: [
    {
      icon: 'heart-handshake',
      name: 'Voluntariado & Liderazgo (LEAD UPCH)',
      detail: 'Líder del Pilar de Desarrollo Profesional: formación integral a ingresantes y mentoría en 3 artículos científicos.',
    },
    {
      icon: 'users',
      name: 'Trabajo Multidisciplinario',
      detail: 'Puente entre informática, electrónica, medicina y derecho en proyectos de impacto real.',
    },
    {
      icon: 'mic',
      name: 'Comunicación Técnica',
      detail: 'Ponente en UNICTEC UNI, IX Raspberry Jam ESAN y reportes ejecutivos de seguridad.',
    },
    {
      icon: 'clock',
      name: 'Gestión del Tiempo',
      detail: 'Equilibrio efectivo entre la carrera, laboratorio L.I.A., voluntariado LEAD UPCH y hackathons.',
    },
  ],
  starCases: [
    {
      icon: 'heart-handshake',
      label: 'LEAD UPCH · Voluntariado, Liderazgo y Mentoría Científica',
      context: 'Líder del Pilar de Desarrollo Profesional · Voluntariado Estudiantil',
      situation: 'Estudiantes recién ingresantes afrontaban el inicio universitario sin acompañamiento práctico en habilidades blandas ni iniciación en investigación.',
      action: 'Dirigí capacitaciones en liderazgo, comunicación asertiva y trabajo colaborativo, diseñando rutas de rigor metodológico y redacción académica.',
      result: 'Fortalecí la proyección estudiantil de la nueva generación y guié exitosamente a 3 estudiantes en la formulación de su primer artículo científico.',
    },
    {
      icon: 'award',
      label: 'QUIM DETECT 2 · Trabajo Multidisciplinario (KIWIE Seúl)',
      context: 'Hardware + Machine Learning bajo presión',
      situation: 'Desfases entre la captura física del sensor AS7343 y los modelos predictivos.',
      action: 'Coordiné calibración serial con electrónica y validé 304 modelos ML.',
      result: 'Medalla de Plata (2do Puesto) en la XIX KIWIE 2026 en Corea del Sur.',
    },
    {
      icon: 'server',
      label: 'Servidores HINTON · Liderazgo Técnico e Infraestructura (L.I.A.)',
      context: '15 proyectos concurrentes en servidores Ubuntu',
      situation: 'Conflictos de dependencias, puertos y saturación de VRAM entre equipos.',
      action: 'Creé 6 plantillas Docker seguras y automatización de red/puertos en Bash.',
      result: '-60% costo computacional LLM y 85% aislamiento de dependencias.',
    },
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: 'MAY 2026 – DIC 2026',
    role: 'Investigador/Researcher',
    organization: 'Laboratorio de Inteligencia Artificial (L.I.A.) — UPCH',
    bullets: [
      'Benchmarks de LLMs frontera (Gemini, Claude, Gemma) para agentes RAG y Function Calling.',
      'Arquitecturas Docker con 85% de aislamiento y mapeo seguro de puertos/IPs en Ubuntu/JupyterLab.',
      'Prototipos de IA representando a la UPCH con >90% de precisión analítica.',
    ],
    tags: ['Multi-Agent AI', 'Docker Security', 'Ubuntu', 'FastAPI'],
    photo: './images/experience/lia-miembro-pizarra.jpg',
    photoAlt: 'Pizarra de arquitectura de investigación en L.I.A. UPCH: Attention is All You Need, BioFilter, filtros FIR/IIR y métricas RMS/SNR',
    photoCaption: 'Pizarra de Arquitectura · L.I.A. UPCH',
    photoFit: 'cover',
  },
  {
    period: 'MAR 2026 – ACTUALIDAD',
    role: 'Líder del Pilar de Desarrollo Profesional',
    organization: 'LEAD UPCH — Voluntariado de Liderazgo Estudiantil',
    bullets: [
      'Talleres técnicos y habilidades blandas para ingresantes de la facultad.',
      'Mentoría metodológica guiando a 3 estudiantes en su primer artículo científico.',
    ],
    tags: ['Liderazgo', 'Mentoría', 'Comunicación'],
    photo: './images/experience/lead-upch.jpg',
    photoAlt: 'Insignia oficial del voluntariado estudiantil LEAD UPCH',
    photoCaption: 'LEAD UPCH · Voluntariado Estudiantil',
    photoFit: 'contain',
    photoBg: '#27036d',
  },
  {
    period: 'NOV 2025 – ABR 2026',
    role: 'Rotante de Investigación e Infraestructura',
    organization: 'Laboratorio de Inteligencia Artificial (L.I.A.) — UPCH',
    bullets: [
      'Dockerfiles endurecidos que redujeron 60% los costos computacionales de LLMs.',
      'Balanceo de VRAM, CPU e hilos sosteniendo 15 proyectos concurrentes en HINTON 1 y 2.',
    ],
    tags: ['Linux', 'Dockerfiles', 'CUDA', 'Bash'],
    photo: './images/experience/lia-rotante-hinton.jpg',
    photoAlt: 'Entrenamiento neuronal en servidor SSH HINTON2 con doble GPU NVIDIA RTX A6000 y monitoreo nvidia-smi',
    photoCaption: 'Servidor HINTON2 · Dual RTX A6000',
    photoFit: 'cover',
  },
];

export const CV_TRACKS: CvTrack[] = [
  {
    id: 'upch-foto',
    label: 'CV con Foto',
    roleFocus: 'Formato formal UPCH con fotografía profesional',
    files: {
      es: './cv/CV_Matias_Huerta_UPCH_Foto.pdf',
      en: './cv/CV_Matias_Huerta_UPCH_Foto_EN.pdf',
      fr: './cv/CV_Matias_Huerta_UPCH_Foto_FR.pdf',
      pt: './cv/CV_Matias_Huerta_UPCH_Foto_PT.pdf',
    },
    hasPhoto: true,
    updatedBadge: 'Dic 2026',
  },
  {
    id: 'empresas-grandes',
    label: 'Empresas Grandes (ATS)',
    roleFocus: 'Generalista · Impacto, Liderazgo & Proyectos a Escala',
    files: {
      es: './cv/CV_Matias_Huerta_Empresas_Grandes.pdf',
      en: './cv/CV_Matias_Huerta_Empresas_Grandes_EN.pdf',
      fr: './cv/CV_Matias_Huerta_Empresas_Grandes_FR.pdf',
      pt: './cv/CV_Matias_Huerta_Empresas_Grandes_PT.pdf',
    },
    updatedBadge: 'Dic 2026',
  },
  {
    id: 'ia',
    label: 'IA & ML',
    roleFocus: 'Practicante de IA, LLMs & Visión 3D',
    files: {
      es: './cv/CV_Matias_Huerta_IA.pdf',
      en: './cv/CV_Matias_Huerta_IA_EN.pdf',
      fr: './cv/CV_Matias_Huerta_IA_FR.pdf',
      pt: './cv/CV_Matias_Huerta_IA_PT.pdf',
    },
    updatedBadge: 'Dic 2026',
  },
  {
    id: 'software',
    label: 'Software',
    roleFocus: 'Practicante de Ingeniería de Software Full-Stack',
    files: {
      es: './cv/CV_Matias_Huerta_Software.pdf',
      en: './cv/CV_Matias_Huerta_Software_EN.pdf',
      fr: './cv/CV_Matias_Huerta_Software_FR.pdf',
      pt: './cv/CV_Matias_Huerta_Software_PT.pdf',
    },
    updatedBadge: 'Dic 2026',
  },
  {
    id: 'ciber',
    label: 'Ciberseguridad',
    roleFocus: 'Practicante Blue Team / Ethical Hacking',
    files: {
      es: './cv/CV_Matias_Huerta_Ciberseguridad.pdf',
      en: './cv/CV_Matias_Huerta_Ciberseguridad_EN.pdf',
      fr: './cv/CV_Matias_Huerta_Ciberseguridad_FR.pdf',
      pt: './cv/CV_Matias_Huerta_Ciberseguridad_PT.pdf',
    },
    updatedBadge: 'Dic 2026',
  },
  {
    id: 'automatizacion',
    label: 'Automatización',
    roleFocus: 'Practicante DevOps, CI/CD, Scripting & Ofimática',
    files: {
      es: './cv/CV_Matias_Huerta_Automatizacion.pdf',
      en: './cv/CV_Matias_Huerta_Automatizacion_EN.pdf',
      fr: './cv/CV_Matias_Huerta_Automatizacion_FR.pdf',
      pt: './cv/CV_Matias_Huerta_Automatizacion_PT.pdf',
    },
    updatedBadge: 'Dic 2026',
  },
  {
    id: 'investigacion',
    label: 'I+D / Becas',
    roleFocus: 'Investigación & Pasantías Internacionales',
    files: {
      es: './cv/CV_Matias_Huerta_Investigacion.pdf',
      en: './cv/CV_Matias_Huerta_Investigacion_EN.pdf',
      fr: './cv/CV_Matias_Huerta_Investigacion_FR.pdf',
      pt: './cv/CV_Matias_Huerta_Investigacion_PT.pdf',
    },
    updatedBadge: 'Dic 2026',
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'ethical-hacker',
    title: 'Ethical Hacker',
    issuer: 'Cisco Networking Academy · Merlin Programs',
    date: 'Jun 2026',
    category: 'ciberseguridad',
    certId: '6de1ae29-14c4-47a3-8303-308e54dac564',
    credlyUrl: 'https://www.credly.com/badges/c544d7b5-68c9-4da3-8221-79aa1984c1a8',
    fileUrl:
      './certificados/Ethical_Hacker_certificate_matihuerta-c-gmail-com_6de1ae29-14c4-47a3-8303-308e54dac564-1.pdf',
    fileType: 'pdf',
  },
  {
    id: 'cyber-threat',
    title: 'Cyber Threat Management',
    issuer: 'Cisco Networking Academy · MTPE',
    date: 'Abr 2026',
    category: 'ciberseguridad',
    certId: 'd9bd9895-f2be-436b-9445-08fd94ad0017',
    credlyUrl: 'https://www.credly.com/badges/d67bc43a-ab22-485c-97ec-b95da4ef7f1e',
    fileUrl:
      './certificados/Cyber_Threat_Management_certificate_matihuerta-c-gmail-com_d9bd9895-f2be-436b-9445-08fd94ad0017-1.pdf',
    fileType: 'pdf',
  },
  {
    id: 'network-defense',
    title: 'Network Defense',
    issuer: 'Cisco Networking Academy · MTPE',
    date: 'Abr 2026',
    category: 'ciberseguridad',
    certId: 'b73d2d28-bf64-4180-a4bc-3c5b8ee112fc',
    credlyUrl: 'https://www.credly.com/badges/1759f41d-88d2-4777-83cb-0a7eefe38732',
    fileUrl:
      './certificados/Network_Defense_certificate_matihuerta-c-gmail-com_b73d2d28-bf64-4180-a4bc-3c5b8ee112fc.pdf',
    fileType: 'pdf',
  },
  {
    id: 'networking-devices',
    title: 'Networking Devices & Initial Configuration',
    issuer: 'Cisco Networking Academy · MTPE',
    date: 'Abr 2026',
    category: 'ciberseguridad',
    certId: '830d0e16-8637-4bbe-92d9-e10b8ca96137',
    credlyUrl: 'https://www.credly.com/badges/a3000869-7d7d-484a-99d2-1bab4eed292a',
    fileUrl:
      './certificados/Networking_Devices_and_Initial_Configuration_certificate_matihuerta-c-gmail-com_830d0e16-8637-4bbe-92d9-e10b8ca96137.pdf',
    fileType: 'pdf',
  },
  {
    id: 'networking-basics',
    title: 'Networking Basics',
    issuer: 'Cisco Networking Academy · MTPE',
    date: 'Abr 2026',
    category: 'ciberseguridad',
    certId: '352057e7-3ea2-4a2a-8547-0caef8573d71',
    credlyUrl: 'https://www.credly.com/badges/0e40273e-d2ed-4a06-9ca0-662220a370f8',
    fileUrl:
      './certificados/Networking_Basics_certificate_matihuerta-c-gmail-com_352057e7-3ea2-4a2a-8547-0caef8573d71.pdf',
    fileType: 'pdf',
  },
  {
    id: 'intro-cyber',
    title: 'Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy · MTPE',
    date: 'Abr 2026',
    category: 'ciberseguridad',
    certId: 'c61949f4-1c8b-433b-a301-1ea021c82513',
    credlyUrl: 'https://www.credly.com/badges/6d73cf31-575a-4e63-8ce8-2ed61d3c5310',
    fileUrl:
      './certificados/Introduction_to_Cybersecurity_certificate_matihuerta-c-gmail-com_c61949f4-1c8b-433b-a301-1ea021c82513.pdf',
    fileType: 'pdf',
  },
  {
    id: 'endpoint-security',
    title: 'Endpoint Security',
    issuer: 'Cisco Networking Academy · MTPE',
    date: 'Dic 2025',
    category: 'ciberseguridad',
    certId: '21ff4e19-0d34-4fde-bddd-27c8a014cfc9',
    credlyUrl: 'https://www.credly.com/badges/548f4a39-76ae-4787-8809-d601fc453018',
    fileUrl:
      './certificados/Endpoint_Security_certificate_matihuerta-c-gmail-com_21ff4e19-0d34-4fde-bddd-27c8a014cfc9.pdf',
    fileType: 'pdf',
  },
  {
    id: 'microsoft-ai-fest',
    title: 'AI Skills Fest 2026',
    issuer: 'Microsoft · Credly',
    date: 'Jun 2026',
    category: 'ia-datos',
    fileUrl: './certificados/Microsoft_AI_Skills_Fest_2026_Credly.png',
    fileType: 'image',
  },
  {
    id: 'santander-ds',
    title: 'Introducción a la Ciencia de Datos',
    issuer: 'Santander Open Academy · IE University',
    date: 'Mar 2026',
    category: 'ia-datos',
    certId: 'OA-2026-0321002384213',
    fileUrl: './certificados/Santander_Open_Academy_Ciencia_de_Datos_2026_1.png',
    fileType: 'image',
  },
  {
    id: 'certiprof-rwpc',
    title: 'Remote Work Professional (RWPC™)',
    issuer: 'CertiProf',
    date: 'Nov 2026',
    category: 'profesional',
    fileUrl: './certificados/remote-work-professional-certification---rwpc-2026-8ac809f8.png',
    fileType: 'image',
  },
  {
    id: 'ulsa-risk',
    title: 'Ciberseguridad para la Gestión de Riesgos',
    issuer: 'United Latino Students Association',
    date: 'Mar 2025',
    category: 'ciberseguridad',
    certId: 'DN5A87XUN9I4',
    externalUrl: 'https://www.linkedin.com/in/matias-dario-huerta-cruz-76b059355/details/certifications/',
  },
];

export const LINKEDIN_EVENTS: LinkedInEventItem[] = [
  {
    id: 'unictec-2026',
    title: 'UNICTEC 2026 · Ponente AMPARA 2.0',
    type: 'ponencia',
    typeLabel: 'Ponencia',
    date: 'Oct 2026',
    location: 'UNI · Lima',
    highlight: 'Stand UPCH · L.I.A.',
    summary: 'Presentación oficial de AMPARA 2.0 (triaje anónimo RAG y mapa nacional) representando a la UPCH.',
    photo: './images/events/unictec.jpg',
    photoPosition: 'center 25%',
    postUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7504193773401399296/',
  },
  {
    id: 'kiwie-2026',
    title: 'XIX KIWIE 2026 · Medalla de Plata',
    type: 'concurso',
    typeLabel: 'Concurso Global',
    date: 'Jul 2026',
    location: 'Seúl, Corea del Sur',
    highlight: '2do Puesto · Delegación INDECOPI',
    summary: 'Plata internacional con el Sistema de Detección de Pesticidas en Frutas (QUIM DETECT 2).',
    photo: './images/events/kiwie.jpg',
    photoPosition: 'center 22%',
    postUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7489783338556317696/',
  },
  {
    id: 'hackathons-gemma-bioincuba',
    title: 'Build with Gemma & The Next Craft',
    type: 'concurso',
    typeLabel: 'Hackathons',
    date: 'Oct 2026',
    location: 'ESAN & UPCH',
    highlight: 'Finalista · +250 builders',
    summary: 'Doble maratón de IA: RutaSegura con Gemma 4 (GDG Lima) y reto 12h en BioIncuba UPCH.',
    photo: './images/events/hackathons.jpg',
    photoPosition: 'center 40%',
    postUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7501724831323807744/',
  },
  {
    id: 'raspberry-jam-esan',
    title: 'IX Raspberry Jam · Hinton Safe',
    type: 'ponencia',
    typeLabel: 'Ponencia',
    date: 'Jun 2026',
    location: 'Universidad ESAN',
    highlight: 'Prototipo en Raspberry Pi 5',
    summary: 'Primera ponencia mostrando servidor PostgreSQL y app móvil Ampara sobre Raspberry Pi 5.',
    photo: './images/events/raspberry.jpg',
    photoPosition: 'center 20%',
    postUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7469173382014644224/',
  },
  {
    id: 'kcd-lima-2026',
    title: 'KCD Lima 2026 · Cloud Native',
    type: 'conferencia-salida',
    typeLabel: 'Conferencia',
    date: 'Jul 2026',
    location: 'UTEC · Lima',
    highlight: 'CNCF · Kubernetes & DevSecOps',
    summary: 'Jornada de Cloud Native, GitOps y ciberseguridad con speakers internacionales.',
    photo: './images/events/kcd.jpg',
    photoPosition: 'center 40%',
    postUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7489760018272219136/',
  },
  {
    id: 'build-with-ai-lima',
    title: 'Build With AI Open Lima',
    type: 'conferencia-salida',
    typeLabel: 'Conferencia IA',
    date: 'May 2026',
    location: 'GDG Open Lima',
    highlight: 'Agentes Autónomos & Antigravity',
    summary: 'Sesiones técnicas sobre arquitecturas de agentes de IA y rediseño de flujos de desarrollo.',
    photo: './images/events/buildwithai.jpg',
    photoPosition: 'center 45%',
    postUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7467756083114139649/',
  },
  {
    id: 'acelerafest-lindley',
    title: '#AceleraFest · Planta Lindley',
    type: 'conferencia-salida',
    typeLabel: 'Salida Técnica',
    date: 'Abr 2026',
    location: 'Pucusana · Arca Continental',
    highlight: 'Automatización industrial & Networking',
    summary: 'Visita técnica a planta industrial observando automatización a gran escala y flujos de datos.',
    photo: './images/events/acelerafest.jpg',
    photoPosition: 'center 45%',
    postUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7451831701015609344/',
  },
  {
    id: 'cybergames-mtpe',
    title: 'Beca #CyberGames · Ethical Hacker',
    type: 'concurso',
    typeLabel: 'Beca & Mérito',
    date: 'Jun 2026',
    location: 'MTPE · Cisco Academy',
    highlight: '5 cursos Cisco en 10 días',
    summary: 'Culminación del programa intensivo de pentesting, Kali Linux, Red Team y Blue Team.',
    photo: './images/events/cybergames.jpg',
    photoPosition: 'center center',
    postUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7480283473770024961/',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'myleento3',
    index: '01',
    title: 'MyLeenTo3',
    subtitle: 'Percepción 3D, Compuerta Edge → VLM & Optimización Cuántica',
    period: 'Nov 2026',
    category: 'ia-cuantica',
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
    stack: ['Python', 'PyTorch', 'MoGe-2', 'React 19', 'Three.js', 'FastAPI', 'QUBO-MWIS'],
    githubUrl: 'https://github.com/dariohuerta84/MyLeenTo3',
  },
  {
    id: 'odysmedic',
    index: '02',
    title: 'OdysMedic',
    subtitle: 'Entrenamiento Clínico Adaptativo · BioIncubadora Cayetano',
    period: 'Ago 2026 – Act.',
    category: 'salud-social',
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
    stack: ['TypeScript', 'React 18', 'FastAPI', 'PostgreSQL', 'JWT/RBAC', 'Pytest'],
    githubUrl: 'https://github.com/dariohuerta84/OdysMedic',
  },
  {
    id: 'ampara',
    index: '03',
    title: 'AMPARA 2.0',
    subtitle: 'RAG Jurídico Seguro & Geolocalización Nacional',
    period: 'Jun 2026 – Act.',
    category: 'salud-social',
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
    stack: ['React Native', 'FastAPI', 'PostGIS', 'LLMs RAG', 'Docker'],
    liveOrPostUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7504193773401399296/',
    liveOrPostLabel: 'Ver ponencia UNICTEC',
  },
  {
    id: 'quim-detect2',
    index: '04',
    title: 'QUIM-DETECT 2',
    subtitle: 'Detección de Pesticidas vía Espectroscopía VIS/NIR',
    period: 'Ago – Dic 2025',
    category: 'ia-cuantica',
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
    stack: ['Python', 'Scikit-learn', 'SciPy', 'PLS-DA', 'AS7343', 'SVM'],
    githubUrl: 'https://github.com/dariohuerta84/QUIM-DETECT2',
    liveOrPostUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7489783338556317696/',
    liveOrPostLabel: 'Ver medalla KIWIE',
  },
  {
    id: 'rutasegura',
    index: '05',
    title: 'RutaSegura (HeredIAns)',
    subtitle: 'Agente de Seguridad Vial · Gemma 4 & Function Calling',
    period: 'Jul – Oct 2026',
    category: 'ia-cuantica',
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
    stack: ['Python', 'Gemma 4', 'Function Calling', 'FastAPI', 'React 19', 'Leaflet'],
    githubUrl: 'https://github.com/dariohuerta84/HeredIAns',
  },
  {
    id: 'c8286-hinton',
    index: '06',
    title: 'C8286 HPC & Gestión HINTON',
    subtitle: 'Visión Paralela POSIX/CUDA & MLOps Contenerizado',
    period: 'Feb – Nov 2026',
    category: 'sistemas',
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
    stack: ['CUDA 12.9', 'POSIX SharedMemory', 'TFLite INT8', 'NVML', 'Docker', 'Bash'],
    githubUrl: 'https://github.com/dariohuerta84/C8286-Proyecto1-Vision-Clasica-vs-CNN',
    liveOrPostUrl: 'https://github.com/dariohuerta84/gestion_hinton',
    liveOrPostLabel: 'Repo HINTON',
  },
];

export const MORE_REPOS = [
  {
    name: 'AURA',
    area: 'IA 3D · TripoSR + Three.js',
    description: 'Avatares 3D generados desde una foto con gamificación de hábitos.',
    url: 'https://github.com/dariohuerta84/AURA',
  },
  {
    name: 'Archlinux · Caelestia Shell',
    area: 'Linux · Hyprland Multi-GPU',
    description: 'Dotfiles reproducibles para workstation híbrida AMD + RTX bajo Wayland.',
    url: 'https://github.com/dariohuerta84/Archlinux',
  },
  {
    name: 'Proyecto-Calidad',
    area: 'Auditoría & KPIs',
    description: 'Control documental, checklists de auditoría e indicadores operativos.',
    url: 'https://github.com/dariohuerta84/Proyecto-Calidad',
  },
  {
    name: 'DeliverySystem',
    area: 'Logística Web',
    description: 'Gestión de órdenes, repartidores y trazabilidad de entregas.',
    url: 'https://github.com/dariohuerta84/DeliverySystem',
  },
];

export const TECH_STACK = [
  {
    group: 'IA, Visión & Cuántica',
    items: ['PyTorch / CUDA', 'MoGe-2 & YOLOE', 'Gemini / Gemma / Claude', 'RAG & Function Calling', 'QUBO-MWIS', 'Scikit-learn / TFLite'],
  },
  {
    group: 'Full-Stack & Datos',
    items: ['Python & TypeScript', 'React 19 & Three.js', 'React Native (Expo)', 'FastAPI & NestJS', 'PostgreSQL / PostGIS', 'Pytest (82+ tests)'],
  },
  {
    group: 'Ciberseguridad & Redes',
    items: ['Seguridad de la Información', 'Kali Linux & CTFs', 'Nmap & Wireshark', 'Metasploit & Burp Suite', 'OWASP Top 10', 'Linux Hardening / RBAC'],
  },
  {
    group: 'DevOps & Hardware',
    items: ['Docker & Compose', 'Arch / Ubuntu Server', 'GitHub Actions CI/CD', 'AWS EC2/S3 & Google Cloud (GCP)', 'Bash / Tmux / Nginx', 'Raspberry Pi 5 / AS7343'],
  },
  {
    group: 'Ofimática & Productividad',
    items: ['Microsoft 365', 'Excel (Avanzado)', 'Word & PowerPoint', 'Outlook', 'Google Workspace', 'Documentación Técnica'],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'moises-meza',
    author: 'Prof. Moisés Stevend Meza Rodríguez',
    role: 'Docente e Investigador · L.I.A. UPCH',
    quote:
      'Tanto como alumno y como rotante brindó bastante apoyo tanto en investigación como en el desarrollo de proyectos con criterio óptimo.',
    initials: 'MM',
  },
  {
    id: 'luis-valenzuela',
    author: 'Luis Martín Valenzuela Valer',
    role: 'Compañero · Backend & Seguridad',
    quote:
      'Darío destaca por su solidez en desarrollo backend y su rigor al validar vulnerabilidades mediante pruebas controladas de explotación. Comunica con claridad el impacto de sus hallazgos y ayuda al equipo a priorizar las correcciones.',
    initials: 'LV',
  },
  {
    id: 'victor-rivera',
    author: 'Víctor Daniel Rivera De la Torre',
    role: 'Compañero de Proyectos · UPCH',
    quote:
      'Tuve la oportunidad de trabajar con Darío en varios proyectos; puedo recalcar su disponibilidad para conseguir siempre la mejor versión posible de cualquier trabajo. Darío siempre es un participante dispuesto a quedarse una hora de más perfeccionando el entregable.',
    initials: 'VR',
  },
  {
    id: 'juan-diego',
    author: 'Juan Diego López Vega',
    role: 'Compañero de Carrera · UPCH',
    quote:
      'Es un compañero responsable, comprometido y creativo, que demuestra una gran disposición para aprender y trabajar en equipo. Destaco su dedicación y esfuerzo por obtener buenos resultados en cada proyecto.',
    initials: 'JL',
  },
  {
    id: 'tomas-mogollon',
    author: 'Tomás Del Castillo Mogollón',
    role: 'Compañero de Equipo · UPCH',
    quote:
      'Darío es un compañero de equipo excelente. Su capacidad de resolver problemas siempre marca la diferencia.',
    initials: 'TD',
  },
];

export const RECOGNITIONS = [
  {
    year: '2026',
    title: '2do Puesto (Medalla de Plata) — XIX KIWIE',
    org: 'KIWA / KIPO · Delegación INDECOPI & UPCH (Seúl)',
  },
  {
    year: '2026',
    title: 'Proyecto Incubado — OdysMedic',
    org: 'BioIncubadora Cayetano 2026 (UPCH)',
  },
  {
    year: '2026',
    title: 'Ponente Tecnológico — UNICTEC (UNI) & IX Raspberry Jam (ESAN)',
    org: 'Laboratorio de Inteligencia Artificial (L.I.A. UPCH)',
  },
  {
    year: '2026',
    title: 'Finalista — Build with Gemma (GDG Lima) & The Next Craft Hackathon',
    org: 'Universidad ESAN & BioIncuba UPCH',
  },
  {
    year: '2026',
    title: 'Beca Oficial #CyberGames_Hacker_Ético',
    org: 'MTPE & Cisco Networking Academy',
  },
];
