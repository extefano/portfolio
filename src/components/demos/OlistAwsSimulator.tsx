'use client';

import { useState } from 'react';
import { ExternalLink, Play, RefreshCw, Sparkles } from 'lucide-react';
import type { Locale } from '@/data/types';

interface OlistAwsSimulatorProps {
  locale: Locale;
  liveUrl: string;
}

const PIPELINE_STAGES = [
  {
    id: 'supabase',
    name: 'Supabase PostgreSQL 17 (OLTP)',
    detail: '9 tablas ecommerce (1,551,701 filas) + 2 tablas marketing (RLS activo)',
  },
  {
    id: 'lambda',
    name: 'EventBridge → AWS Lambda (Python 3.14)',
    detail: 'extract_olist_bronze.py · Extracción diaria/a demanda a Amazon S3',
  },
  {
    id: 's3',
    name: 'Amazon S3 Data Lake (Medallion)',
    detail: 'Capas inmutables s3://olist-lake/{bronze,silver,gold}/',
  },
  {
    id: 'ssm',
    name: 'GitHub Actions OIDC + AWS SSM',
    detail: 'SendCommand sin SSH → EC2 t3.small (Docker Compose) + notificación SNS',
  },
  {
    id: 'dw',
    name: 'PostgreSQL 16 DW (Gold Constellation)',
    detail: '2 tablas de hechos + 6 dimensiones + 4 vistas OLAP → Metabase & Bedrock',
  },
];

const BEDROCK_PRESETS = [
  {
    q: '¿Cuál es el ticket promedio y tasa de entrega a tiempo en el modelo Gold?',
    a: 'Sobre 99,441 pedidos procesados en gold.fact_pedidos: ticket promedio R$ 154.10, tasa de entrega dentro del SLA estimado del 91.9%, con mayor volumen concentrado en SP (41.9%), RJ (12.9%) y MG (11.7%). Caché LRU: HIT (18ms).',
  },
  {
    q: '¿Cómo se garantiza que no haya puertos SSH abiertos en producción?',
    a: 'El CI/CD en GitHub Actions autentica vía OIDC (sin access keys estáticas) y ejecuta despliegue remoto mediante AWS Systems Manager (SSM SendCommand) contra la EC2. Caddy gestiona HTTPS automático para producción y el entorno /QA/ (rama develop).',
  },
  {
    q: '¿Qué pasa si Amazon Bedrock supera cuota o devuelve error transitorio?',
    a: 'El portal aplica caché LRU por consulta normalizada y manejo resiliente ErrorLLM con fallback controlado y telemetría en Amazon CloudWatch, evitando caídas de la sesión en Streamlit.',
  },
];

