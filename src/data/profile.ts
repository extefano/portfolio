import type { EducationItem, ExperienceItem, FocusLens, LocalizedText, QualityGate } from './types';

export const PROFILE = {
  fullName: 'Estéfano Zappa',
  handle: 'extefano',
  email: 'zappaestefano1@gmail.com',
  whatsappNumber: '5493794140223',
  whatsappDisplay: '+54 9 379 414-0223',
  location: 'Corrientes / Resistencia, Argentina (UTC-3)',
  githubUrl: 'https://github.com/extefano',
  linkedinUrl: 'https://www.linkedin.com/in/estefanozappa/',
  englishLevel: 'B2 (Upper-Intermediate · US Eastern aligned)',
  university: 'UTN — Facultad Regional Resistencia (Ingeniería en Sistemas de Información)',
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
      es: 'AI-Native Frontend · TypeScript & Next.js · AWS Cloud · UTN Systems Engineering',
      en: 'AI-Native Frontend · TypeScript & Next.js · AWS Cloud · UTN Systems Engineering',
    },
    headline: {
      es: 'Construyo interfaces Next.js y sistemas Cloud con disciplina de ingeniería agéntica.',
      en: 'I build Next.js interfaces and Cloud systems with agentic engineering discipline.',
    },
    lead: {
      es: 'Personal de Sistemas en la Dirección General de Catastro y Cartografía de Corrientes (PostgreSQL/PostGIS, SIG e infraestructura), estudiante de Ingeniería en Sistemas (UTN), becario de investigación en MCP/IA y ex-pasante de DataCenter en Ecom Chaco. Combino Claude Code + SDD, TypeScript estricto y AWS Cloud para entregar software auditable.',
      en: 'Systems Engineer at the Provincial Cadastre & Cartography Directorate of Corrientes (PostgreSQL/PostGIS, GIS & infrastructure), UTN Systems Engineering student, MCP/AI Research Fellow, and former DataCenter Intern at Ecom Chaco. I combine Claude Code + SDD, strict TypeScript, and AWS Cloud to ship auditable software.',
    },
    cvSummary: {
      es: 'Personal de Sistemas en la Dirección General de Catastro y Cartografía de Corrientes e Ingeniero en Sistemas en formación (UTN FRRe). Especializado en Frontend Next.js/TypeScript con Claude Code (SDD/TDD y quality gates), bases de datos PostgreSQL/PostGIS, servidores MCP y arquitectura Cloud AWS/Infraestructura (ex Ecom Chaco).',
      en: 'Systems Engineer at the Provincial Cadastre & Cartography Directorate of Corrientes and Systems Engineering candidate (UTN FRRe). Focused on Next.js/TypeScript Frontend with Claude Code (SDD/TDD & quality gates), PostgreSQL/PostGIS, MCP servers, and AWS Cloud/Infrastructure (formerly Ecom Chaco).',
    },
  },
  fintech: {
    label: { es: 'Fintech & Frontend', en: 'Fintech & Frontend' },
    kicker: {
      es: 'Next.js 15/16 · TypeScript Estricto · Claude Code Workflow · UI de Precisión',
      en: 'Next.js 15/16 · Strict TypeScript · Claude Code Workflow · Precision UI',
    },
    headline: {
      es: 'Frontend Next.js & TypeScript diseñado para entornos donde el detalle no puede fallar.',
      en: 'Next.js & TypeScript Frontend engineered for products where precision cannot break.',
    },
    lead: {
      es: 'Trabajo todos los días con Claude Code, CLAUDE.md, AGENTS.md y 8 quality gates (typecheck sin any, ESLint 0 warnings, Vitest, a11y). Me enfoco en leer y auditar cada patrón, diseñar componentes custom limpios y cuidar flujos críticos financieros (escrow USDC, multi-moneda ARS/USD y estados deterministas).',
      en: 'I ship daily with Claude Code, CLAUDE.md, AGENTS.md, and 8 quality gates (zero-any strict TS, ESLint 0 warnings, Vitest, a11y). I focus on critically reviewing AI-assisted code, crafting clean custom components, and safeguarding financial flows (USDC escrow, multi-currency ARS/USD, deterministic UI state).',
    },
    cvSummary: {
      es: 'Desarrollador Frontend orientado a Fintech (Next.js 15/16, React 19, TypeScript estricto) con flujo diario en Claude Code, SDD/TDD y 8 quality gates. Experiencia construyendo sistemas con escrow USDC, catálogos multi-moneda y librerías de componentes custom sobre Radix UI/Supabase.',
      en: 'Fintech-oriented Frontend Developer (Next.js 15/16, React 19, strict TypeScript) shipping with Claude Code, SDD/TDD, and 8 quality gates. Built production apps with USDC escrow flows, multi-currency catalogs, and custom Radix UI/Supabase component systems.',
    },
  },
  cloud: {
    label: { es: 'Cloud & AWS', en: 'Cloud & AWS' },
    kicker: {
      es: 'AWS Lambda · S3 Medallion · SSM/OIDC CI/CD · Docker · DataCenter 99.9%',
      en: 'AWS Lambda · S3 Medallion · SSM/OIDC CI/CD · Docker · DataCenter 99.9%',
    },
    headline: {
      es: 'Arquitectura AWS end-to-end, pipelines Medallion y automatización de infraestructura.',
      en: 'End-to-end AWS architecture, Medallion pipelines, and infrastructure automation.',
    },
    lead: {
      es: 'Lideré la conexión completa en AWS del proyecto Olist Bootcamp 5.0 (EventBridge, Lambda Python 3.14, S3, SSM + OIDC sin SSH, EC2 Docker, PostgreSQL 16 DW, Caddy HTTPS y Amazon Bedrock). En Ecom Chaco opero FortiGate, MikroTik, VMware, Docker y automatización crítica.',
      en: 'Architected the full AWS integration for Olist Bootcamp 5.0 (EventBridge, Python 3.14 Lambda, S3, keyless OIDC/SSM CI/CD, EC2 Docker, PostgreSQL 16 DW, Caddy HTTPS, and Amazon Bedrock). At Ecom Chaco I operate FortiGate, MikroTik, VMware, Docker, and critical automation.',
    },
    cvSummary: {
      es: 'Ingeniero Cloud & Infraestructura en formación (UTN) con experiencia práctica en AWS (EventBridge, Lambda, S3 Medallion, EC2, SSM/OIDC, CloudWatch, SNS, Bedrock) y operación de DataCenter en Ecom Chaco (Fortinet, MikroTik, VMware, Docker, Kubernetes, 99.9% uptime).',
      en: 'Cloud & Infrastructure Engineer in training (UTN) with hands-on AWS delivery (EventBridge, Lambda, S3 Medallion, EC2, OIDC/SSM, CloudWatch, SNS, Bedrock) and DataCenter operations at Ecom Chaco (Fortinet, MikroTik, VMware, Docker, Kubernetes, 99.9% uptime).',
    },
  },
  ai: {
    label: { es: 'Claude Code & MCP', en: 'Claude Code & MCP' },
    kicker: {
      es: 'Claude Code Headless · Model Context Protocol · SDD & Harness Engineering',
      en: 'Claude Code Headless · Model Context Protocol · SDD & Harness Engineering',
    },
    headline: {
      es: 'Ingeniería asistida por IA: servidores MCP, code review headless y Spec-Driven Dev.',
      en: 'AI-native engineering: MCP servers, headless code review, and Spec-Driven Dev.',
    },
    lead: {
      es: 'Construyo servidores MCP en Python/Docker para investigación científica en UTN (InfoStat y Jamovi), sistemas de revisión automática de PRs con Claude Code en modo headless (AnalyXer) y workflows cross-tool con CLAUDE.md, SDD, TDD y RTK.',
      en: 'I build Python/Docker MCP servers for UTN research (InfoStat & Jamovi), automated PR review pipelines powered by headless Claude Code (AnalyXer), and cross-tool workflows using CLAUDE.md, SDD, TDD, and RTK.',
    },
    cvSummary: {
      es: 'Desarrollador AI-Native & Becario de Investigación UTN (G.I.E.S.I.N.). Experiencia diseñando servidores MCP (Python/Docker), pipelines de code review automatizados con Claude Code headless, Spec-Driven Development y asistentes RAG con Amazon Bedrock.',
      en: 'AI-Native Developer & UTN Research Fellow (G.I.E.S.I.N.). Built production MCP servers (Python/Docker), headless Claude Code PR review pipelines, Spec-Driven Development harnesses, and Amazon Bedrock AI assistants.',
    },
  },
};

