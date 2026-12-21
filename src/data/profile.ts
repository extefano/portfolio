import type {
  EducationItem,
  ExperienceItem,
  FocusLens,
  LinkedInPreview,
  LocalizedText,
  QualityGate,
} from './types';

export const PROFILE = {
  fullName: 'Estéfano Zappa',
  handle: 'extefano',
  email: 'zappaestefano1@gmail.com',
  location: 'Corrientes / Resistencia, Argentina (UTC-3)',
  githubUrl: 'https://github.com/extefano',
  linkedinUrl: 'https://www.linkedin.com/in/estefanozappa/',
  englishLevel: 'B2 — working proficiency (overlap horario US Eastern · UTC-3)',
  university: 'UTN — Facultad Regional Resistencia (Estudiante avanzado de Ing. en Sistemas)',
} as const;

export const LENS_COPY: Record<
  FocusLens,
  {
    label: LocalizedText;
    kicker: LocalizedText;
    headline: LocalizedText;
    lead: LocalizedText;
    cvSummary: LocalizedText;
  }
> = {
  all: {
    label: { es: 'Perfil Completo', en: 'Full Profile' },
    kicker: {
      es: 'Frontend Next.js & TypeScript · AWS Cloud & Docker · Estudiante avanzado de Ing. en Sistemas (UTN)',
      en: 'Next.js & TypeScript Frontend · AWS Cloud & Docker · Senior Systems Engineering Student (UTN)',
    },
    headline: {
      es: 'Desarrollo aplicaciones Next.js/TypeScript e infraestructura AWS verificable en producción.',
      en: 'I build Next.js/TypeScript applications and production AWS cloud infrastructure.',
    },
    lead: {
      es: 'Personal de Sistemas en la Dirección General de Catastro y Cartografía de Corrientes (PostgreSQL/PostGIS, SIG y redes), estudiante avanzado de Ing. en Sistemas (UTN-FRRe), becario de investigación en MCP/IA y ex-pasante de Infraestructura en Ecom Chaco S.A. Trabajo con TypeScript estricto, AWS, Docker, PostgreSQL y workflows con Claude Code.',
      en: 'Systems Specialist at the Provincial Cadastre & Cartography Directorate of Corrientes (PostgreSQL/PostGIS, GIS & networks), senior Systems Engineering student (UTN-FRRe), MCP/AI Research Fellow, and former Infrastructure Intern at Ecom Chaco S.A. Focused on strict TypeScript, AWS, Docker, PostgreSQL, and Claude Code workflows.',
    },
    cvSummary: {
      es: 'Personal de Sistemas en la Dirección General de Catastro y Cartografía de Corrientes y estudiante avanzado de Ingeniería en Sistemas (UTN FRRe). Especializado en Frontend Next.js/TypeScript, pipelines Cloud en AWS (Lambda, S3, SSM/OIDC, EC2 Docker), bases de datos PostgreSQL/PostGIS, servidores MCP y automatización con CI/CD.',
      en: 'Systems Specialist at the Provincial Cadastre & Cartography Directorate of Corrientes and senior Systems Engineering student (UTN FRRe). Focused on Next.js/TypeScript Frontend, AWS Cloud pipelines (Lambda, S3, OIDC/SSM, EC2 Docker), PostgreSQL/PostGIS, MCP servers, and CI/CD automation.',
    },
  },
  fintech: {
    label: { es: 'Fintech & Frontend', en: 'Fintech & Frontend' },
    kicker: {
      es: 'Next.js 15/16 · TypeScript Estricto · React 19 · Claude Code & Testing',
      en: 'Next.js 15/16 · Strict TypeScript · React 19 · Claude Code & Testing',
    },
    headline: {
      es: 'Frontend Next.js & TypeScript con validación estricta para flujos críticos.',
      en: 'Next.js & TypeScript Frontend with strict validation for critical flows.',
    },
    lead: {
      es: 'Trabajo diariamente con TypeScript estricto (sin any), React 19, Claude Code + CLAUDE.md, ESLint y tests automatizados. Experiencia construyendo flujos con escrow USDC (Muunar sobre Supabase RLS), marketplaces con Prisma/HeroUI (Paciscore) y cotizadores multi-moneda ARS/USD.',
      en: 'I ship daily with strict TypeScript (zero any), React 19, Claude Code + CLAUDE.md, ESLint, and automated tests. Built USDC escrow flows (Muunar on Supabase RLS), Prisma/HeroUI marketplaces (Paciscore), and ARS/USD multi-currency tools.',
    },
    cvSummary: {
      es: 'Desarrollador Frontend orientado a Fintech (Next.js 15/16, React 19, TypeScript estricto) con flujo diario en Claude Code, SDD/TDD y CI automatizado. Experiencia en escrow USDC (Supabase RLS), marketplaces full-stack (Prisma/HeroUI) y catálogos multi-moneda.',
      en: 'Fintech-oriented Frontend Developer (Next.js 15/16, React 19, strict TypeScript) shipping with Claude Code, SDD/TDD, and automated CI. Built USDC escrow flows (Supabase RLS), full-stack marketplaces (Prisma/HeroUI), and multi-currency catalogs.',
    },
  },
  cloud: {
    label: { es: 'Cloud & AWS', en: 'Cloud & AWS' },
    kicker: {
      es: 'AWS Lambda · S3 Medallion · OIDC + SSM CI/CD · Docker · PostgreSQL · Linux',
      en: 'AWS Lambda · S3 Medallion · OIDC + SSM CI/CD · Docker · PostgreSQL · Linux',
    },
    headline: {
      es: 'Arquitectura AWS end-to-end, pipelines de datos y automatización de infraestructura.',
      en: 'End-to-end AWS architecture, data pipelines, and infrastructure automation.',
    },
    lead: {
      es: 'Lideré la arquitectura y conexión completa en AWS de Olist Bootcamp 5.0 (EventBridge, Lambda Python 3.14, S3 Medallion, despliegue keyless OIDC + AWS SSM sin SSH, EC2 Docker, PostgreSQL 16 DW, Caddy HTTPS y Amazon Bedrock). Experiencia en redes y servidores en Catastro Corrientes y Ecom Chaco S.A.',
      en: 'Architected the full AWS integration for Olist Bootcamp 5.0 (EventBridge, Python 3.14 Lambda, S3 Medallion, keyless OIDC + AWS SSM deploys without SSH, EC2 Docker, PostgreSQL 16 DW, Caddy HTTPS, and Amazon Bedrock). Hands-on server and network ops at Catastro Corrientes and Ecom Chaco S.A.',
    },
    cvSummary: {
      es: 'Estudiante avanzado de Ing. en Sistemas (UTN) y Personal de Sistemas en Catastro Corrientes. Experiencia práctica en AWS (EventBridge, Lambda, S3 Medallion, EC2, OIDC/SSM, CloudWatch, SNS, Bedrock), PostgreSQL/PostGIS, Docker y operación de infraestructura en Ecom Chaco (FortiGate, MikroTik, VMware).',
      en: 'Senior Systems Engineering student (UTN) and Systems Specialist at Catastro Corrientes. Hands-on AWS delivery (EventBridge, Lambda, S3 Medallion, EC2, OIDC/SSM, CloudWatch, SNS, Bedrock), PostgreSQL/PostGIS, Docker, and infrastructure ops at Ecom Chaco (FortiGate, MikroTik, VMware).',
    },
  },
  ai: {
    label: { es: 'Claude Code & MCP', en: 'Claude Code & MCP' },
    kicker: {
      es: 'Claude Code Headless · Model Context Protocol (MCP) · Python · Docker · TDD',
      en: 'Claude Code Headless · Model Context Protocol (MCP) · Python · Docker · TDD',
    },
    headline: {
      es: 'Servidores MCP, revisión automatizada de PRs con Claude Code y Spec-Driven Dev.',
      en: 'MCP servers, automated PR review with Claude Code, and Spec-Driven Dev.',
    },
    lead: {
      es: 'Desarrollo servidores MCP en Python/Docker para análisis estadístico científico en UTN (InfoStat y Jamovi), pipelines de revisión automática de PRs con Claude Code Headless en Docker sandbox (AnalyXer) y flujos TDD/SDD con CLAUDE.md.',
      en: 'I build Python/Docker MCP servers for UTN statistical research (InfoStat & Jamovi), automated PR review pipelines powered by headless Claude Code in Docker sandboxes (AnalyXer), and TDD/SDD workflows with CLAUDE.md.',
    },
    cvSummary: {
      es: 'Desarrollador Backend/AI & Becario de Investigación UTN (G.I.E.S.I.N.). Experiencia diseñando servidores MCP (Python/Docker), pipelines de code review automatizados con Claude Code headless, Spec-Driven Development y asistentes SQL sobre Amazon Bedrock.',
      en: 'Backend/AI Developer & UTN Research Fellow (G.I.E.S.I.N.). Built Python/Docker MCP servers, headless Claude Code PR review pipelines, Spec-Driven Development harnesses, and Amazon Bedrock SQL assistants.',
    },
  },
};

