'use client';

import { useEffect, useState } from 'react';
import {
  Check,
  Cloud,
  Code2,
  Copy,
  ExternalLink,
  Layers,
  Maximize2,
  Play,
  Presentation,
  ShieldCheck,
  X,
} from 'lucide-react';
import { DemoBackToPortfolioLink } from '@/components/DemoBackToPortfolioLink';
import { OlistAwsSimulator } from '@/components/demos/OlistAwsSimulator';

type TabId = 'animated' | 'slides' | 'code' | 'simulator';

interface ArchitectureSlide {
  id: string;
  shortLabel: string;
  title: string;
  image: string;
  summary: string;
  highlights: string[];
}

interface CodeSnippet {
  id: string;
  shortLabel: string;
  title: string;
  badge: string;
  why: string;
  code: string;
}

const KEY_METRICS = [
  {
    value: '1.55M+',
    label: 'Filas procesadas',
    detail: '9 tablas OLTP desde Supabase → S3 → PostgreSQL 16 DW (Medallion)',
  },
  {
    value: '0 SSH',
    label: 'Superficie expuesta',
    detail: 'CI/CD keyless vía GitHub OIDC + despliegue remoto por AWS SSM',
  },
  {
    value: 'NAT $0',
    label: 'Arquitectura dormida',
    detail: 'Lambda fuera de VPC + EC2 Docker + Bedrock Nova 2 Lite bajo demanda',
  },
];

const ARCHITECTURE_SLIDES: ArchitectureSlide[] = [
  {
    id: 'complete',
    shortLabel: '01 · Completa',
    title: '01 · Arquitectura Cloud AWS Completa',
    image: '/demos/olist-aws/propuesta-b-completo.png',
    summary:
      'Conexión end-to-end en AWS diseñada para operar con costo mínimo ("arquitectura dormida"): EventBridge dispara AWS Lambda (Python 3.14), extrae 9 tablas de Supabase OLTP a Amazon S3 (.csv.gz + manifest.json), dispara por AWS SSM el orquestador ETL en EC2 Docker, alimenta PostgreSQL 16 DW + Metabase + Portal Streamlit con Amazon Bedrock (Nova 2 Lite) y reporta cada corrida por SNS y CloudWatch.',
    highlights: [
      'Ingesta serverless fuera de VPC en AWS Lambda Python 3.14',
      'Cero puertos SSH expuestos: control remoto 100% vía AWS SSM SendCommand',
      'Monitoreo con CloudWatch + alertas automáticas por correo vía Amazon SNS',
    ],
  },
  {
    id: 'data',
    shortLabel: '02 · Medallion',
    title: '02 · Arquitectura de Datos Medallion (Bronze → Silver → Gold)',
    image: '/demos/olist-aws/propuesta-a-datos.png',
    summary:
      'Transformación reproducible de 1.55M+ filas transaccionales (99,441 pedidos, 1,000,163 registros de geolocalización, pagos, reseñas y marketing) desde S3 Bronze hacia un Data Warehouse PostgreSQL 16 con modelo constelación Gold (2 tablas de hechos, 6 dimensiones y 4 vistas OLAP de solo lectura `gold_ro`).',
    highlights: [
      'Aislamiento de lectura: Metabase y Bedrock consultan solo el rol `gold_ro` del DW',
      'Cuadratura automática de totales en cada corrida ETL con verificación de integridad',
      'Caché LRU en el asistente Amazon Bedrock para latencia baja y resiliencia ErrorLLM',
    ],
  },
  {
    id: 'deploy',
    shortLabel: '03 · CI/CD',
    title: '03 · CI/CD Keyless (OIDC + SSM) y Entornos Prod / QA',
    image: '/demos/olist-aws/propuesta-a-deployment.png',
    summary:
      'Pipeline automatizado en GitHub Actions que corre `pytest`, autentica contra AWS usando OIDC (sin access keys estáticas guardadas en GitHub) y despliega en la EC2 por AWS SSM. Caddy gestiona HTTPS automático, redirige `/portal/` (rama `main`) y `/QA/` (rama `develop`) e inyecta los headers de PWA instalable.',
    highlights: [
      'Autenticación efímera OIDC (`id-token: write`) + `aws ssm wait command-executed`',
      'Entorno permanente `/QA/` desplegado automáticamente desde la rama `develop`',
      'Redirección limpia desde IP elástica HTTP al dominio HTTPS oficial con Caddy',
    ],
  },
];

