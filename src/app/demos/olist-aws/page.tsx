'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Cloud,
  Code2,
  ExternalLink,
  Layers,
  Play,
  Presentation,
  ShieldCheck,
} from 'lucide-react';
import { OlistAwsSimulator } from '@/components/demos/OlistAwsSimulator';

type TabId = 'animated' | 'slides' | 'code' | 'simulator';

const ARCHITECTURE_SLIDES = [
  {
    id: 'complete',
    title: '01 · Arquitectura Cloud AWS Completa (Propuesta B)',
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
    title: '02 · Arquitectura de Datos Medallion (Bronze → Silver → Gold)',
    image: '/demos/olist-aws/propuesta-a-datos.png',
    summary:
      'Transformación reproducible de 1.55M+ filas transaccionales (99,441 pedidos, 1,000,163 registros de geolocalización, pagos, reseñas y marketing) desde S3 Bronze hacia un Data Warehouse PostgreSQL 16 con modelo constelación Gold (2 tablas de hechos, 6 dimensiones y 4 vistas OLAP de solo lectura `gold_ro`).',
    highlights: [
      'Aislamiento de lectura: Metabase y Bedrock consultan solo el rol `gold_ro` del DW (nunca Supabase OLTP)',
      'Cuadratura automática de totales en cada corrida ETL con verificación de integridad',
      'Caché LRU en el asistente Amazon Bedrock para latencia baja y resiliencia ErrorLLM',
    ],
  },
  {
    id: 'deploy',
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

const AWS_CODE_SNIPPETS = [
  {
    id: 'lambda',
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
# - OLIST_RO_DSN         -> Conexión read-only a Supabase PostgreSQL 17
# - S3_BUCKET / S3_PREFIX -> s3://<bucket>/bronze/ (archivos .csv.gz + manifest.json)
# - EC2_INSTANCE_ID      -> Dispara scripts/orchestrator.py vía AWS SSM SendCommand
# - SNS_TOPIC_ARN        -> Notificación inmediata por email ante errores`,
  },
  {
    id: 'oidc-ssm',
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

export default function OlistAwsShowcasePage() {
  const [activeTab, setActiveTab] = useState<TabId>('animated');
  const [slideIdx, setSlideIdx] = useState(0);
  const [codeIdx, setCodeIdx] = useState(0);

  const currentSlide = ARCHITECTURE_SLIDES[slideIdx] ?? ARCHITECTURE_SLIDES[0];
  const currentSnippet = AWS_CODE_SNIPPETS[codeIdx] ?? AWS_CODE_SNIPPETS[0];

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-canvas)', color: 'var(--ink-primary)' }}>
      <header className="site-header">
        <div className="container header-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Link href="/?focus=cloud" className="btn btn-ghost btn-sm">
              <ArrowLeft size={14} />
              Portafolio
            </Link>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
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
                }}
              >
                <Cloud size={16} />
              </span>
              <strong style={{ fontSize: '0.92rem' }}>Olist AWS Cloud Architecture · Bootcamp 5.0</strong>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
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
              Repo GitHub
            </a>
          </div>
        </div>
      </header>

      <main className="container" style={{ paddingTop: 24, paddingBottom: 48, display: 'grid', gap: 20 }}>
        {/* Executive Summary Strip */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16 }}>
          <div>
            <p className="eyebrow">Arquitectura Cloud AWS End-to-End · Mi Trabajo de Infraestructura</p>
            <h1 style={{ margin: 0, fontSize: 'clamp(1.45rem, 2.8vw, 2.15rem)', letterSpacing: '-0.03em' }}>
              Cómo conecté AWS Lambda, S3 Medallion, SSM/OIDC, EC2 Docker y Bedrock
            </h1>
          </div>

          {/* Apple HIG Segmented Control Tabs */}
          <div className="lens-group" role="tablist" aria-label="Olist AWS sections">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'animated'}
              className={`lens-pill ${activeTab === 'animated' ? 'active' : ''}`}
              onClick={() => setActiveTab('animated')}
            >
              <Layers size={13} style={{ display: 'inline', marginRight: 5 }} />
              Diagrama Animado
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'slides'}
              className={`lens-pill ${activeTab === 'slides' ? 'active' : ''}`}
              onClick={() => setActiveTab('slides')}
            >
              <Presentation size={13} style={{ display: 'inline', marginRight: 5 }} />
              Presentación (3 Planos)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'code'}
              className={`lens-pill ${activeTab === 'code' ? 'active' : ''}`}
              onClick={() => setActiveTab('code')}
            >
              <Code2 size={13} style={{ display: 'inline', marginRight: 5 }} />
              Código AWS Real
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'simulator'}
              className={`lens-pill ${activeTab === 'simulator' ? 'active' : ''}`}
              onClick={() => setActiveTab('simulator')}
            >
              <Play size={13} style={{ display: 'inline', marginRight: 5 }} />
              Simulador ETL + Bedrock
            </button>
          </div>
        </div>

        {/* Tab 1: Real Animated Interactive Architecture HTML from Repo */}
        {activeTab === 'animated' && (
          <div className="surface-card" style={{ padding: 14, display: 'grid', gap: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
              <span style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                Diagrama interactivo animado original del repositorio (<strong>PR #27</strong>): explorá el flujo en vivo
                de cada servicio AWS desde Supabase hasta Metabase y Amazon Bedrock.
              </span>
              <a
                href="/demos/olist-aws/arquitectura-animada.html"
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <ExternalLink size={13} />
                Abrir diagrama en pestaña aparte
              </a>
            </div>
            <div
              style={{
                borderRadius: 'var(--radius-md)',
                overflow: 'hidden',
                border: '1px solid var(--border-subtle)',
                background: '#0f172a',
              }}
            >
              <iframe
                src="/demos/olist-aws/arquitectura-animada.html"
                title="Diagrama Animado de Arquitectura AWS Olist"
                style={{ width: '100%', height: '66vh', minHeight: 460, border: 0, display: 'block' }}
              />
            </div>
          </div>
        )}

        {/* Tab 2: 3 Real Architecture Slides */}
        {activeTab === 'slides' && currentSlide && (
          <div style={{ display: 'grid', gap: 16 }}>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {ARCHITECTURE_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  className={`lens-pill ${idx === slideIdx ? 'active' : ''}`}
                  style={{ border: '1px solid var(--border-subtle)' }}
                  onClick={() => setSlideIdx(idx)}
                >
                  {slide.title}
                </button>
              ))}
            </div>

            <div className="surface-card" style={{ display: 'grid', gap: 16 }}>
              <div>
                <h2 style={{ margin: 0, fontSize: '1.15rem' }}>{currentSlide.title}</h2>
                <p style={{ marginTop: 6 }}>{currentSlide.summary}</p>
              </div>

              <div
                style={{
                  borderRadius: 'var(--radius-md)',
                  overflow: 'hidden',
                  border: '1px solid var(--border-subtle)',
                  background: '#ffffff',
                  padding: 12,
                }}
              >
                <img
                  src={currentSlide.image}
                  alt={currentSlide.title}
                  style={{ width: '100%', height: 'auto', maxHeight: '56vh', objectFit: 'contain', display: 'block', margin: '0 auto' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 10 }}>
                {currentSlide.highlights.map((item) => (
                  <div
                    key={item}
                    style={{
                      padding: '12px 14px',
                      borderRadius: 'var(--radius-md)',
                      background: 'var(--bg-canvas)',
                      fontSize: '0.84rem',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 8,
                    }}
                  >
                    <ShieldCheck size={16} style={{ color: 'var(--accent-blue)', flexShrink: 0, marginTop: 2 }} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Real AWS Infrastructure Code from Repo */}
        {activeTab === 'code' && currentSnippet && (
          <div style={{ display: 'grid', gap: 16 }}>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {AWS_CODE_SNIPPETS.map((snip, idx) => (
                <button
                  key={snip.id}
                  type="button"
                  className={`lens-pill ${idx === codeIdx ? 'active' : ''}`}
                  style={{ border: '1px solid var(--border-subtle)' }}
                  onClick={() => setCodeIdx(idx)}
                >
                  {snip.title}
                </button>
              ))}
            </div>

            <div className="surface-card" style={{ display: 'grid', gap: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                <strong style={{ fontSize: '1rem' }}>{currentSnippet.title}</strong>
                <span className="tag tag-emerald">{currentSnippet.badge}</span>
              </div>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
                <strong>Decisión de arquitectura:</strong> {currentSnippet.why}
              </p>
              <pre className="code-block">{currentSnippet.code}</pre>
            </div>
          </div>
        )}

        {/* Tab 4: Interactive ETL & Bedrock Simulator */}
        {activeTab === 'simulator' && (
          <OlistAwsSimulator locale="es" liveUrl="https://dashboard-g10-olist.dev.ar/" />
        )}
      </main>
    </div>
  );
}