export const HERO_METRICS = [
  {
    value: '5 Casos',
    label: {
      es: 'Proyectos insignia + laboratorio de demos',
      en: 'Flagship engineering cases + demo lab',
    },
  },
  {
    value: 'CI Real',
    label: {
      es: 'GitHub Actions: TS, ESLint, Tests, Build y Gitleaks',
      en: 'GitHub Actions: TS, ESLint, Tests, Build & Gitleaks',
    },
  },
  {
    value: '1.55M filas',
    label: {
      es: 'Dataset Olist (Kaggle) en AWS S3 Medallion',
      en: 'Olist (Kaggle) dataset in AWS S3 Medallion',
    },
  },
  {
    value: 'AWS + Linux',
    label: {
      es: 'Lambda, S3, EC2 Docker, OIDC/SSM y PostgreSQL',
      en: 'Lambda, S3, EC2 Docker, OIDC/SSM & PostgreSQL',
    },
  },
];

export const QUALITY_GATES: QualityGate[] = [
  {
    id: 'typecheck',
    name: 'Strict TypeScript',
    scope: { es: '(CI en este repo)', en: '(CI in this repo)' },
    badge: 'PASS',
    command: 'npm run typecheck (tsc --noEmit)',
    purpose: {
      es: 'Cero any y tipos de dominio verificados en cada push vía GitHub Actions.',
      en: 'Zero any and compile-time verified domain contracts on every push via GitHub Actions.',
    },
  },
  {
    id: 'lint',
    name: 'ESLint 0 Warnings',
    scope: { es: '(CI en este repo)', en: '(CI in this repo)' },
    badge: 'PASS',
    command: 'npm run lint (eslint --max-warnings=0)',
    purpose: {
      es: 'Reglas de Next.js, React Hooks y accesibilidad ejecutadas automáticamente en CI.',
      en: 'Next.js, React Hooks, and accessibility rules enforced automatically in CI.',
    },
  },
  {
    id: 'tests',
    name: 'Tests Automatizados',
    scope: { es: '(CI en este repo)', en: '(CI in this repo)' },
    badge: 'PASS',
    command: 'npm test (node --test + integridad de datos)',
    purpose: {
      es: 'Verifica filtros, cálculos financieros, privacidad (sin PII) y validez de enlaces.',
      en: 'Verifies filters, financial math, privacy guards (zero PII), and link integrity.',
    },
  },
  {
    id: 'build',
    name: 'Build Estático & Bundle',
    scope: { es: '(CI en este repo)', en: '(CI in this repo)' },
    badge: 'PASS',
    command: 'npm run build (next build export)',
    purpose: {
      es: 'Garantiza prerender limpio sin errores de hidratación ni rutas rotas.',
      en: 'Guarantees clean static prerendering with zero broken routes or hydration errors.',
    },
  },
  {
    id: 'security',
    name: 'Secret Scan',
    scope: { es: '(GitHub Actions)', en: '(GitHub Actions)' },
    badge: 'PASS',
    command: 'gitleaks/gitleaks-action@v2',
    purpose: {
      es: 'Bloqueo automático de credenciales o tokens en commits y Pull Requests.',
      en: 'Automatically blocks leaked credentials or tokens in commits and Pull Requests.',
    },
  },
  {
    id: 'cd',
    name: 'Keyless OIDC + SSM',
    scope: { es: '(en Olist AWS)', en: '(in Olist AWS)' },
    badge: 'VERIFIED',
    command: 'GitHub Actions OIDC → aws ssm send-command',
    purpose: {
      es: 'Patrón implementado en tpi-bootcamp-devlight-5.0: despliegues sin llaves AWS ni puerto SSH.',
      en: 'Pattern implemented in tpi-bootcamp-devlight-5.0: zero static AWS keys and zero open SSH ports.',
    },
  },
  {
    id: 'lhci',
    name: 'Lighthouse CI & A11y',
    scope: { es: '(en Paciscore y Muunar)', en: '(in Paciscore & Muunar)' },
    badge: 'PASS',
    command: 'pnpm lhci (PWA, Accessibility & Performance)',
    purpose: {
      es: 'Auditoría automatizada de accesibilidad WCAG, métricas de rendimiento y manifest PWA.',
      en: 'Automated WCAG accessibility, Core Web Vitals performance, and PWA manifest verification.',
    },
  },
  {
    id: 'db-rls',
    name: 'Atlas DB & RLS Lint',
    scope: { es: '(en Paciscore y Muunar)', en: '(in Paciscore & Muunar)' },
    badge: 'VERIFIED',
    command: 'atlas migrate lint + Supabase RLS check',
    purpose: {
      es: 'Valida migraciones SQL idempotentes sin bloqueos destructivos y Row Level Security activa.',
      en: 'Validates non-destructive idempotent SQL migrations and mandatory Row Level Security policies.',
    },
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'catastro-corrientes',
    role: {
      es: 'Personal de Sistemas — Infraestructura, Desarrollo & SIG',
      en: 'Systems Specialist — Infrastructure, Software & GIS',
    },
    organization: 'Dirección General de Catastro y Cartografía de la Provincia de Corrientes',
    location: 'Corrientes, Argentina',
    period: { es: 'Nov 2026 – Actualidad', en: 'Nov 2026 – Present' },
    focusTags: ['cloud', 'fintech', 'ai'],
    bullets: {
      es: [
        'Administro servidores Linux/Windows y redes internas del organismo, manteniendo la continuidad operativa de servicios catastrales.',
        'Desarrollo herramientas internas, scripts de automatización y consultas/índices sobre bases de datos relacionales y espaciales (PostgreSQL, PostGIS y SQL).',
        'Mantengo y modernizo flujos de trabajo geoespaciales y cartográficos (SIG, QGIS y capas digitales provinciales).',
      ],
      en: [
        'Administer institutional Linux/Windows servers and internal networks supporting provincial cadastral operations.',
        'Build internal tools, automation scripts, and queries/indexes on relational and spatial databases (PostgreSQL, PostGIS, and SQL).',
        'Maintain and modernize geospatial and cartographic workflows (GIS, QGIS, and provincial digital map layers).',
      ],
    },
  },
  {
    id: 'ecom-chaco',
    role: {
      es: 'Pasante Área Infraestructura y DataCenter',
      en: 'Infrastructure & DataCenter Technical Intern',
    },
    organization: 'Ecom Chaco S.A.',
    location: 'Resistencia, Chaco',
    period: { es: 'Jun 2025 – Oct 2026', en: 'Jun 2025 – Oct 2026' },
    focusTags: ['cloud'],
    bullets: {
      es: [
        'Operé y apliqué hardening en redes empresariales con Fortinet FortiGate, MikroTik, VPNs Site-to-Site y virtualización VMware.',
        'Automaticé el inventariado de subredes/firmware con PowerShell (Net-Scanner) y el monitoreo SNMP de UPS de 10 kVA con Python y alertas Telegram (Bot-UPS).',
        'Estandaricé entornos reproducibles con Docker Compose y PostgreSQL reduciendo el aprovisionamiento local a menos de 2 minutos.',
      ],
      en: [
        'Operated and hardened enterprise networks using Fortinet FortiGate, MikroTik, Site-to-Site VPNs, and VMware virtualization.',
        'Automated subnet/firmware inventory with PowerShell (Net-Scanner) and 10 kVA UPS SNMP alerting with Python + Telegram (Bot-UPS).',
        'Standardized reproducible Docker Compose + PostgreSQL environments cutting local provisioning to under 2 minutes.',
      ],
    },
  },
  {
    id: 'utn-giesin',
    role: {
      es: 'Becario UTN-BAR de Investigación en IA Agéntica & Datos (G.I.E.S.I.N.)',
      en: 'UTN-BAR Research Fellow — Agentic AI & Data (G.I.E.S.I.N.)',
    },
    organization: 'UTN — Facultad Regional Resistencia',
    location: 'Resistencia, Chaco',
    period: { es: 'Abr 2024 – Actualidad', en: 'Apr 2024 – Present' },
    focusTags: ['ai', 'cloud'],
    bullets: {
      es: [
        'Diseño e implementación de servidores Model Context Protocol (MCP-Infostat y MCP-Jamovi) en Python y Docker para conectar agentes de IA con análisis estadístico real.',
        'Análisis cuantitativo masivo y automatización de flujos de datos reproducibles bajo metodología Spec-Driven Development.',
      ],
      en: [
        'Designed and implemented Model Context Protocol servers (MCP-Infostat & MCP-Jamovi) in Python and Docker enabling AI agents to run real statistical workflows.',
        'Massive quantitative dataset analysis and reproducible pipelines using Spec-Driven Development.',
      ],
    },
  },
  {
    id: 'bootcamp-devlights',
    role: {
      es: 'Arquitecto Cloud AWS & Integración IA — Bootcamp Data & Cloud 5.0',
      en: 'AWS Cloud Architect & AI Integration — Data & Cloud Bootcamp 5.0',
    },
    organization: 'Devlights Bootcamp 5.0 (Proyecto Olist)',
    location: 'Corrientes / Remoto',
    period: { es: '2026', en: '2026' },
    focusTags: ['cloud', 'ai', 'fintech'],
    bullets: {
      es: [
        'Lideré la conexión integral en AWS: EventBridge, Lambda Python 3.14, S3 Data Lake Medallion (1.55M+ registros), EC2 Docker, PostgreSQL 16 DW, Metabase, Caddy HTTPS (/QA/) y Amazon Bedrock.',
        'Implementé CI/CD completo con GitHub Actions + OIDC + AWS SSM sin SSH, caché LRU resiliente para Bedrock y PWA responsive.',
      ],
      en: [
        'Led end-to-end AWS cloud integration: EventBridge, Python 3.14 Lambda, S3 Medallion Lake (1.55M+ rows), EC2 Docker, PostgreSQL 16 DW, Metabase, Caddy HTTPS (/QA/), and Amazon Bedrock.',
        'Built keyless GitHub Actions + OIDC + AWS SSM CI/CD, resilient LRU caching for Bedrock, and responsive PWA dashboards.',
      ],
    },
  },
  {
    id: 'utn-docencia',
    role: {
      es: 'Becario Tutor & Ayudante de Cátedra (Arquitectura de Computadoras)',
      en: 'Academic Tutor & Teaching Assistant (Computer Architecture)',
    },
    organization: 'UTN — Facultad Regional Resistencia',
    location: 'Resistencia, Chaco',
    period: { es: 'Ago 2024 – Jun 2025', en: 'Aug 2024 – Jun 2025' },
    focusTags: ['fintech', 'ai'],
    bullets: {
      es: [
        'Acompañamiento técnico y clases prácticas en Arquitectura de Computadoras y Tutorías UTN, traduciendo conceptos complejos en explicaciones claras para equipos y pares.',
      ],
      en: [
        'Delivered practical lab sessions in Computer Architecture and peer technical mentoring, strengthening technical communication and code review clarity.',
      ],
    },
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: 'Universidad Tecnológica Nacional (UTN — FRRe)',
    degree: {
      es: 'Ingeniería en Sistemas de Información',
      en: 'B.S. in Information Systems Engineering',
    },
    period: { es: 'En curso (Resistencia, Chaco)', en: 'In progress (Argentina)' },
    details: {
      es: 'Enfoque en arquitectura de software, bases de datos, redes e inteligencia artificial aplicada.',
      en: 'Focused on software architecture, databases, networking, and applied AI engineering.',
    },
  },
  {
    institution: 'Alura Latam — Oracle Next Education (ONE)',
    degree: {
      es: 'Formación Desarrollo Web, Java OOP/APIs & Terminal Linux',
      en: 'Web Development, Java OOP/APIs & Linux CLI Program',
    },
    period: { es: '2024 – 2025', en: '2024 – 2025' },
    details: {
      es: 'Certificaciones en Lógica JS/HTML/CSS, Java Orientación a Objetos, Consumo de APIs HTTP/JSON y Linux CLI.',
      en: 'Certified in JS/HTML/CSS, Java OOP, HTTP/JSON API integration, and Linux CLI scripting.',
    },
  },
];

