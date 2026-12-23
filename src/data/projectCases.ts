import type { LocalizedText } from './types';

export type CaseStatus = 'produccion' | 'demo' | 'academico';
export type CaseType = 'individual' | 'equipo' | 'academico';
export type StackArea = 'cloud' | 'backend' | 'frontend' | 'data' | 'ia' | 'redes';

export interface ProjectCase {
  slug: string;
  projectId: string;
  status: CaseStatus;
  period: { from: string; to?: string };
  type: CaseType;
  teamContext: LocalizedText;
  readingTime: string;
  context: LocalizedText;
  problem: LocalizedText;
  solution: LocalizedText;
  decisions: Array<{ what: LocalizedText; why: LocalizedText }>;
  challenges: Array<{ problem: LocalizedText; fix: LocalizedText }>;
  results: Array<{ label: LocalizedText; value: string; source: LocalizedText }>;
  learnings: LocalizedText[];
  stackByArea: Array<{ name: string; area: StackArea }>;
  tryIt: LocalizedText[];
  privateNote?: LocalizedText;
}

export const FLAGSHIP_SLUGS = [
  'olist-aws-cloud',
  'analyxer-claude-code',
  'mcp-servers-utn',
  'paciscore',
  'muunar-escrow',
] as const;

export const PROJECT_CASES: ProjectCase[] = [
  {
    slug: 'olist-aws-cloud',
    projectId: 'olist-aws-cloud',
    status: 'produccion',
    period: { from: '2026', to: 'Producción' },
    type: 'equipo',
    teamContext: {
      es: 'Equipo Bootcamp Devlights 5.0 · Responsable de arquitectura e integración Cloud AWS',
      en: 'Bootcamp Devlights 5.0 Team · Lead for AWS Cloud architecture & end-to-end integration',
    },
    readingTime: '2 min',
    context: {
      es: 'Proyecto integrador final del Bootcamp Devlights 5.0 sobre el dataset público de e-commerce brasileño Olist (Kaggle): 9 tablas relacionales con pedidos, pagos, logística, reseñas y geolocalización.',
      en: 'Capstone project for Bootcamp Devlights 5.0 built on the public Brazilian e-commerce Olist dataset (Kaggle): 9 relational tables covering orders, payments, logistics, reviews, and geolocation.',
    },
    problem: {
      es: 'Conectar una base OLTP en Supabase con un Data Warehouse analítico, BI (Metabase) y un asistente conversacional con IA sin exponer credenciales estáticas, sin abrir puertos SSH y manteniendo costos mínimos de infraestructura.',
      en: 'Connect a Supabase OLTP database to an analytical Data Warehouse, BI (Metabase), and an AI assistant without static cloud keys, without open SSH ports, and under minimal cloud cost.',
    },
    solution: {
      es: 'Diseñé una arquitectura AWS "dormida" end-to-end: EventBridge dispara AWS Lambda (Python 3.14) para extraer las 9 tablas a Amazon S3 en formato .csv.gz + manifest.json (capa Bronze), dispara por AWS SSM el orquestador ETL en EC2 Docker hacia PostgreSQL 16 DW (Silver/Gold), y sirve Metabase + Portal Streamlit + Amazon Bedrock (Nova 2 Lite) detrás de Caddy HTTPS.',
      en: 'Designed a low-cost end-to-end AWS architecture: EventBridge triggers AWS Lambda (Python 3.14) to extract 9 tables to Amazon S3 (.csv.gz + manifest.json, Bronze), invokes the EC2 Docker ETL orchestrator via AWS SSM into PostgreSQL 16 DW (Silver/Gold), and serves Metabase + Streamlit + Amazon Bedrock (Nova 2 Lite) behind Caddy HTTPS.',
    },
    decisions: [
      {
        what: { es: 'Despliegue keyless con GitHub Actions OIDC + AWS SSM (cero SSH)', en: 'Keyless deploys via GitHub Actions OIDC + AWS SSM (zero SSH)' },
        why: { es: 'Elimina llaves AWS permanentes en secretos de GitHub y cierra por completo el puerto 22 en el Security Group de EC2.', en: 'Eliminates long-lived AWS keys in GitHub secrets and keeps port 22 closed on the EC2 Security Group.' },
      },
      {
        what: { es: 'Rol de solo lectura gold_ro para Metabase y Amazon Bedrock', en: 'Read-only gold_ro DB role for Metabase and Amazon Bedrock' },
        why: { es: 'Aísla las consultas analíticas y de IA del esquema OLTP en Supabase y previene cualquier mutación accidental.', en: 'Isolates analytical and AI queries from the OLTP database and prevents accidental writes.' },
      },
      {
        what: { es: 'Caddy como reverse proxy único para /portal/ (main) y /QA/ (develop)', en: 'Single Caddy reverse proxy routing /portal/ (main) and /QA/ (develop)' },
        why: { es: 'TLS automático sin configuración manual de certificados y entorno permanente de QA para validar antes de mergear.', en: 'Automatic TLS certificates and a permanent QA environment for pre-merge validation.' },
      },
    ],
    challenges: [
      {
        problem: { es: 'Latencia y costo al invocar el LLM sobre consultas repetitivas del dashboard.', en: 'Latency and cost from repeated LLM queries on the dashboard.' },
        fix: { es: 'Caché LRU en el asistente Bedrock + vista agregada Gold para reducir tamaño de contexto y tiempos de respuesta.', en: 'Added LRU caching in the Bedrock assistant plus pre-aggregated Gold views to shrink context and latency.' },
      },
      {
        problem: { es: 'Garantizar integridad de datos tras cada extracción batch desde Supabase a S3.', en: 'Guaranteeing data integrity after each batch extract from Supabase to S3.' },
        fix: { es: 'Generación de manifest.json por corrida con conteo de filas y verificación de cuadratura antes de publicar en Gold.', en: 'Generated per-run manifest.json with row counts and automated reconciliation checks before publishing to Gold.' },
      },
    ],
    results: [
      {
        label: { es: 'Volumen procesado', en: 'Rows processed' },
        value: '1.55M filas',
        source: { es: 'Dataset público Olist (Kaggle): 99,441 pedidos + 1,000,163 geolocalizaciones', en: 'Public Olist dataset (Kaggle): 99,441 orders + 1,000,163 geolocations' },
      },
      {
        label: { es: 'Superficie SSH expuesta', en: 'Exposed SSH surface' },
        value: '0 puertos',
        source: { es: 'Verificable en .github/workflows/deploy-portal.yml (OIDC + aws ssm send-command)', en: 'Verifiable in .github/workflows/deploy-portal.yml (OIDC + aws ssm send-command)' },
      },
      {
        label: { es: 'Entornos HTTPS automáticos', en: 'Automatic HTTPS envs' },
        value: 'Prod + QA',
        source: { es: 'Verificable en infra/docker/caddy/Caddyfile (/portal/ y /QA/)', en: 'Verifiable in infra/docker/caddy/Caddyfile (/portal/ & /QA/)' },
      },
    ],
    learnings: [
      { es: 'Diseñar primero los límites de confianza (OIDC, SSM, rol gold_ro) evita retrabajo de seguridad al pasar a producción.', en: 'Designing trust boundaries first (OIDC, SSM, gold_ro role) prevents security rework before launch.' },
      { es: 'Documentar la arquitectura con un diagrama interactivo hace que tanto negocio como ingeniería entiendan el flujo en segundos.', en: 'Documenting architecture with an interactive diagram aligns technical and non-technical reviewers in seconds.' },
    ],
    stackByArea: [
      { name: 'AWS Lambda (Python 3.14)', area: 'cloud' },
      { name: 'Amazon S3 Medallion', area: 'cloud' },
      { name: 'EventBridge / SSM / SNS / CloudWatch', area: 'cloud' },
      { name: 'GitHub Actions OIDC', area: 'cloud' },
      { name: 'Docker Compose & Caddy HTTPS', area: 'redes' },
      { name: 'PostgreSQL 16 DW & Supabase', area: 'data' },
      { name: 'Metabase BI & Streamlit', area: 'data' },
      { name: 'Amazon Bedrock (Nova 2 Lite)', area: 'ia' },
    ],
    tryIt: [
      { es: 'Abrí la pestaña "Arquitectura" o "Simulador" y hacé clic en "Simular ejecución ELT" para ver el flujo completo.', en: 'Open the "Arquitectura" or "Simulador" tab and click "Simular ELT" to watch the full flow.' },
      { es: 'Revisá los 3 planos de la pestaña "Planos (3)" (Cloud, Medallion y CI/CD Keyless).', en: 'Browse the 3 architecture slides in the "Planos (3)" tab (Cloud, Medallion, Keyless CI/CD).' },
      { es: 'Inspeccioná los extractos reales de Lambda, OIDC+SSM y Caddyfile en la pestaña "Código".', en: 'Inspect the real Lambda, OIDC+SSM, and Caddyfile snippets in the "Código" tab.' },
    ],
  },
  {
    slug: 'analyxer-claude-code',
    projectId: 'analyxer-claude-code',
    status: 'demo',
    period: { from: '2026' },
    type: 'individual',
    teamContext: {
      es: 'Proyecto individual de ingeniería de tooling y CI/CD',
      en: 'Individual engineering tooling & CI/CD project',
    },
    readingTime: '2 min',
    context: {
      es: 'Herramienta CLI/CI para automatizar la primera pasada de code review en Pull Requests combinando linters deterministas con Claude Code en modo headless dentro de un contenedor Docker aislado.',
      en: 'CLI/CI tool automating first-pass Pull Request code reviews by combining deterministic linters with headless Claude Code inside an isolated Docker sandbox.',
    },
    problem: {
      es: 'Los code reviews manuales consumen tiempo en errores repetitivos (tipos `any`, exposición de llaves `service_role`, aritmética flotante en montos) y usar LLMs sin límites de formato o presupuesto rompe los pipelines de CI.',
      en: 'Manual code reviews waste time on repetitive issues (`any` types, exposed `service_role` keys, floating-point money math), while unconstrained LLM runs break CI budgets and parsing.',
    },
    solution: {
      es: 'Orquestación en Docker que primero corre linters deterministas y luego invoca `claude -p --output-format json --max-turns 5 --max-budget-usd 0.50` sobre el patch exacto del PR, devolviendo JSON estructurado listo para comentar línea por línea vía GitHub REST API.',
      en: 'Dockerized orchestrator running deterministic linters first, then invoking `claude -p --output-format json --max-turns 5 --max-budget-usd 0.50` on the PR patch to output typed JSON comments for the GitHub REST API.',
    },
    decisions: [
      {
        what: { es: 'Combinar linters deterministas antes del LLM', en: 'Run deterministic linters before invoking the LLM' },
        why: { es: 'No gastar tokens en errores de sintaxis o secretos obvios que ESLint/Gitleaks detectan en milisegundos.', en: 'Avoid spending tokens on syntax or secret leaks already caught deterministically in milliseconds.' },
      },
      {
        what: { es: 'Tope estricto de costo (--max-budget-usd) y salida JSON', en: 'Strict cost cap (--max-budget-usd) and structured JSON output' },
        why: { es: 'Hace predecible el costo por PR y permite integrar la respuesta directamente con el Quality Gate de GitHub.', en: 'Keeps per-PR cost predictable and allows reliable parsing into GitHub Quality Gates.' },
      },
    ],
    challenges: [
      {
        problem: { es: 'Evitar que el agente modifique archivos o acceda a variables sensibles del runner.', en: 'Preventing the agent from mutating repo files or reading sensitive CI runner variables.' },
        fix: { es: 'Ejecución en contenedor Docker sandbox efímero montado solo con el diff del PR.', en: 'Executed inside an ephemeral Docker sandbox container scoped only to the PR diff.' },
      },
    ],
    results: [
      {
        label: { es: 'Modo de ejecución', en: 'Execution mode' },
        value: 'Headless JSON',
        source: { es: 'Repositorio público github.com/extefano/AnalyXer', en: 'Public repository github.com/extefano/AnalyXer' },
      },
      {
        label: { es: 'Control de costo', en: 'Budget guard' },
        value: 'Max $0.50/PR',
        source: { es: 'Flag --max-budget-usd y --max-turns configurables en el CLI', en: 'Configurable --max-budget-usd and --max-turns CLI flags' },
      },
    ],
    learnings: [
      { es: 'La IA rinde mucho mejor en CI cuando se la restringe a un contrato JSON y recibe el contexto filtrado por herramientas deterministas.', en: 'AI performs far better in CI when constrained to a JSON contract and fed deterministic linter context.' },
    ],
    stackByArea: [
      { name: 'Claude Code Headless CLI', area: 'ia' },
      { name: 'Docker Sandbox', area: 'cloud' },
      { name: 'GitHub Actions & REST API', area: 'backend' },
      { name: 'ESLint / Gitleaks', area: 'backend' },
    ],
    tryIt: [
      { es: 'En el diagrama animado inferior, alterná entre "PR Válida (Approve)" y "Falla OWASP / Tipos (Block)".', en: 'In the animated diagram below, toggle between "Clean PR (Approve)" and "OWASP / Type Issue (Block)".' },
      { es: 'Hacé clic en cada nodo (Step 01 a 04) para ver el comando exacto y el contrato JSON.', en: 'Click each node (Step 01–04) to inspect the exact command and JSON contract.' },
      { es: 'Probá los 2 casos de PR reales (Fintech Checkout y Supabase Service Role Leak) debajo del diagrama.', en: 'Switch between the 2 PR cases (Fintech Checkout and Supabase Service Role Leak) below.' },
    ],
  },
  {
    slug: 'mcp-servers-utn',
    projectId: 'mcp-servers-utn',
    status: 'academico',
    period: { from: '2025', to: 'Actualidad' },
    type: 'academico',
    teamContext: {
      es: 'Beca de Investigación UTN-BAR (G.I.E.S.I.N., UTN-FRRe)',
      en: 'UTN-BAR Research Fellowship (G.I.E.S.I.N., UTN-FRRe)',
    },
    readingTime: '2 min',
    context: {
      es: 'Servidores Model Context Protocol (MCP) desarrollados dentro del grupo de investigación G.I.E.S.I.N. para conectar agentes de IA (Claude Desktop / IDEs) con motores estadísticos académicos (InfoStat y Jamovi sobre R).',
      en: 'Model Context Protocol (MCP) servers built at the G.I.E.S.I.N. research group to connect AI agents (Claude Desktop / IDEs) with academic statistical engines (InfoStat and Jamovi on R).',
    },
    problem: {
      es: 'Los investigadores y estudiantes debían copiar y pegar tablas manualmente entre herramientas estadísticas y asistentes de IA, introduciendo errores de transcripción y sin reproducibilidad.',
      en: 'Researchers and students had to manually copy-paste tables between statistical tools and AI assistants, causing transcription errors and poor reproducibility.',
    },
    solution: {
      es: 'Implementé servidores MCP sobre `stdio` (JSON-RPC 2.0) en Python y Docker con R 4.4 que exponen herramientas tipadas (`data_load`, `results_get_last`, `descriptives`), validan rutas dentro de un sandbox seguro y devuelven resultados estructurados.',
      en: 'Built `stdio` JSON-RPC 2.0 MCP servers in Python and Docker (R 4.4) exposing typed tools (`data_load`, `results_get_last`, `descriptives`), enforcing workspace path sandboxing and returning structured JSON results.',
    },
    decisions: [
      {
        what: { es: 'Validación estricta de rutas (sandbox guard) antes de invocar el motor', en: 'Strict workspace path validation (sandbox guard) before invoking the engine' },
        why: { es: 'Previene ataques de path traversal si un prompt malicioso intenta leer archivos fuera del directorio de trabajo.', en: 'Prevents path traversal if a prompt attempts to read files outside the workspace directory.' },
      },
      {
        what: { es: 'Contenedor Docker reproducible con R 4.4 para MCP-Jamovi', en: 'Reproducible Docker runtime with R 4.4 for MCP-Jamovi' },
        why: { es: 'Evita problemas de versiones locales de R/paquetes entre distintas máquinas del laboratorio.', en: 'Eliminates local R/package version mismatches across lab machines.' },
      },
    ],
    challenges: [
      {
        problem: { es: 'Salidas de texto plano inconsistentes de los motores estadísticos.', en: 'Inconsistent plain-text output from statistical engines.' },
        fix: { es: 'Capa de parsing y normalización hacia contratos JSON consistentes con campos numéricos (`f_value`, `p_value`, `mean`, `sd`).', en: 'Added a parser normalizing raw statistical output into typed numeric JSON contracts.' },
      },
    ],
    results: [
      {
        label: { es: 'Protocolo estándar', en: 'Standard protocol' },
        value: 'MCP JSON-RPC',
        source: { es: 'Repositorios MCP-Infostat y MCP-Jamovi (UTN G.I.E.S.I.N.)', en: 'MCP-Infostat & MCP-Jamovi repositories (UTN G.I.E.S.I.N.)' },
      },
      {
        label: { es: 'Aislamiento', en: 'Isolation' },
        value: 'Docker + R 4.4',
        source: { es: 'Runtime contenedorizado con validación de rutas sandbox', en: 'Containerized runtime with sandbox path guard' },
      },
    ],
    learnings: [
      { es: 'Diseñar herramientas MCP con contratos pequeños, tipados y errores explícitos (-32602) mejora drásticamente la confiabilidad del agente.', en: 'Designing small, typed MCP tools with explicit error codes (-32602) dramatically improves agent reliability.' },
    ],
    stackByArea: [
      { name: 'Python & JSON-RPC 2.0 (stdio)', area: 'backend' },
      { name: 'Model Context Protocol (MCP)', area: 'ia' },
      { name: 'Docker & R 4.4', area: 'cloud' },
      { name: 'InfoStat / Jamovi', area: 'data' },
    ],
    tryIt: [
      { es: 'Alterná en el diagrama animado entre "Consulta ANOVA OK" y "Path Traversal / Error".', en: 'Toggle between "ANOVA Query OK" and "Path Guard / Error" in the animated diagram.' },
      { es: 'Hacé clic en el nodo "MCP Server" para ver cómo bloquea rutas fuera del sandbox.', en: 'Click the "MCP Server" node to inspect how it blocks out-of-sandbox paths.' },
      { es: 'Inspeccioná las 3 llamadas JSON-RPC reales (`data_load`, `results_get_last`, `jamovi_descriptives`).', en: 'Inspect the 3 real JSON-RPC calls (`data_load`, `results_get_last`, `jamovi_descriptives`).' },
    ],
  },
  {
    slug: 'paciscore',
    projectId: 'paciscore',
    status: 'demo',
    period: { from: '2026' },
    type: 'equipo',
    teamContext: {
      es: 'Equipo de 5 personas (Hackatón / Sprint intensivo) · Arquitectura frontend y quality gates',
      en: '5-person team (Intensive sprint) · Frontend architecture & quality gates',
    },
    readingTime: '2 min',
    context: {
      es: 'Directorio y marketplace de oficios y servicios locales con búsqueda por rubro, perfil profesional, reseñas y empaquetado híbrido móvil con Capacitor.',
      en: 'Local trades and services directory/marketplace with category search, professional profiles, reviews, and hybrid mobile packaging via Capacitor.',
    },
    problem: {
      es: 'Coordinar un equipo de 5 personas en un sprint corto manteniendo consistencia visual, tipos estrictos y despliegues sin regresiones.',
      en: 'Coordinating a 5-person team during a short sprint while keeping visual consistency, strict types, and regression-free deploys.',
    },
    solution: {
      es: 'Aplicación full-stack en Next.js 16 + TypeScript + Prisma + HeroUI con documentación `CLAUDE.md` canónica para alinear al equipo y a los asistentes de código bajo verificación automatizada.',
      en: 'Full-stack Next.js 16 + TypeScript + Prisma + HeroUI app backed by a canonical `CLAUDE.md` guide aligning team members and coding assistants under automated checks.',
    },
    decisions: [
      {
        what: { es: 'Archivo CLAUDE.md canónico con convenciones del proyecto', en: 'Canonical CLAUDE.md defining project conventions' },
        why: { es: 'Evitó divergencias de estilo y patrones entre 5 desarrolladores trabajando en paralelo.', en: 'Prevented style and architectural drift across 5 developers shipping in parallel.' },
      },
      {
        what: { es: 'Capa de repositorio desacoplada con modo demo sanitizado', en: 'Decoupled repository layer with sanitized demo mode' },
        why: { es: 'Permite probar la UI real desplegada sin depender de credenciales ni datos de producción.', en: 'Allows testing the real deployed UI without exposing production DB credentials.' },
      },
    ],
    challenges: [
      {
        problem: { es: 'Headers de seguridad estrictos bloqueaban la vista previa embebida y el CSS de Tailwind v4 requería configuración explícita en build standalone.', en: 'Strict security headers blocked embedded previews and Tailwind v4 needed explicit PostCSS wiring in standalone builds.' },
        fix: { es: 'Configuración explícita de `@tailwindcss/postcss` y política `frame-ancestors` acotada únicamente al dominio del portafolio.', en: 'Configured `@tailwindcss/postcss` and scoped `frame-ancestors` strictly to the portfolio domain.' },
      },
    ],
    results: [
      {
        label: { es: 'App desplegada', en: 'Live deployment' },
        value: 'HTTP 200',
        source: { es: 'Demo verificable en paciscor.vercel.app y microservicio UI', en: 'Verifiable demo at paciscor.vercel.app & UI microservice' },
      },
      {
        label: { es: 'Empaquetado', en: 'Packaging' },
        value: 'Web + APK',
        source: { es: 'Next.js 16 + Capacitor para distribución móvil', en: 'Next.js 16 + Capacitor for mobile packaging' },
      },
    ],
    learnings: [
      { es: 'Invertir 30 minutos iniciales en convenciones compartidas y quality gates ahorra horas de resolución de conflictos en sprints cortos.', en: 'Investing 30 minutes upfront in shared conventions and quality gates saves hours of merge conflicts in short sprints.' },
    ],
    stackByArea: [
      { name: 'Next.js 16 & React 19', area: 'frontend' },
      { name: 'TypeScript Strict & HeroUI', area: 'frontend' },
      { name: 'Prisma ORM', area: 'backend' },
      { name: 'Capacitor Mobile', area: 'frontend' },
      { name: 'CLAUDE.md & Quality Gates', area: 'ia' },
    ],
    tryIt: [
      { es: 'Usá el buscador por oficio o ciudad dentro de la demo interactiva.', en: 'Use the trade/city search inside the interactive demo.' },
      { es: 'Abrí el perfil de un profesional para revisar valoraciones y contacto.', en: 'Open a professional profile to inspect ratings and contact details.' },
      { es: 'Probá la vista móvil (390px) o abrilo en nueva pestaña.', en: 'Toggle the mobile preview (390px) or open it in a new tab.' },
    ],
    privateNote: {
      es: 'El repositorio original de Paciscore es privado por acuerdo del equipo; la interfaz real desplegada es públicamente verificable.',
      en: 'The original Paciscore repository is private per team agreement; the real deployed interface is publicly verifiable.',
    },
  },
  {
    slug: 'muunar-escrow',
    projectId: 'muunar-escrow',
    status: 'demo',
    period: { from: '2026' },
    type: 'equipo',
    teamContext: {
      es: 'Equipo Ideathon NEATECH · Desarrollo frontend, flujos financieros y migración',
      en: 'NEATECH Ideathon Team · Frontend, financial state flows & chain migration',
    },
    readingTime: '2 min',
    context: {
      es: 'Plataforma de trazabilidad ganadera compatible con normativa EUDR (libre de deforestación) combinada con liquidaciones en escrow USDC sobre blockchain (Stellar Soroban y migración a Hedera).',
      en: 'EUDR-compliant cattle traceability platform paired with USDC escrow settlements on blockchain (Stellar Soroban and Hedera migration).',
    },
    problem: {
      es: 'Los productores ganaderos del NEA necesitan demostrar trazabilidad ambiental verificable ante compradores internacionales y reducir el riesgo de cobro en operaciones de exportación.',
      en: 'Livestock producers need verifiable environmental traceability for international buyers while reducing counterparty settlement risk.',
    },
    solution: {
      es: 'Aplicación Next.js 16 + TypeScript + Supabase con Row Level Security (RLS) y máquina de estados determinista para el ciclo de cada lote: Fondeo Escrow USDC → Sello EUDR On-Chain → Liberación al productor.',
      en: 'Next.js 16 + TypeScript + Supabase app with Row Level Security (RLS) and a deterministic state machine for each lot: USDC Escrow Funding → On-Chain EUDR Seal → Producer Settlement.',
    },
    decisions: [
      {
        what: { es: 'Máquina de estados determinista para liquidaciones Escrow', en: 'Deterministic state machine for Escrow settlements' },
        why: { es: 'Impide saltos de estado inválidos (ej. liberar fondos sin verificación EUDR previa).', en: 'Prevents invalid state transitions (e.g., releasing funds before EUDR verification).' },
      },
      {
        what: { es: 'Row Level Security (RLS) en Supabase por rol productor/comprador', en: 'Supabase Row Level Security (RLS) per producer/buyer role' },
        why: { es: 'Garantiza aislamiento de datos comerciales directamente en PostgreSQL.', en: 'Enforces commercial data isolation directly at the PostgreSQL layer.' },
      },
    ],
    challenges: [
      {
        problem: { es: 'Adaptar la capa de liquidación desde Stellar Soroban hacia Hedera sin reescribir la interfaz.', en: 'Migrating the settlement layer from Stellar Soroban to Hedera without rewriting the UI.' },
        fix: { es: 'Abstracción del adaptador de red y contratos de dominio en TypeScript estricto.', en: 'Abstracted network adapters and domain contracts in strict TypeScript.' },
      },
    ],
    results: [
      {
        label: { es: 'Repos públicos', en: 'Public repos' },
        value: '2 (Stellar + Hedera)',
        source: { es: 'github.com/extefano/Ideathon-neatech y Ideathon-neatech-hedera', en: 'github.com/extefano/Ideathon-neatech & Ideathon-neatech-hedera' },
      },
      {
        label: { es: 'UI desplegada', en: 'Live UI' },
        value: 'Demo interactiva',
        source: { es: 'Microservicio UI en vivo + demo interna /demos/muunar', en: 'Live UI microservice + internal /demos/muunar demo' },
      },
    ],
    learnings: [
      { es: 'Separar la lógica de dominio financiero de la red blockchain concreta simplifica drásticamente migraciones futuras.', en: 'Decoupling financial domain logic from the underlying chain makes cross-chain migrations straightforward.' },
    ],
    stackByArea: [
      { name: 'Next.js 16 & React 19', area: 'frontend' },
      { name: 'TypeScript Strict', area: 'frontend' },
      { name: 'Supabase PostgreSQL (RLS)', area: 'data' },
      { name: 'Stellar Soroban / Hedera', area: 'backend' },
    ],
    tryIt: [
      { es: 'Explorá los lotes disponibles y su estado de financiamiento en la demo.', en: 'Browse available lots and their financing status in the live demo.' },
      { es: 'Revisá el código fuente público en Stellar y la migración a Hedera en GitHub.', en: 'Inspect both the Stellar and Hedera public repositories on GitHub.' },
      { es: 'Probá la simulación paso a paso del ciclo Escrow USDC en /demos/muunar.', en: 'Test the step-by-step USDC Escrow lifecycle in /demos/muunar.' },
    ],
  },
];

export function getProjectCaseBySlug(slug: string): ProjectCase | undefined {
  return PROJECT_CASES.find((c) => c.slug === slug);
}
