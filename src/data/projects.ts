import type { ProjectRecord } from './types';

export const PROJECTS: ProjectRecord[] = [
  {
    id: 'muunar-escrow',
    slug: 'muunar-escrow',
    title: 'Muunar (Vaquera) — Trazabilidad EUDR & Escrow USDC',
    year: '2026',
    featured: true,
    categories: ['nextjs-ts', 'claude-ai'],
    subtitle: {
      es: 'Plataforma Fintech/AgroTech en Next.js 16 + Supabase RLS + liquidaciones Escrow USDC (Stellar Soroban & migración Hedera)',
      en: 'Fintech/AgroTech platform in Next.js 16 + Supabase RLS + USDC Escrow settlements (Stellar Soroban & Hedera migration)',
    },
    plainSummary: {
      es: 'Ayuda a productores agropecuarios a demostrar el origen de su mercadería para exportar a Europa y cobrar de forma segura con un depósito en garantía digital que se libera al cumplir la entrega.',
      en: 'Helps agricultural producers prove product origin for European exports and get paid safely through a digital escrow deposit released upon delivery.',
    },
    plainRole: {
      es: 'Desarrollé la interfaz principal, protegí los datos para que cada usuario vea solo su información y migré el sistema de pagos entre dos redes digitales.',
      en: 'Built the main interface, isolated each user’s private data at the database level, and migrated the payment layer between two digital networks.',
    },
    problemAndImpact: {
      es: 'Resuelve la verificación exportadora EUDR y la liquidación financiera segura entre compradores y productores mediante contratos de escrow en USDC, evitando intermediación opaca y fallos de conciliación.',
      en: 'Solves EUDR export traceability and trustless settlement between buyers and producers through USDC escrow contracts, removing opaque intermediaries and reconciliation errors.',
    },
    myRole: {
      es: 'Arquitectura Frontend en Next.js 16 App Router + TypeScript estricto, políticas RLS en Supabase, documentación operativa en AGENTS.md y portabilidad de la capa blockchain de Stellar Soroban a Hedera Agent Kit.',
      en: 'Frontend architecture in Next.js 16 App Router + strict TypeScript, Supabase RLS policies, AGENTS.md agentic workflow, and blockchain layer migration from Stellar Soroban to Hedera Agent Kit.',
    },
    architectureHighlights: {
      es: [
        'Next.js 16 (Server Components por defecto) + React 19 + TypeScript estricto.',
        'Migraciones SQL versionadas con Row Level Security (RLS) obligatorio en cada tabla.',
        'Pipeline de calidad con Vitest, ESLint (--max-warnings=0), Gitleaks y Lighthouse CI.',
      ],
      en: [
        'Next.js 16 (Server Components by default) + React 19 + strict TypeScript.',
        'Versioned SQL migrations enforcing Row Level Security (RLS) on every table.',
        'Quality pipeline with Vitest, ESLint (--max-warnings=0), Gitleaks, and Lighthouse CI.',
      ],
    },
    stack: ['Next.js 16', 'TypeScript', 'React 19', 'Supabase RLS', 'USDC Escrow', 'Stellar / Hedera', 'Vitest', 'AGENTS.md'],
    lensRelevance: { fintech: 100, ai: 88, cloud: 72 },
    liveUrl: 'https://muunar-ui-139698052913.us-west2.run.app',
    repoUrl: 'https://github.com/extefano/Ideathon-neatech',
    secondaryRepoUrl: 'https://github.com/extefano/Ideathon-neatech-hedera',
    demoMode: {
      kind: 'live-iframe',
      url: 'https://muunar-ui-139698052913.us-west2.run.app',
    },
    preview: { light: '/previews/muunar-escrow.webp' },
    metrics: [
      { label: { es: 'Redes Escrow', en: 'Escrow Networks' }, value: 'Stellar + Hedera' },
      { label: { es: 'Seguridad DB', en: 'DB Security' }, value: '100% RLS' },
      { label: { es: 'Warnings Lint', en: 'Lint Warnings' }, value: '0' },
    ],
  },
  {
    id: 'paciscore',
    slug: 'paciscore',
    title: 'Paciscore — Marketplace Full-Stack & 8 Quality Gates',
    year: '2026',
    featured: true,
    categories: ['nextjs-ts', 'claude-ai'],
    subtitle: {
      es: 'Directorio de oficios y presupuestos en Next.js 16 + Prisma 7 + PostgreSQL + APK Capacitor, gobernado con CLAUDE.md',
      en: 'Trades & quotes marketplace in Next.js 16 + Prisma 7 + PostgreSQL + Capacitor APK, governed with CLAUDE.md',
    },
    plainSummary: {
      es: 'Conecta personas que necesitan un oficio (plomería, electricidad, mecánica) con prestadores, permitiendo pedir y comparar presupuestos desde la web o el celular, incluso sin conexión.',
      en: 'Connects people needing trade services with local providers so they can request and compare quotes from web or mobile, even offline.',
    },
    plainRole: {
      es: 'Construí la base de la aplicación y armé 8 controles automáticos que revisan calidad, seguridad y velocidad en menos de 1 minuto antes de cada publicación.',
      en: 'Built the application foundation and set up 8 automated checks verifying quality, security, and speed in under a minute before every release.',
    },
    problemAndImpact: {
      es: 'Conecta clientes y prestadores con presupuestos claros y soporte PWA offline + empaquetado móvil Android, manteniendo calidad de producción mediante 8 gates automatizados en menos de 60 segundos.',
      en: 'Connects clients and tradespeople with structured quotes, offline PWA support, and Android packaging, enforcing production quality via 8 automated gates running under 60 seconds.',
    },
    myRole: {
      es: 'Autor principal del stack Next.js 16 + TypeScript sin any, arquitectura cross-tool CLAUDE.md / GEMINI.md / .claude, cliente Prisma 7 + Docker Postgres y pipelines CI (React Doctor, a11y, bundle, conventions).',
      en: 'Lead engineer for Next.js 16 + zero-any TypeScript, canonical CLAUDE.md / .claude agent setup, Prisma 7 + Docker Postgres, and CI pipelines (React Doctor, a11y, bundle, conventions).',
    },
    architectureHighlights: {
      es: [
        'CLAUDE.md canónico cross-tool (Claude Code, Gemini CLI, Codex, Cursor).',
        '8 quality gates: ESLint 10, tsc --noEmit, Vitest, React Doctor, a11y, bundle, Prettier y commitlint.',
        'App web + PWA instalable + shell móvil Android (Capacitor) y soporte Cloudflare Workers.',
      ],
      en: [
        'Canonical cross-tool CLAUDE.md (Claude Code, Gemini CLI, Codex, Cursor).',
        '8 quality gates: ESLint 10, tsc --noEmit, Vitest, React Doctor, a11y, bundle, Prettier, commitlint.',
        'Web app + installable PWA + Android mobile shell (Capacitor) & Cloudflare Workers.',
      ],
    },
    stack: ['Next.js 16', 'TypeScript', 'React 19', 'Prisma 7', 'PostgreSQL', 'CLAUDE.md', 'Vitest', 'Capacitor'],
    lensRelevance: { fintech: 98, ai: 94, cloud: 74 },
    liveUrl: 'https://paciscore-ui-139698052913.us-west2.run.app',
    isPrivateRepo: true,
    demoMode: {
      kind: 'live-iframe',
      url: 'https://paciscore-ui-139698052913.us-west2.run.app',
    },
    preview: { light: '/previews/paciscore.webp' },
    metrics: [
      { label: { es: 'Quality Gates', en: 'Quality Gates' }, value: '8 en <60s' },
      { label: { es: 'Tipado TS', en: 'TS Strictness' }, value: 'Zero any' },
      { label: { es: 'Canales', en: 'Channels' }, value: 'Web + PWA + APK' },
    ],
  },
  {
    id: 'olist-aws-cloud',
    slug: 'olist-aws-cloud',
    title: 'Olist Data & Cloud Platform — AWS Medallion & Bedrock IA',
    year: '2026',
    featured: true,
    categories: ['aws-cloud', 'claude-ai'],
    subtitle: {
      es: 'Plataforma analítica end-to-end en AWS (Bootcamp Devlights 5.0): Lambda, S3, SSM/OIDC CI/CD, EC2 Docker, DW Gold, Metabase y Bedrock',
      en: 'End-to-end AWS analytics platform (Devlights Bootcamp 5.0): Lambda, S3, OIDC/SSM CI/CD, EC2 Docker, Gold DW, Metabase & Bedrock',
    },
    plainSummary: {
      es: 'Convierte más de 1,55 millones de ventas reales de un e-commerce en tableros claros y un asistente de IA que responde preguntas del negocio en lenguaje normal.',
      en: 'Turns 1.55M+ real e-commerce sales into executive dashboards and an AI assistant that answers business questions in plain language.',
    },
    plainRole: {
      es: 'Diseñé la infraestructura en la nube para que los datos se actualicen solos, los servidores cuesten lo mínimo y todo se publique sin contraseñas ni accesos inseguros.',
      en: 'Designed the cloud setup so data refreshes automatically, servers run at minimal cost, and updates deploy safely without open passwords or exposed ports.',
    },
    problemAndImpact: {
      es: 'Transforma 1.55M+ registros transaccionales de e-commerce (Supabase PostgreSQL) en un Data Warehouse Medallion (bronze → silver → gold) con dashboards ejecutivos y asistente IA sobre Amazon Bedrock, operando con costos optimizados ("arquitectura dormida").',
      en: 'Transforms 1.55M+ e-commerce transactional records (Supabase PostgreSQL) into a Medallion Data Warehouse (bronze → silver → gold) with executive BI and an Amazon Bedrock AI assistant under cost-optimized scheduled operation.',
    },
    myRole: {
      es: 'Lideré la arquitectura y conexión completa en AWS: EventBridge, Lambda Python 3.14, S3 Data Lake, despliegue CI/CD sin SSH vía GitHub Actions OIDC + AWS SSM, Caddy HTTPS con entorno /QA/, caché LRU resiliente para Bedrock y PWA responsive.',
      en: 'Led full AWS cloud integration: EventBridge, Python 3.14 Lambda, S3 Data Lake, keyless GitHub Actions OIDC + AWS SSM CI/CD, Caddy HTTPS with /QA/ staging, resilient Bedrock LRU cache, and responsive PWA.',
    },
    architectureHighlights: {
      es: [
        'Ingesta automatizada: EventBridge → AWS Lambda (Python 3.14) → S3 (bronze/silver/gold) + SNS + CloudWatch.',
        'CI/CD seguro sin puertos SSH abiertos mediante GitHub Actions OIDC + AWS Systems Manager SendCommand.',
        'Modelo constelación Gold (2 hechos + 6 dimensiones) servido a Metabase y asistente IA Amazon Bedrock (Nova 2 Lite).',
      ],
      en: [
        'Automated ingestion: EventBridge → AWS Lambda (Python 3.14) → S3 (bronze/silver/gold) + SNS + CloudWatch.',
        'Keyless CI/CD with zero open SSH ports via GitHub Actions OIDC + AWS Systems Manager SendCommand.',
        'Gold star/constellation schema (2 facts + 6 dims) powering Metabase BI and Amazon Bedrock (Nova 2 Lite) AI assistant.',
      ],
    },
    stack: ['AWS Lambda', 'Amazon S3', 'AWS SSM & OIDC', 'EC2 Docker', 'PostgreSQL 16', 'Amazon Bedrock', 'Metabase', 'Caddy HTTPS'],
    lensRelevance: { fintech: 74, ai: 90, cloud: 100 },
    liveUrl: '/demos/olist-aws',
    repoUrl: 'https://github.com/extefano/tpi-bootcamp-devlight-5.0',
    demoMode: {
      kind: 'internal-route',
      route: '/demos/olist-aws',
    },
    preview: { light: '/previews/olist-aws-cloud.webp', dark: '/previews/olist-aws-cloud-dark.webp' },
    metrics: [
      { label: { es: 'Registros ETL', en: 'ETL Records' }, value: '1.55M+' },
      { label: { es: 'Deploy SSH', en: 'SSH Ports' }, value: '0 (OIDC/SSM)' },
      { label: { es: 'Asistente IA', en: 'AI Engine' }, value: 'Bedrock Nova 2' },
    ],
  },
  {
    id: 'valet-parking',
    slug: 'valet-parking',
    title: 'Valet (Telav) — Plataforma de Estacionamientos & Tarifas',
    titleEn: 'Valet (Telav) — Smart Parking & Dynamic Rates Platform',
    year: '2026',
    featured: true,
    categories: ['nextjs-ts', 'product-web'],
    subtitle: {
      es: 'App Next.js 15 + React 19 + TypeScript + Radix UI + Zod + Google Maps/Places para conductores y dueños de playas',
      en: 'Next.js 15 + React 19 + TypeScript + Radix UI + Zod + Google Maps/Places platform for drivers and lot owners',
    },
    problemAndImpact: {
      es: 'Digitaliza la búsqueda de cocheras en tiempo real y otorga a los dueños un panel de optimización de tarifas dinámicas, ocupación y rentabilidad con validación estricta de formularios.',
      en: 'Digitizes real-time urban parking discovery and equips lot owners with dynamic pricing, occupancy analytics, and Zod-validated management flows.',
    },
    myRole: {
      es: 'Desarrollo Frontend en Next.js 15 App Router + sistema de componentes custom sobre Radix UI, formularios tipados con React Hook Form + Zod, integración Supabase/Maps y scripts de migración controlada.',
      en: 'Frontend engineering in Next.js 15 App Router, custom Radix UI component system, typed React Hook Form + Zod forms, Supabase/Maps integration, and safe migration scripts.',
    },
    architectureHighlights: {
      es: [
        'Sistema de componentes custom accesible basado en primitivos Radix UI + tema claro/oscuro.',
        'Validación estricta de tarifas y formularios con React Hook Form + Zod.',
        'Prebuild gate con ESLint (--max-warnings=0), tsc --noEmit y migraciones condicionales.',
      ],
      en: [
        'Accessible custom component library built on Radix UI primitives + dark/light theming.',
        'Strict tariff and form validation using React Hook Form + Zod.',
        'Prebuild gate enforcing ESLint (--max-warnings=0), tsc --noEmit, and conditional DB migrations.',
      ],
    },
    stack: ['Next.js 15', 'TypeScript', 'React 19', 'Radix UI', 'Zod', 'Supabase', 'Google Maps API', 'Vitest'],
    lensRelevance: { fintech: 95, ai: 72, cloud: 68 },
    liveUrl: 'https://valet-ui-139698052913.us-west2.run.app',
    isPrivateRepo: true,
    demoMode: {
      kind: 'live-iframe',
      url: 'https://valet-ui-139698052913.us-west2.run.app',
    },
    preview: { light: '/previews/valet-parking.webp' },
    metrics: [
      { label: { es: 'Framework', en: 'Framework' }, value: 'Next.js 15' },
      { label: { es: 'Validación', en: 'Validation' }, value: 'Zod + RHF' },
      { label: { es: 'UI Primitives', en: 'UI Primitives' }, value: 'Radix UI' },
    ],
  },
  {
    id: 'analyxer-claude-code',
    slug: 'analyxer-claude-code',
    title: 'AnalyXer — Code Review Automatizado con Claude Code Headless',
    year: '2026',
    featured: true,
    categories: ['claude-ai', 'aws-cloud'],
    subtitle: {
      es: 'Orquestador Docker que ejecuta linters estáticos + Claude Code (-p --output-format json) para revisar PRs de GitHub',
      en: 'Docker orchestrator running static linters + headless Claude Code (-p --output-format json) for automated GitHub PR reviews',
    },
    plainSummary: {
      es: 'Revisa automáticamente los cambios de código que sube un equipo antes de publicarlos: detecta errores, fallas de seguridad y mejoras posibles en minutos.',
      en: 'Automatically reviews code changes before a team publishes them, catching bugs, security risks, and improvements in minutes.',
    },
    plainRole: {
      es: 'Creé todo el sistema de punta a punta en un entorno aislado, con límite de gasto por revisión para evitar costos sorpresa.',
      en: 'Built the full system end to end inside an isolated container with a strict per-review budget cap to prevent runaway costs.',
    },
    problemAndImpact: {
      es: 'Elimina revisiones manuales repetitivas y costos de SaaS cerrados al ejecutar auditorías de bugs lógicos, OWASP y rendimiento en un sandbox Docker local con presupuesto acotado por PR.',
      en: 'Eliminates repetitive manual review overhead by running deterministic linters + budget-capped Claude Code audits for logic bugs, OWASP security, and performance inside a local Docker sandbox.',
    },
    myRole: {
      es: 'Diseño completo de la arquitectura de 5 módulos: Cloudflare Tunnel + webhook HMAC-SHA256, sandbox Docker, linters deterministas (Ruff/ESLint/Bandit), invocación headless de Claude Code y publicación inline por GitHub REST API.',
      en: 'Designed the 5-module architecture: Cloudflare Tunnel + HMAC-SHA256 webhook, Docker sandbox, deterministic linters (Ruff/ESLint/Bandit), headless Claude Code CLI invocation, and inline GitHub REST API review comments.',
    },
    architectureHighlights: {
      es: [
        'Claude Code en modo desatendido (-p --output-format json --max-turns 5 --max-budget-usd 0.50).',
        'Verificación criptográfica HMAC X-Hub-Signature-256 antes de ejecutar ningún diff.',
        'Validación de líneas RIGHT-side del diff antes de publicar comentarios inline en GitHub.',
      ],
      en: [
        'Headless Claude Code (-p --output-format json --max-turns 5 --max-budget-usd 0.50).',
        'HMAC X-Hub-Signature-256 cryptographic verification before processing any diff.',
        'Strict RIGHT-side diff line verification prior to posting inline GitHub review comments.',
      ],
    },
    stack: ['Claude Code CLI', 'Docker', 'GitHub REST API', 'Cloudflare Tunnel', 'ESLint / Ruff / Bandit', 'HMAC Security'],
    lensRelevance: { fintech: 92, ai: 100, cloud: 86 },
    repoUrl: 'https://github.com/extefano/AnalyXer',
    demoMode: { kind: 'analyxer-pr-sim' },
    preview: { light: '/previews/analyxer-claude-code-light.webp', dark: '/previews/analyxer-claude-code-dark.webp' },
    metrics: [
      { label: { es: 'Modo Agente', en: 'Agent Mode' }, value: 'Headless JSON' },
      { label: { es: 'Tope por PR', en: 'Budget Cap' }, value: '$0.50 USD' },
      { label: { es: 'Seguridad', en: 'Security' }, value: 'HMAC + Sandbox' },
    ],
  },
  {
    id: 'gaston-automotores',
    slug: 'gaston-automotores',
    title: 'Gaston Automotores — Plataforma Comercial Multi-Moneda',
    year: '2025–2026',
    featured: true,
    categories: ['nextjs-ts', 'product-web'],
    subtitle: {
      es: 'Aplicación React + TypeScript de concesionaria con catálogo ARS/USD, filtros reactivos, ficha detallada y simulador de financiación',
      en: 'React + TypeScript dealership application featuring ARS/USD catalog, reactive filters, vehicle detail pages, and financing calculator',
    },
    problemAndImpact: {
      es: 'Solución comercial diseñada para venta real a concesionaria de usados seleccionados: permite filtrar inventario en pesos y dólares, comparar especificaciones y estimar cuotas prendarias al instante.',
      en: 'Commercial dealership solution built for a real client: filters multi-currency ARS/USD inventory, inspects detailed specs, and estimates financing installments immediately.',
    },
    myRole: {
      es: 'Desarrollo integral del frontend en React + TypeScript (desde prototipado inicial en Google AI Studio hasta portado nativo en este portafolio con tipado estricto y calculadora financiera determinista).',
      en: 'End-to-end React + TypeScript frontend engineering (from initial Google AI Studio prototype to native deployment inside this portfolio with strict typing and deterministic installment math).',
    },
    architectureHighlights: {
      es: [
        'Desplegada nativamente dentro de este sitio en /demos/gaston-automotores.',
        '13 vehículos reales con soporte multi-moneda (ARS / USD) y formateo tabular.',
        'Filtros combinados por marca, moneda, búsqueda instantánea y simulador interactivo de cuotas.',
      ],
      en: [
        'Natively deployed inside this portfolio at /demos/gaston-automotores.',
        '13 real catalog vehicles with dual ARS / USD currency support and tabular numeric formatting.',
        'Combined brand, currency, search filters plus an interactive loan installment calculator.',
      ],
    },
    stack: ['React 19', 'TypeScript', 'Next.js', 'Multi-Currency UI', 'Google AI Studio', 'Custom CSS'],
    lensRelevance: { fintech: 89, ai: 65, cloud: 45 },
    liveUrl: '/demos/gaston-automotores',
    demoMode: { kind: 'internal-route', route: '/demos/gaston-automotores' },
    preview: { light: '/previews/gaston-automotores.webp', dark: '/previews/gaston-automotores-dark.webp' },
    metrics: [
      { label: { es: 'Inventario Live', en: 'Live Inventory' }, value: '13 vehículos' },
      { label: { es: 'Monedas', en: 'Currencies' }, value: 'ARS & USD' },
      { label: { es: 'Demo', en: 'Demo' }, value: 'App 100% Real' },
    ],
  },
  {
    id: 'liga-correntina-sdd',
    slug: 'liga-correntina-sdd',
    title: 'Liga Correntina — SDD, TDD & Harness Engineering con Claude Code',
    year: '2026',
    featured: false,
    categories: ['claude-ai', 'nextjs-ts'],
    subtitle: {
      es: 'Laboratorio multi-stack (React + Playwright, Node, .NET 10, Python) para ingeniería controlada con Claude Code y RTK',
      en: 'Multi-stack lab (React + Playwright, Node, .NET 10, Python) for Spec-Driven Development, TDD, and Harness Engineering with Claude Code & RTK',
    },
    problemAndImpact: {
      es: 'Demuestra cómo dirigir agentes como Claude Code mediante especificaciones ejecutables, pruebas automatizadas y arneses de verificación, reduciendo consumo de tokens con RTK.',
      en: 'Demonstrates steering Claude Code with executable specs, automated test suites, and verification harnesses while optimizing token budgets via RTK.',
    },
    myRole: {
      es: 'Implementación del flujo Spec → Test → Harness → Green CI y configuración de RTK para resumir salidas de terminal hacia el agente.',
      en: 'Implemented the Spec → Test → Harness → Green CI loop and RTK terminal summarization for agent efficiency.',
    },
    architectureHighlights: {
      es: [
        'Módulos verificados con pruebas unitarias y E2E en Playwright Chromium.',
        'Optimización de ventana de contexto mediante RTK (rtk gain).',
        'Disciplina TDD: el agente no da por terminada ninguna feature sin suite en verde.',
      ],
      en: [
        'Verified modules with unit tests and Playwright Chromium E2E suites.',
        'Context window optimization using RTK (rtk gain).',
        'Strict TDD discipline: no feature is marked done without a green test suite.',
      ],
    },
    stack: ['Claude Code', 'SDD', 'TDD', 'Playwright', 'React', 'Node 22', 'RTK'],
    lensRelevance: { fintech: 87, ai: 96, cloud: 55 },
    repoUrl: 'https://github.com/extefano/liga-correntina',
    demoMode: { kind: 'sdd-harness-sim' },
    preview: { light: '/previews/liga-correntina-sdd-light.webp', dark: '/previews/liga-correntina-sdd-dark.webp' },
    metrics: [
      { label: { es: 'Metodología', en: 'Methodology' }, value: 'SDD + TDD' },
      { label: { es: 'Stacks', en: 'Stacks' }, value: 'React/Node/.NET/Py' },
      { label: { es: 'E2E', en: 'E2E' }, value: 'Playwright' },
    ],
  },
  {
    id: 'mcp-servers-utn',
    slug: 'mcp-servers-utn',
    title: 'MCP-Infostat & MCP-Jamovi — Servidores MCP Científicos (UTN)',
    year: '2026',
    featured: true,
    categories: ['claude-ai', 'aws-cloud'],
    subtitle: {
      es: 'Servidores Model Context Protocol en Python y Docker para que agentes IA operen software estadístico real (G.I.E.S.I.N.)',
      en: 'Python & Docker Model Context Protocol servers enabling AI agents to drive real statistical software (UTN G.I.E.S.I.N.)',
    },
    plainSummary: {
      es: 'Permite que investigadores universitarios carguen tablas de datos y ejecuten análisis estadísticos escribiendo instrucciones en lenguaje normal, sin operar menús complejos a mano.',
      en: 'Lets university researchers load spreadsheets and run statistical analyses using plain-language prompts instead of complex manual menus.',
    },
    plainRole: {
      es: 'Desarrollé los puentes seguros que conectan asistentes de IA con programas estadísticos reales durante mi beca de investigación en la UTN.',
      en: 'Built the secure bridges connecting AI assistants to real statistical software during my research fellowship at UTN.',
    },
    problemAndImpact: {
      es: 'Permite a investigadores ejecutar carga de datasets (CSV/XLSX/DBF), análisis descriptivos, normalidad y ANOVA mediante lenguaje natural conectado de forma segura por MCP.',
      en: 'Allows researchers to load CSV/XLSX/DBF datasets and run descriptive, normality, and ANOVA workflows via safe MCP tool calls.',
    },
    myRole: {
      es: 'Diseño e implementación como Becario UTN-BAR: arquitectura stdio MCP en Python 3.11+, validación de rutas/extensiones, contenedorización Docker + R y documentación Spec Kit (.specify).',
      en: 'Designed and built as UTN-BAR Research Fellow: Python 3.11+ stdio MCP server, strict path/extension sandboxing, Docker + R integration, and Spec Kit documentation.',
    },
    architectureHighlights: {
      es: [
        '6 tools operativas en MCP-Infostat (launch, status, close, data_load, data_get_info, results_get_last).',
        'Contenedorización Docker con runtime R en MCP-Jamovi y constitución SDD.',
        'Seguridad de rutas y parseo estructurado de resultados (raw_text y structured JSON).',
      ],
      en: [
        '6 operational MCP tools in MCP-Infostat (launch, status, close, data_load, data_get_info, results_get_last).',
        'Dockerized R runtime in MCP-Jamovi with Spec Kit constitution.',
        'Path sandboxing and structured JSON result extraction.',
      ],
    },
    stack: ['Model Context Protocol', 'Python 3.11+', 'Docker', 'R', 'Spec Kit (SDD)', 'PowerShell'],
    lensRelevance: { fintech: 68, ai: 98, cloud: 82 },
    repoUrl: 'https://github.com/extefano/MCP-Infostat',
    secondaryRepoUrl: 'https://github.com/extefano/MCP-Jamovi',
    demoMode: { kind: 'mcp-inspector-sim' },
    preview: { light: '/previews/mcp-servers-utn-light.webp', dark: '/previews/mcp-servers-utn-dark.webp' },
    metrics: [
      { label: { es: 'Protocolo', en: 'Protocol' }, value: 'MCP JSON-RPC' },
      { label: { es: 'Servidores', en: 'Servers' }, value: 'InfoStat + Jamovi' },
      { label: { es: 'Entorno', en: 'Runtime' }, value: 'Python + Docker' },
    ],
  },
  {
    id: 'bot-ups-datacenter',
    slug: 'bot-ups-datacenter',
    title: 'Bot-UPS Smart-UPS SRT 10000 — Monitoreo de Energía Crítica',
    titleEn: 'Bot-UPS Smart-UPS SRT 10000 — Critical Power Monitoring',
    year: '2026',
    featured: true,
    categories: ['aws-cloud'],
    subtitle: {
      es: 'Automatización en Python para supervisión de UPS de 10 kVA en DataCenter con alertas tempranas (demo gráfica sanitizada)',
      en: 'Python automation monitoring 10 kVA DataCenter UPS power systems with proactive alerts (sanitized visual telemetry demo)',
    },
    problemAndImpact: {
      es: 'Previene caídas silenciosas de racks críticos ante cortes de suministro o degradación de baterías mediante telemetría continua y notificaciones inmediatas al equipo técnico.',
      en: 'Prevents silent rack outages during grid failures or battery degradation through continuous telemetry and immediate operator alerts.',
    },
    myRole: {
      es: 'Desarrollo del bot de monitoreo y alertas en Python en entorno de infraestructura real. Presentado aquí como simulador gráfico 100% sanitizado sin datos ni IPs internas.',
      en: 'Engineered the Python telemetry & alerting bot for critical infrastructure. Showcased here via a 100% sanitized interactive telemetry animation with zero private data.',
    },
    architectureHighlights: {
      es: [
        'Monitoreo de carga (kVA), tensión entrada/salida, temperatura y autonomía de banco de baterías.',
        'Detección de transición a batería y disparo automático de alertas priorizadas.',
        'Simulador gráfico interactivo integrado con prueba de corte eléctrico en vivo.',
      ],
      en: [
        'Tracks load (kVA), input/output voltage, thermal state, and battery runtime.',
        'Detects grid-to-battery transition and dispatches prioritized incident alerts.',
        'Interactive graphical simulator included with live grid-outage test trigger.',
      ],
    },
    stack: ['Python', 'DataCenter Ops', 'Telemetry & Alerts', 'Automation', 'SNMP / Monitoring'],
    lensRelevance: { fintech: 52, ai: 48, cloud: 96 },
    isPrivateRepo: true,
    demoMode: { kind: 'ups-telemetry-sim' },
    preview: { light: '/previews/bot-ups-datacenter-light.webp', dark: '/previews/bot-ups-datacenter-dark.webp' },
    metrics: [
      { label: { es: 'Capacidad UPS', en: 'UPS Capacity' }, value: '10 kVA SRT' },
      { label: { es: 'Protocolo', en: 'Protocol' }, value: 'SNMP v2c' },
      { label: { es: 'Vista Demo', en: 'Demo Mode' }, value: 'Telemetría Viva' },
    ],
  },
  {
    id: 'consultora-pro',
    slug: 'consultora-pro',
    title: 'Consultora Pro — Gestión de Pedidos, Stock y Cobranzas',
    year: '2026',
    featured: false,
    categories: ['nextjs-ts', 'product-web'],
    subtitle: {
      es: 'App de finanzas operativas para consultoras independientes: pedidos, clientes, stock y cobranzas automatizadas por WhatsApp',
      en: 'Operational finance app for independent consultants: orders, clients, inventory tracking, and WhatsApp collection reminders',
    },
    problemAndImpact: {
      es: 'Reemplaza planillas dispersas por un tablero único de caja, cuentas por cobrar, márgenes de ganancia y reposición de stock con mensajes de cobro listos para enviar.',
      en: 'Replaces scattered spreadsheets with a unified cashflow, accounts receivable, margin, and inventory dashboard featuring one-click WhatsApp collection messages.',
    },
    myRole: {
      es: 'Diseño de producto y prototipado full frontend en Google AI Studio, reconstruido como mini-app interactiva funcional en el Live Lab.',
      en: 'Product design and frontend prototyping in Google AI Studio, rebuilt as a live interactive mini-app inside the Live Lab.',
    },
    architectureHighlights: {
      es: [
        'Cálculo automático de margen neto, saldo pendiente y alertas de stock bajo.',
        'Generador instantáneo de recordatorio de cobranza personalizado para WhatsApp.',
        'Registro en vivo de cobros y actualización reactiva de flujo de caja.',
      ],
      en: [
        'Automatic net margin, receivables balance, and low-stock alerts.',
        'Instant personalized WhatsApp collection message generator.',
        'Live payment recording with reactive cashflow updates.',
      ],
    },
    stack: ['React', 'TypeScript', 'Google AI Studio', 'Cashflow UI', 'WhatsApp Integration'],
    lensRelevance: { fintech: 84, ai: 62, cloud: 40 },
    demoMode: { kind: 'consultora-sim' },
    preview: { light: '/previews/consultora-pro-light.webp', dark: '/previews/consultora-pro-dark.webp' },
    metrics: [
      { label: { es: 'Módulos', en: 'Modules' }, value: 'Caja + Stock + CRM' },
      { label: { es: 'Cobranzas', en: 'Collections' }, value: '1-Click WhatsApp' },
      { label: { es: 'Demo', en: 'Demo' }, value: 'Interactiva' },
    ],
  },
  {
    id: 'net-scanner-firmware',
    slug: 'net-scanner-firmware',
    title: 'Net-Scanner & Firmware Repo — Inventario Dinámico de Red',
    year: '2025–2026',
    featured: false,
    categories: ['aws-cloud'],
    subtitle: {
      es: 'Automatización en PowerShell y Nmap para descubrimiento de dispositivos (Dahua, Hikvision, MikroTik) y auditoría de firmware',
      en: 'PowerShell & Nmap automation for dynamic device discovery (Dahua, Hikvision, MikroTik) and centralized firmware tracking',
    },
    problemAndImpact: {
      es: 'Acelera auditorías de flotas heterogéneas de red y videovigilancia detectando automáticamente versiones desactualizadas y centralizando paquetes de actualización.',
      en: 'Accelerates fleet audits across network and CCTV hardware by automatically detecting outdated firmware versions and centralizing updates.',
    },
    myRole: {
      es: 'Autor de los scripts PowerShell/Nmap y del flujo de inventario centralizado para operación técnica diaria.',
      en: 'Authored the PowerShell/Nmap scanning scripts and centralized firmware inventory workflow.',
    },
    architectureHighlights: {
      es: [
        'Descubrimiento de hosts por subred con fingerprint de fabricante (Dahua, Hikvision, MikroTik, FortiGate).',
        'Detección de brechas de firmware y priorización de parcheo por criticidad.',
        'Reducción superior al 60% en horas manuales de inventario técnico.',
      ],
      en: [
        'Subnet host discovery with vendor fingerprinting (Dahua, Hikvision, MikroTik, FortiGate).',
        'Firmware drift detection and severity-based patch prioritization.',
        'Cut manual technical inventory time by over 60%.',
      ],
    },
    stack: ['PowerShell', 'Nmap', 'Networking', 'MikroTik / Fortinet', 'Firmware Ops'],
    lensRelevance: { fintech: 42, ai: 40, cloud: 92 },
    demoMode: { kind: 'net-scanner-sim' },
    preview: { light: '/previews/net-scanner-firmware-light.webp', dark: '/previews/net-scanner-firmware-dark.webp' },
    metrics: [
      { label: { es: 'Ahorro operativo', en: 'Ops Time Saved' }, value: '>60%' },
      { label: { es: 'Fabricantes', en: 'Vendors' }, value: '4+ soportados' },
      { label: { es: 'Demo', en: 'Demo' }, value: 'Simulador Red' },
    ],
  },
  {
    id: 'estudio-dsi',
    slug: 'estudio-dsi',
    title: 'Estudio DSI — Plataforma Gamificada de Diseño de Sistemas',
    titleEn: 'Estudio DSI — Gamified Systems Design Study Platform',
    year: '2026',
    featured: false,
    categories: ['nextjs-ts', 'product-web'],
    subtitle: {
      es: 'App educativa en TypeScript + React + Firebase con ejercicios Cloze, rompecabezas de diagramas y repaso espaciado',
      en: 'TypeScript + React + Firebase learning app with Cloze drills, diagram puzzles, and spaced repetition',
    },
    problemAndImpact: {
      es: 'Convierte la preparación del final de Diseño de Sistemas de Información (UTN) en sesiones activas con seguimiento de errores y sincronización en la nube.',
      en: 'Turns Systems Design exam prep into active practice with spaced repetition error tracking and cloud session sync.',
    },
    myRole: {
      es: 'Desarrollo frontend completo en TypeScript + Vite + React y reglas de seguridad Firestore.',
      en: 'Full frontend implementation in TypeScript + Vite + React plus Firestore security rules.',
    },
    architectureHighlights: {
      es: [
        'Motor interactivo de ejercicios Cloze y reconstrucción de diagramas.',
        'Sincronización de progreso con Firebase y reglas explícitas en firestore.rules.',
        'Desplegada en producción en Vercel con carga instantánea.',
      ],
      en: [
        'Interactive Cloze engine and diagram reconstruction puzzles.',
        'Progress sync backed by Firebase with explicit firestore.rules.',
        'Deployed live on Vercel with fast client transitions.',
      ],
    },
    stack: ['TypeScript', 'React', 'Vite', 'Firebase', 'Firestore Rules', 'Vercel'],
    lensRelevance: { fintech: 78, ai: 66, cloud: 58 },
    liveUrl: '/demos/estudio-dsi/index.html',
    repoUrl: 'https://github.com/extefano/final-DSI',
    demoMode: { kind: 'internal-route', route: '/demos/estudio-dsi/index.html' },
    preview: { light: '/previews/estudio-dsi.webp' },
    metrics: [
      { label: { es: 'Stack', en: 'Stack' }, value: 'TS + Firebase' },
      { label: { es: 'Deploy', en: 'Deploy' }, value: 'Live Vercel' },
    ],
  },
  {
    id: 'marq-360',
    slug: 'marq-360',
    title: 'MARQ 360 — Sprint Criollo & Design Thinking',
    year: '2026',
    featured: false,
    categories: ['product-web'],
    subtitle: {
      es: 'Presentación web interactiva y solución de producto desarrollada en Sprint de Design Thinking',
      en: 'Interactive web presentation and product experience crafted in a Design Thinking Sprint',
    },
    problemAndImpact: {
      es: 'Integra investigación de usuarios, prototipado rápido y experiencia web interactiva publicada para validar la propuesta MARQ 360.',
      en: 'Bridges user research, rapid prototyping, and a live interactive web showcase to validate the MARQ 360 concept.',
    },
    myRole: {
      es: 'Participación en ideación, prototipado digital y publicación de la experiencia web interactiva.',
      en: 'Contributed to ideation, digital prototyping, and live interactive web deployment.',
    },
    architectureHighlights: {
      es: [
        'Sitio interactivo desplegado en Vercel + documentación completa del proceso.',
        'Video demostrativo del proceso Design Thinking de punta a punta.',
      ],
      en: [
        'Interactive showcase deployed on Vercel with full process documentation.',
        'End-to-end Design Thinking walkthrough video.',
      ],
    },
    stack: ['Web Interactive', 'Design Thinking', 'UX Prototyping', 'Vercel'],
    lensRelevance: { fintech: 60, ai: 45, cloud: 35 },
    liveUrl: 'https://marq-sprint-criollo.vercel.app/',
    videoUrl: 'https://www.youtube.com/watch?v=QWs1p-_yDYY',
    demoMode: { kind: 'live-iframe', url: 'https://marq-sprint-criollo.vercel.app/' },
    preview: { light: '/previews/marq-360.webp' },
    metrics: [
      { label: { es: 'Proceso', en: 'Process' }, value: 'Design Thinking' },
      { label: { es: 'Deploy', en: 'Deploy' }, value: 'Live Vercel' },
    ],
  },
  {
    id: 'portal-academico-nea',
    slug: 'portal-academico-nea',
    title: 'Portal Académico Chaco–Corrientes',
    year: '2026',
    featured: false,
    categories: ['product-web', 'aws-cloud'],
    subtitle: {
      es: 'Generador estático en Python + mapas interactivos Leaflet reuniendo toda la oferta pública de UNNE, UTN FRRe y UNCAUS',
      en: 'Python static-site generator + interactive Leaflet maps unifying public university degrees across UNNE, UTN FRRe, and UNCAUS',
    },
    problemAndImpact: {
      es: 'Centraliza 15 páginas de facultades y carreras universitarias públicas del NEA con mapas locales de sedes sin depender de infraestructura pesada de WordPress.',
      en: 'Centralizes 15 public university faculty pages with local campus maps while eliminating heavy WordPress runtime overhead.',
    },
    myRole: {
      es: 'Construí el script Python generador (build_site.py) desde exportación XML, extracción de tokens de diseño CSS y empaquetado de mapas Leaflet + deploy Vercel/Render.',
      en: 'Built the Python static generator (build_site.py) from XML exports, extracted CSS design tokens, bundled Leaflet maps, and configured Vercel/Render deployment.',
    },
    architectureHighlights: {
      es: [
        'Compilación reproducible de 15 páginas HTML y 37 assets locales vía Python.',
        'Mapas interactivos Leaflet empaquetados localmente para carga ultrarrápida.',
      ],
      en: [
        'Reproducible static build of 15 HTML pages and 37 local assets via Python.',
        'Locally bundled Leaflet interactive campus maps for instant load times.',
      ],
    },
    stack: ['Python', 'Static Site Builder', 'JavaScript', 'Leaflet Maps', 'Responsive CSS', 'Vercel'],
    lensRelevance: { fintech: 58, ai: 42, cloud: 64 },
    liveUrl: '/demos/portal-academico/index.html',
    repoUrl: 'https://github.com/extefano/Portal_Acad-mico_Chaco-Corrientes',
    demoMode: { kind: 'internal-route', route: '/demos/portal-academico/index.html' },
    preview: { light: '/previews/portal-academico-nea.webp' },
    metrics: [
      { label: { es: 'Páginas', en: 'Pages' }, value: '15 generadas' },
      { label: { es: 'Mapas', en: 'Maps' }, value: 'Leaflet Local' },
    ],
  },
  {
    id: 'noche-universidades',
    slug: 'noche-universidades',
    title: 'Noche de las Universidades — Carrera de Gurises',
    titleEn: 'University Night — Regional Trivia Board Game',
    year: '2026',
    featured: false,
    categories: ['product-web'],
    subtitle: {
      es: 'Juego web interactivo de trivia regional estilo Carrera de Mentes para eventos universitarios',
      en: 'Interactive regional trivia board game built for university showcase events',
    },
    problemAndImpact: {
      es: 'Experiencia lúdica interactiva en navegador utilizada en la Noche de las Universidades para acercar cultura y ciencia regional de forma participativa.',
      en: 'Browser-based interactive trivia experience deployed for the Night of Universities public event.',
    },
    myRole: {
      es: 'Desarrollo del motor interactivo en JavaScript, gestión de tablero/preguntas y despliegue en producción en Vercel.',
      en: 'Built the JavaScript game engine, question datasets, and production Vercel deployment.',
    },
    architectureHighlights: {
      es: [
        'JavaScript vanilla liviano con feedback visual inmediato y diseño adaptable.',
        'Unifica el repositorio original CarerrasDeGurises con la versión productiva Noche_Universidades.',
      ],
      en: [
        'Lightweight vanilla JavaScript with immediate visual feedback and responsive layout.',
        'Unifies the original CarerrasDeGurises engine with the live Noche_Universidades release.',
      ],
    },
    stack: ['JavaScript', 'HTML5', 'CSS3', 'Game State UI', 'Vercel'],
    lensRelevance: { fintech: 54, ai: 35, cloud: 30 },
    liveUrl: '/demos/noche-universidades/index.html',
    repoUrl: 'https://github.com/extefano/CarerrasDeGurises',
    secondaryRepoUrl: 'https://github.com/extefanoZ/Noche_Universidades',
    demoMode: { kind: 'internal-route', route: '/demos/noche-universidades/index.html' },
    preview: { light: '/previews/noche-universidades.webp' },
    metrics: [
      { label: { es: 'Evento', en: 'Event' }, value: 'Live Public' },
      { label: { es: 'Runtime', en: 'Runtime' }, value: 'Zero-Dep JS' },
    ],
  },
  {
    id: 'armagrupos-nkc',
    slug: 'armagrupos-nkc',
    title: 'ArmaGruposNKC — Generador Balanceado de Equipos',
    titleEn: 'ArmaGruposNKC — Balanced Team Generator',
    year: '2025–2026',
    featured: false,
    categories: ['product-web'],
    subtitle: {
      es: 'Herramienta web ágil para conformar equipos aleatorios de 1 a 4 participantes publicada en GitHub Pages',
      en: 'Lightweight web utility for randomized 1–4 player team generation published on GitHub Pages',
    },
    problemAndImpact: {
      es: 'Simplifica el armado justo y rápido de equipos en torneos y eventos desde celular o escritorio.',
      en: 'Streamlines quick, fair team drafting for tournaments and community events on mobile and desktop.',
    },
    myRole: {
      es: 'Diseño, algoritmo de reparto y despliegue en GitHub Pages (publicado desde mi cuenta secundaria @extefanoZ).',
      en: 'Design, team-shuffling logic, and GitHub Pages deployment (published under my secondary account @extefanoZ).',
    },
    architectureHighlights: {
      es: [
        'Interfaz instantánea sin backend con soporte móvil optimizado.',
      ],
      en: [
        'Instant client-side interface optimized for mobile browsers.',
      ],
    },
    stack: ['HTML5', 'CSS3', 'JavaScript', 'GitHub Pages'],
    lensRelevance: { fintech: 45, ai: 30, cloud: 32 },
    liveUrl: '/demos/armagrupos-nkc/index.html',
    repoUrl: 'https://github.com/extefanoZ/ArmaGruposNKC',
    demoMode: { kind: 'internal-route', route: '/demos/armagrupos-nkc/index.html' },
    preview: { light: '/previews/armagrupos-nkc.webp' },
    metrics: [
      { label: { es: 'Deploy', en: 'Deploy' }, value: 'GitHub Pages' },
    ],
  },
  {
    id: 'taller-rto',
    slug: 'taller-rto',
    title: 'Sistema Taller RTO — Ingeniería de Software UTN',
    titleEn: 'RTO Vehicle Inspection System — UTN Software Engineering',
    year: '2024',
    featured: false,
    categories: ['product-web', 'aws-cloud'],
    subtitle: {
      es: 'Trabajo grupal UTN (Diseño de Sistemas · repo colaborativo del equipo) para Revisión Técnica Obligatoria',
      en: 'UTN team project (Systems Design · collaborative team repo) for vehicle technical inspection',
    },
    problemAndImpact: {
      es: 'Digitaliza turnos, inspecciones y estados de oblea de un taller RTO traduciendo especificaciones UML de Ingeniería de Sistemas en una aplicación web funcional.',
      en: 'Digitizes appointments, inspection records, and certification states translating Systems Engineering UML specs into a working web app.',
    },
    myRole: {
      es: 'Colaboración en equipo en modelado de dominio, implementación de casos de uso y despliegue en Render.',
      en: 'Team collaboration on domain modeling, use-case implementation, and Render deployment.',
    },
    architectureHighlights: {
      es: [
        'Integración de trabajo colaborativo en Python y JavaScript desplegado en Render.',
      ],
      en: [
        'Collaborative Python + JavaScript implementation deployed on Render.',
      ],
    },
    stack: ['Python', 'JavaScript', 'UML / Casos de Uso', 'Render'],
    lensRelevance: { fintech: 48, ai: 32, cloud: 46 },
    liveUrl: '/demos/taller-rto',
    repoUrl: 'https://github.com/yoelmarain/ImplementacionCU-DDS',
    secondaryRepoUrl: 'https://github.com/universoparalelo/Taller-RTO',
    demoMode: {
      kind: 'internal-route',
      route: '/demos/taller-rto',
    },
    preview: { light: '/previews/taller-rto.webp', dark: '/previews/taller-rto-dark.webp' },
    metrics: [
      { label: { es: 'Cátedra', en: 'Course' }, value: 'DDS · UTN' },
      { label: { es: 'Deploy', en: 'Deploy' }, value: 'Render' },
    ],
  },
];