export const LINKEDIN_PREVIEW: LinkedInPreview = {
  url: PROFILE.linkedinUrl,
  vanity: 'estefanozappa',
  handle: 'linkedin.com/in/estefanozappa',
  fullName: PROFILE.fullName,
  headline: {
    es: 'Full-Stack & Cloud Engineer · Next.js / TypeScript / AWS · AI Workflows (MCP) · Ing. en Sistemas (UTN)',
    en: 'Full-Stack & Cloud Engineer · Next.js / TypeScript / AWS · AI Workflows (MCP) · Systems Engineering (UTN)',
  },
  location: {
    es: 'Corrientes / Resistencia, Argentina · Remoto (UTC-3)',
    en: 'Corrientes / Resistencia, Argentina · Remote (UTC-3)',
  },
  currentRole: {
    es: 'Personal de Sistemas · Catastro Corrientes',
    en: 'Systems Specialist · Catastro Corrientes',
  },
  education: {
    es: 'UTN — Facultad Regional Resistencia',
    en: 'UTN — Resistencia Regional Faculty',
  },
  availability: {
    es: 'Open to Work · AR / Remoto Global',
    en: 'Open to Work · Global Remote (US ET overlap)',
  },
  bannerSrc: '/linkedin-banner.jpg',
  avatarSrc: '/linkedin-avatar.png',
  bannerLabel: {
    es: 'Build · Ship · Scale on Cloud',
    en: 'Build · Ship · Scale on Cloud',
  },
  highlights: {
    es: ['Next.js & TS', 'AWS Cloud', 'Inglés B2', 'UTC-3 · US ET'],
    en: ['Next.js & TS', 'AWS Cloud', 'English B2', 'UTC-3 · US ET'],
  },
};