const AWS_CODE_SNIPPETS: CodeSnippet[] = [
  {
    id: 'lambda',
    shortLabel: 'Lambda Bronze',
    title: 'AWS Lambda · extract_olist_bronze.py',
    badge: 'Python 3.14 · Serverless + S3 + SSM',
    why: 'Extrae las 9 tablas OLTP en formato .csv.gz + manifest.json hacia S3 Bronze y dispara el orquestador ETL en EC2 vía AWS SSM sin abrir SSH, publicando alertas en SNS ante cualquier falla.',
    code: `# lambda/extract_olist_bronze.py (extracto real del repositorio)
ECOMMERCE_TABLES: list[tuple[str, str]] = [
    ("ecommerce", "clientes"),
    ("ecommerce", "geolocalizacion"),
    ("ecommerce", "items_pedido"),
    ("ecommerce", "pagos_pedido"),
    ("ecommerce", "pedidos"),
    ("ecommerce", "productos"),
    ("ecommerce", "resenas_pedido"),
    ("ecommerce", "traduccion_categorias_producto"),
    ("ecommerce", "vendedores"),
]
# Variables de entorno en AWS Lambda:
# - OLIST_RO_DSN          -> Conexión read-only a Supabase PostgreSQL 17
# - S3_BUCKET / S3_PREFIX -> s3://<bucket>/bronze/ (archivos .csv.gz + manifest.json)
# - EC2_INSTANCE_ID       -> Dispara scripts/orchestrator.py vía AWS SSM SendCommand
# - SNS_TOPIC_ARN         -> Notificación inmediata por email ante errores`,
  },
  {
    id: 'oidc-ssm',
    shortLabel: 'GitHub Actions',
    title: 'GitHub Actions · deploy-portal.yml (OIDC + AWS SSM)',
    badge: 'CI/CD Keyless · Zero SSH',
    why: 'Ejecuta pytest antes de tocar producción y despliega servicios Docker Compose en la EC2 sin llaves AWS permanentes ni puerto 22 abierto, esperando el resultado real con `aws ssm wait`.',
    code: `# .github/workflows/deploy-portal.yml (extracto real)
permissions:
  id-token: write   # OIDC efímero hacia AWS IAM Role
  contents: read

jobs:
  test-antes-de-deploy:
    steps:
      - run: python -m pytest -q tests

  deploy:
    needs: test-antes-de-deploy
    steps:
      - name: Ejecutar despliegue remoto vía AWS SSM (sin SSH)
        run: |
          CMD_ID=$(aws ssm send-command --instance-ids "$EC2_INSTANCE_ID" ...)
          aws ssm wait command-executed --command-id "$CMD_ID" --instance-id "$EC2_INSTANCE_ID"
          STATUS=$(aws ssm get-command-invocation --query "Status" --output text)
          [ "$STATUS" = "Success" ]`,
  },
  {
    id: 'caddy',
    shortLabel: 'Caddyfile PWA',
    title: 'Reverse Proxy & PWA · infra/docker/caddy/Caddyfile',
    badge: 'HTTPS Automático · /portal/ + /QA/',
    why: 'Unifica en un único dominio HTTPS el portal de producción (`/portal/`), el entorno permanente de pruebas (`/QA/`), Metabase BI y la inyección automática de Service Worker + Manifest PWA.',
    code: `# infra/docker/caddy/Caddyfile (extracto real)
# /          -> redirige a /portal/
# /portal/*  -> Streamlit producción (rama main)
# /QA/*      -> Streamlit QA permanente (rama develop)
# resto      -> Metabase BI (conectado a gold_ro)

(pwa) {
  @pwa-{args[0]} path /{args[0]}/manifest.webmanifest /{args[0]}/sw.js /{args[0]}/offline.html
  handle @pwa-{args[0]} {
    uri strip_prefix /{args[0]}
    root * /srv/pwa
    header Service-Worker-Allowed /{args[0]}/
    file_server
  }
  handle /{args[0]}* {
    reverse_proxy {args[1]}
  }
}`,
  },
];

interface DiagramHeightMessage {
  type?: unknown;
  height?: unknown;
}