export const HERO_METRICS = [
  {
    value: '17',
    label: { es: 'Proyectos curados y verificables', en: 'Curated, verifiable projects' },
  },
  {
    value: '8 Gates',
    label: { es: 'CI/CD: TS, ESLint, Tests, a11y, Gitleaks', en: 'CI/CD: TS, ESLint, Tests, a11y, Gitleaks' },
  },
  {
    value: '1.55M+',
    label: { es: 'Filas procesadas en AWS Medallion', en: 'Rows processed in AWS Medallion' },
  },
  {
    value: '99.9%',
    label: { es: 'Uptime en operación de infraestructura', en: 'Uptime in infrastructure ops' },
  },
];

export const QUALITY_GATES: QualityGate[] = [
  {
    id: 'typecheck',
    name: 'Strict TypeScript',
    command: 'tsc --noEmit',
    purpose: {
      es: 'Cero any y tipos de dominio verificados en compilación.',
      en: 'Zero any and compile-time verified domain contracts.',
    },
  },
  {
    id: 'lint',
    name: 'Zero-Warning Lint',
    command: 'eslint . --max-warnings=0',
    purpose: {
      es: 'Patrones consistentes de React Hooks y arquitectura.',
      en: 'Consistent React Hooks and architecture patterns.',
    },
  },
  {
    id: 'tests',
    name: 'Automated Tests',
    command: 'vitest run / node --test',
    purpose: {
      es: 'TDD sobre lógica financiera, filtros y transformaciones.',
      en: 'TDD on financial logic, filters, and transformations.',
    },
  },
  {
    id: 'doctor',
    name: 'React & Bundle Health',
    command: 'react-doctor + next build',
    purpose: {
      es: 'Sin anti-patrones de re-render ni fugas de cliente/servidor.',
      en: 'No re-render anti-patterns or client/server leaks.',
    },
  },
  {
    id: 'security',
    name: 'Secrets & RLS Audit',
    command: 'gitleaks + RLS policies',
    purpose: {
      es: 'Bloqueo de credenciales en git y aislamiento en Supabase/DB.',
      en: 'Blocks leaked secrets in git and enforces DB RLS.',
    },
  },
  {
    id: 'a11y',
    name: 'Lighthouse & a11y',
    command: 'lhci autorun',
    purpose: {
      es: 'Accesibilidad, contraste y performance verificados.',
      en: 'Verified accessibility, contrast, and performance.',
    },
  },
  {
    id: 'spec',
    name: 'CLAUDE.md / SDD',
    command: 'Spec → Plan → Harness',
    purpose: {
      es: 'Contexto canónico para agentes y lectura crítica humana.',
      en: 'Canonical agent context paired with human code review.',
    },
  },
  {
    id: 'cd',
    name: 'Keyless CI/CD',
    command: 'GitHub Actions OIDC',
    purpose: {
      es: 'Despliegue reproducible en AWS SSM, Vercel o Cloud Run.',
      en: 'Reproducible deploys to AWS SSM, Vercel, or Cloud Run.',
    },
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'catastro-corrientes',
    role: {
      es: 'Personal de Sistemas — Infraestructura, Desarrollo & SIG',
      en: 'Systems Engineer — Infrastructure, Software & GIS',
    },
    organization: 'Dirección General de Catastro y Cartografía de la Provincia de Corrientes',
    location: 'Corrientes, Argentina',
    period: { es: 'Nov 2026 – Actualidad', en: 'Nov 2026 – Present' },
    focusTags: ['cloud', 'fintech', 'ai'],
    bullets: {
      es: [
        'Administración de sistemas, servidores y redes internas del organismo asegurando continuidad operativa y seguridad de servicios críticos.',
        'Desarrollo y mantenimiento de software interno, scripts de automatización y optimización de bases de datos relacionales y espaciales (PostgreSQL, PostGIS y SQL).',
        'Gestión y modernización de sistemas geoespaciales y cartográficos (SIG, QGIS y mapas digitales) para procesos catastrales provinciales.',
      ],
      en: [
        'Administer institutional systems, servers, and internal networks ensuring operational continuity and security across critical services.',
        'Develop and maintain internal software, automation scripts, and relational/spatial databases (PostgreSQL, PostGIS, and SQL).',
        'Manage and modernize geospatial and cartographic platforms (GIS, QGIS, and digital mapping workflows) for provincial cadastral operations.',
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
        'Operación y hardening de redes empresariales con Fortinet FortiGate, MikroTik, VPNs Site-to-Site y virtualización VMware manteniendo 99.9% de disponibilidad.',
        'Automatización operativa con Bash, PowerShell, Python y Docker, reduciendo en >60% tareas repetitivas de inventariado (Net-Scanner) y monitoreo de energía crítica (UPS SRT 10000).',
        'Estandarización de entornos reproducibles en Docker/PostgreSQL con tiempos de aprovisionamiento menores a 2 minutos.',
      ],
      en: [
        'Operated and hardened enterprise networks using Fortinet FortiGate, MikroTik, Site-to-Site VPNs, and VMware virtualization at 99.9% uptime.',
        'Built Bash, PowerShell, Python, and Docker automation cutting repetitive inventory (Net-Scanner) and critical power monitoring (UPS SRT 10000) overhead by >60%.',
        'Standardized reproducible Docker/PostgreSQL environments reducing environment spin-up times to under 2 minutes.',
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