export function OlistAwsSimulator({ locale, liveUrl }: OlistAwsSimulatorProps) {
  const [activeStage, setActiveStage] = useState<number>(4);
  const [running, setRunning] = useState(false);
  const [selectedPromptIdx, setSelectedPromptIdx] = useState(0);

  const runPipeline = () => {
    if (running) return;
    setRunning(true);
    setActiveStage(0);
    let step = 0;
    const timer = window.setInterval(() => {
      step += 1;
      if (step >= PIPELINE_STAGES.length) {
        window.clearInterval(timer);
        setActiveStage(PIPELINE_STAGES.length - 1);
        setRunning(false);
      } else {
        setActiveStage(step);
      }
    }, 520);
  };

  const activePreset = BEDROCK_PRESETS[selectedPromptIdx] ?? BEDROCK_PRESETS[0];

  return (
    <div style={{ display: 'grid', gap: 18 }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
          padding: '12px 16px',
          borderRadius: 'var(--radius-md)',
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <div>
          <strong style={{ fontSize: '0.92rem' }}>
            {locale === 'es'
              ? 'Simulador Interactivo AWS Medallion + Amazon Bedrock'
              : 'Interactive AWS Medallion + Amazon Bedrock Simulator'}
          </strong>
          <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
            {locale === 'es'
              ? 'Disponible 24/7 aunque la EC2 productiva esté en modo ahorro ("arquitectura dormida").'
              : 'Available 24/7 even when the production EC2 instance is parked in cost-saving sleep mode.'}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-primary btn-sm" onClick={runPipeline} disabled={running}>
            {running ? <RefreshCw size={14} /> : <Play size={14} />}
            {running
              ? locale === 'es'
                ? 'Ejecutando ETL...'
                : 'Running ETL...'
              : locale === 'es'
                ? 'Simular corrida AWS'
                : 'Simulate AWS Run'}
          </button>
          <a href={liveUrl} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
            <ExternalLink size={14} />
            dashboard-g10-olist.dev.ar
          </a>
        </div>
      </div>

      <div className="sim-grid">
        <div className="sim-panel">
          <div className="eyebrow" style={{ marginBottom: 10 }}>
            {locale === 'es' ? 'Flujo End-to-End AWS' : 'End-to-End AWS Flow'}
          </div>
          <div style={{ display: 'grid', gap: 10 }}>
            {PIPELINE_STAGES.map((stage, idx) => {
              const reached = idx <= activeStage;
              const isCurrent = idx === activeStage;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  style={{
                    textAlign: 'left',
                    padding: '12px 14px',
                    borderRadius: 'var(--radius-sm)',
                    border: `1px solid ${isCurrent ? 'var(--accent-emerald)' : 'var(--border-subtle)'}`,
                    background: reached ? 'var(--bg-surface-elevated)' : 'transparent',
                    opacity: reached ? 1 : 0.55,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontWeight: 700, fontSize: '0.86rem' }}>
                      0{idx + 1}. {stage.name}
                    </span>
                    <span className={`tag ${reached ? 'tag-emerald' : ''}`}>
                      {isCurrent && running ? 'RUNNING' : reached ? 'OK' : 'IDLE'}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--ink-secondary)', marginTop: 4 }}>
                    {stage.detail}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="sim-panel" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="eyebrow" style={{ marginBottom: 0 }}>
            <Sparkles size={13} style={{ display: 'inline', marginRight: 6 }} />
            Amazon Bedrock · Nova 2 Lite (Demo)
          </div>
          <div style={{ display: 'grid', gap: 6 }}>
            {BEDROCK_PRESETS.map((preset, idx) => (
              <button
                key={preset.q}
                type="button"
                onClick={() => setSelectedPromptIdx(idx)}
                style={{
                  textAlign: 'left',
                  padding: '9px 11px',
                  borderRadius: 'var(--radius-sm)',
                  border: `1px solid ${idx === selectedPromptIdx ? 'var(--accent-amber)' : 'var(--border-subtle)'}`,
                  background: idx === selectedPromptIdx ? 'var(--accent-amber-soft)' : 'var(--bg-surface-elevated)',
                  fontSize: '0.8rem',
                  color: 'var(--ink-primary)',
                }}
              >
                {preset.q}
              </button>
            ))}
          </div>

          {activePreset && (
            <div className="code-block" style={{ whiteSpace: 'pre-wrap' }}>
              <div style={{ color: 'var(--accent-emerald-ink)', marginBottom: 6 }}>
                [bedrock:nova-2-lite · schema:gold_ro · cache:LRU]
              </div>
              {activePreset.a}
            </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginTop: 'auto' }}>
            <div className="metric-box" style={{ padding: 10 }}>
              <div className="metric-value" style={{ fontSize: '1rem' }}>99,441</div>
              <div className="metric-label">Pedidos</div>
            </div>
            <div className="metric-box" style={{ padding: 10 }}>
              <div className="metric-value" style={{ fontSize: '1rem' }}>1,000,163</div>
              <div className="metric-label">Geoloc rows</div>
            </div>
            <div className="metric-box" style={{ padding: 10 }}>
              <div className="metric-value" style={{ fontSize: '1rem' }}>2H + 6D</div>
              <div className="metric-label">Modelo Gold</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