export default function OlistAwsShowcasePage() {
  const [activeTab, setActiveTab] = useState<TabId>('animated');
  const [slideIdx, setSlideIdx] = useState(0);
  const [codeIdx, setCodeIdx] = useState(0);
  const [diagramHeight, setDiagramHeight] = useState(860);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const currentSlide = ARCHITECTURE_SLIDES[slideIdx] ?? ARCHITECTURE_SLIDES[0];
  const currentSnippet = AWS_CODE_SNIPPETS[codeIdx] ?? AWS_CODE_SNIPPETS[0];

  useEffect(() => {
    function handleMessage(event: MessageEvent<DiagramHeightMessage>) {
      if (event.origin !== window.location.origin) return;
      const data = event.data;
      if (!data || data.type !== 'olist-diagram-height') return;
      if (typeof data.height === 'number' && Number.isFinite(data.height) && data.height > 200) {
        setDiagramHeight(Math.ceil(data.height) + 4);
      }
    }
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  useEffect(() => {
    if (!lightboxOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setLightboxOpen(false);
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen]);

  async function handleCopyCode(snippet: CodeSnippet) {
    try {
      await navigator.clipboard.writeText(snippet.code);
      setCopiedId(snippet.id);
      window.setTimeout(() => setCopiedId((prev) => (prev === snippet.id ? null : prev)), 1800);
    } catch {
      setCopiedId(null);
    }
  }

  useEffect(() => {
    if (!lightboxOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxOpen]);

  return (
    <div style={{ minHeight: '100dvh', background: 'var(--bg-canvas)', color: 'var(--ink-primary)' }}>
      {/* Compact Sticky Header */}
      <header className="site-header">
        <div className="container header-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
            <DemoBackToPortfolioLink href="/?focus=cloud" label="Portafolio" />
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
              <span
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 8,
                  background: '#ed5700',
                  color: '#ffffff',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Cloud size={15} />
              </span>
              <strong style={{ fontSize: '0.92rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                Olist AWS Architecture
              </strong>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
            <a
              href="https://dashboard-g10-olist.dev.ar/"
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary btn-sm"
            >
              <ExternalLink size={13} />
              Portal Live
            </a>
            <a
              href="https://github.com/extefano/tpi-bootcamp-devlight-5.0"
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary btn-sm"
            >
              <Code2 size={13} />
              GitHub
            </a>
          </div>
        </div>
      </header>

      <main className="container" style={{ paddingTop: 14, paddingBottom: 40, display: 'grid', gap: 14 }}>
        {/* Canvas-First Navigation Bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 10,
          }}
        >
          <div className="lens-group" role="tablist" aria-label="Secciones de arquitectura Olist AWS">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'animated'}
              className={`lens-pill ${activeTab === 'animated' ? 'active' : ''}`}
              onClick={() => setActiveTab('animated')}
            >
              <Layers size={13} style={{ display: 'inline', marginRight: 5 }} />
              Arquitectura
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'slides'}
              className={`lens-pill ${activeTab === 'slides' ? 'active' : ''}`}
              onClick={() => setActiveTab('slides')}
            >
              <Presentation size={13} style={{ display: 'inline', marginRight: 5 }} />
              Planos (3)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'code'}
              className={`lens-pill ${activeTab === 'code' ? 'active' : ''}`}
              onClick={() => setActiveTab('code')}
            >
              <Code2 size={13} style={{ display: 'inline', marginRight: 5 }} />
              Código
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'simulator'}
              className={`lens-pill ${activeTab === 'simulator' ? 'active' : ''}`}
              onClick={() => setActiveTab('simulator')}
            >
              <Play size={13} style={{ display: 'inline', marginRight: 5 }} />
              Simulador
            </button>
          </div>

          {activeTab === 'animated' && (
            <a
              href="/demos/olist-aws/arquitectura-animada.html"
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary btn-sm"
            >
              <Maximize2 size={13} />
              Pantalla completa
            </a>
          )}
        </div>

        {/* Tab 1: Canvas-First Interactive Architecture Diagram */}
        {activeTab === 'animated' && (
          <section style={{ display: 'grid', gap: 16 }}>
            <iframe
              src="/demos/olist-aws/arquitectura-animada.html"
              title="Diagrama interactivo de arquitectura AWS Olist"
              scrolling="no"
              style={{
                width: '100%',
                height: diagramHeight,
                border: 0,
                display: 'block',
                background: 'transparent',
              }}
            />

            {/* Executive Summary Metrics — below canvas so diagram owns the first fold */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
              {KEY_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="surface-card"
                  style={{ padding: '14px 16px', display: 'grid', gap: 4 }}
                >
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                    <span
                      style={{
                        fontSize: '1.25rem',
                        fontWeight: 700,
                        letterSpacing: '-0.02em',
                        fontVariantNumeric: 'tabular-nums',
                        color: 'var(--ink-primary)',
                      }}
                    >
                      {metric.value}
                    </span>
                    <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--ink-secondary)' }}>
                      {metric.label}
                    </span>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', lineHeight: 1.4, color: 'var(--ink-muted)' }}>
                    {metric.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Tab 2: 3 Architecture Slides with Click-to-Zoom Lightbox */}
        {activeTab === 'slides' && currentSlide && (
          <section style={{ display: 'grid', gap: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
              <div className="lens-group" role="tablist" aria-label="Seleccionar plano">
                {ARCHITECTURE_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === slideIdx}
                    className={`lens-pill ${idx === slideIdx ? 'active' : ''}`}
                    onClick={() => setSlideIdx(idx)}
                  >
                    {slide.shortLabel}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setLightboxOpen(true)}
              >
                <Maximize2 size={13} />
                Ampliar plano
              </button>
            </div>

            <div className="surface-card" style={{ padding: 14, display: 'grid', gap: 14 }}>
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={`Ampliar ${currentSlide.title}`}
                style={{
                  borderRadius: 'var(--radius-md)',
                  overflow: 'hidden',
                  border: '1px solid var(--border-subtle)',
                  background: '#ffffff',
                  padding: 8,
                  cursor: 'zoom-in',
                  width: '100%',
                }}
              >
                <img
                  src={currentSlide.image}
                  alt={currentSlide.title}
                  style={{ width: '100%', height: 'auto', maxHeight: '62vh', objectFit: 'contain', display: 'block', margin: '0 auto' }}
                />
              </button>

              <div>
                <h2 style={{ margin: 0, fontSize: '1.08rem' }}>{currentSlide.title}</h2>
                <p style={{ marginTop: 6, marginBottom: 0, fontSize: '0.88rem', lineHeight: 1.5, color: 'var(--ink-secondary)' }}>
                  {currentSlide.summary}
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 8 }}>
                {currentSlide.highlights.map((item) => (
                  <div
                    key={item}
                    style={{
                      padding: '10px 12px',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--bg-canvas)',
                      fontSize: '0.82rem',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 8,
                    }}
                  >
                    <ShieldCheck size={15} style={{ color: 'var(--accent-emerald-ink)', flexShrink: 0, marginTop: 2 }} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Tab 3: Real AWS Infrastructure Code with Copy Button */}
        {activeTab === 'code' && currentSnippet && (
          <section style={{ display: 'grid', gap: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
              <div className="lens-group" role="tablist" aria-label="Seleccionar archivo de infraestructura">
                {AWS_CODE_SNIPPETS.map((snip, idx) => (
                  <button
                    key={snip.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === codeIdx}
                    className={`lens-pill ${idx === codeIdx ? 'active' : ''}`}
                    onClick={() => setCodeIdx(idx)}
                  >
                    {snip.shortLabel}
                  </button>
                ))}
              </div>

              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => void handleCopyCode(currentSnippet)}
              >
                {copiedId === currentSnippet.id ? <Check size={13} /> : <Copy size={13} />}
                {copiedId === currentSnippet.id ? 'Copiado' : 'Copiar código'}
              </button>
            </div>

            <div className="surface-card" style={{ display: 'grid', gap: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                <strong style={{ fontSize: '0.96rem' }}>{currentSnippet.title}</strong>
                <span className="tag tag-emerald">{currentSnippet.badge}</span>
              </div>
              <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
                <strong>Decisión técnica:</strong> {currentSnippet.why}
              </p>
              <pre className="code-block">{currentSnippet.code}</pre>
            </div>
          </section>
        )}

        {/* Tab 4: Interactive ETL & Bedrock Simulator */}
        {activeTab === 'simulator' && (
          <OlistAwsSimulator locale="es" liveUrl="https://dashboard-g10-olist.dev.ar/" />
        )}
      </main>

      {/* Lightbox Modal for Architecture Slides */}
      {lightboxOpen && currentSlide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentSlide.title}
          onClick={() => setLightboxOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 80,
            background: 'rgba(0, 0, 0, 0.78)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
          }}
        >
          <div
            onClick={(event) => event.stopPropagation()}
            style={{
              position: 'relative',
              maxWidth: '94vw',
              maxHeight: '92dvh',
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-lg)',
              padding: 16,
              boxShadow: 'var(--shadow-lg)',
            }}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Cerrar vista ampliada"
              style={{
                position: 'absolute',
                top: 10,
                right: 10,
                width: 34,
                height: 34,
                borderRadius: 9999,
                border: '1px solid var(--border-strong)',
                background: 'var(--bg-material)',
                color: 'var(--ink-primary)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={16} />
            </button>
            <img
              src={currentSlide.image}
              alt={currentSlide.title}
              style={{ maxWidth: '88vw', maxHeight: '84dvh', objectFit: 'contain', display: 'block' }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
