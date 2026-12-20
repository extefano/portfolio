'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, ClipboardCheck, ShieldAlert, Wrench } from 'lucide-react';

interface InspectionPoint {
  id: string;
  label: string;
  critical: boolean;
  passed: boolean;
}

const INITIAL_POINTS: InspectionPoint[] = [
  { id: 'frenos', label: 'Sistema de frenos (eficacia ≥ 50% y desequilibrio < 20%)', critical: true, passed: true },
  { id: 'direccion', label: 'Tren delantero, dirección y suspensión', critical: true, passed: true },
  { id: 'neumaticos', label: 'Neumáticos (profundidad de dibujo ≥ 1.6 mm)', critical: true, passed: true },
  { id: 'emisiones', label: 'Control de emisiones contaminantes y escape', critical: false, passed: true },
  { id: 'luces', label: 'Alineación de luces bajas, altas, giro y freno', critical: false, passed: false },
  { id: 'seguridad', label: 'Cinturones, matafuego vigente y balizas', critical: false, passed: true },
];

export default function TallerRtoDemoPage() {
  const [plate, setPlate] = useState('AF 482 KZ');
  const [vehicleModel, setVehicleModel] = useState('Toyota Corolla 2022');
  const [points, setPoints] = useState<InspectionPoint[]>(INITIAL_POINTS);
  const [issuedOblea, setIssuedOblea] = useState<string | null>(null);

  const togglePoint = (id: string) => {
    setIssuedOblea(null);
    setPoints((prev) => prev.map((p) => (p.id === id ? { ...p, passed: !p.passed } : p)));
  };

  const hasCriticalFail = points.some((p) => p.critical && !p.passed);
  const hasMinorFail = points.some((p) => !p.critical && !p.passed);
  const verdict = hasCriticalFail ? 'RECHAZADO' : hasMinorFail ? 'CONDICIONAL (60 días)' : 'APTO (Vigente 12 meses)';

  const issueCertificate = () => {
    const code = `RTO-NEA-${Math.floor(100000 + Math.random() * 900000)}`;
    setIssuedOblea(`${code} · Dominio ${plate.toUpperCase()} · Resultado: ${verdict}`);
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-canvas)', color: 'var(--ink-primary)' }}>
      <header className="site-header">
        <div className="container header-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <Link href="/" className="btn btn-ghost btn-sm">
              <ArrowLeft size={14} />
              Volver al Portafolio
            </Link>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 6,
                  background: 'var(--accent-amber)',
                  color: '#111827',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Wrench size={16} />
              </span>
              <strong>Sistema Taller RTO · UTN DDS</strong>
            </div>
          </div>
          <span className="tag tag-emerald">Demo Interactiva · Casos de Uso</span>
        </div>
      </header>

      <main className="container" style={{ paddingTop: 28, paddingBottom: 56, display: 'grid', gap: 20 }}>
        <div>
          <p className="eyebrow">Trabajo Práctico Integrador — Diseño de Sistemas UTN</p>
          <h1 style={{ margin: 0, fontSize: 'clamp(1.6rem, 3vw, 2.25rem)', letterSpacing: '-0.03em' }}>
            Gestión de Inspección Técnica Vehicular y Emisión de Oblea
          </h1>
          <p style={{ margin: '8px 0 0', color: 'var(--ink-secondary)', maxWidth: '64ch' }}>
            Simulador interactivo de los casos de uso de inspección mecánica, evaluación automática de aptitud y emisión
            de certificado RTO (alojado en este dominio para evitar cold-starts de Render).
          </p>
        </div>

        <div className="sim-grid">
          <div className="sim-panel" style={{ display: 'grid', gap: 12 }}>
            <div className="eyebrow" style={{ marginBottom: 0 }}>
              <ClipboardCheck size={13} style={{ display: 'inline', marginRight: 6 }} />
              Checklist de Línea de Inspección
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <label style={{ display: 'grid', gap: 4, fontSize: '0.8rem' }}>
                <span>Dominio / Patente</span>
                <input className="search-input" style={{ minWidth: 0 }} value={plate} onChange={(e) => setPlate(e.target.value)} />
              </label>
              <label style={{ display: 'grid', gap: 4, fontSize: '0.8rem' }}>
                <span>Vehículo</span>
                <input className="search-input" style={{ minWidth: 0 }} value={vehicleModel} onChange={(e) => setVehicleModel(e.target.value)} />
              </label>
            </div>

            <div style={{ display: 'grid', gap: 8 }}>
              {points.map((pt) => (
                <button
                  key={pt.id}
                  type="button"
                  onClick={() => togglePoint(pt.id)}
                  style={{
                    textAlign: 'left',
                    padding: '10px 12px',
                    borderRadius: 'var(--radius-sm)',
                    border: `1px solid ${pt.passed ? 'var(--border-subtle)' : pt.critical ? 'var(--accent-danger)' : 'var(--accent-amber)'}`,
                    background: 'var(--bg-surface-elevated)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 10,
                  }}
                >
                  <span style={{ fontSize: '0.84rem' }}>
                    {pt.label}{' '}
                    {pt.critical && <span className="tag" style={{ marginLeft: 6 }}>Crítico</span>}
                  </span>
                  <span className={`tag ${pt.passed ? 'tag-emerald' : pt.critical ? '' : 'tag-amber'}`}>
                    {pt.passed ? 'APROBADO' : 'OBSERVADO'}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="sim-panel" style={{ display: 'grid', gap: 14, alignContent: 'start' }}>
            <div className="eyebrow" style={{ marginBottom: 0 }}>Dictamen Técnico Automático</div>
            <div className="metric-box">
              <div className="metric-label">Estado Calculado para {plate.toUpperCase()}</div>
              <div
                className="metric-value"
                style={{
                  fontSize: '1.12rem',
                  color: hasCriticalFail
                    ? 'var(--accent-danger)'
                    : hasMinorFail
                      ? 'var(--accent-amber-ink)'
                      : 'var(--accent-emerald-ink)',
                }}
              >
                {verdict}
              </div>
              <div className="metric-label" style={{ marginTop: 6 }}>
                {vehicleModel} · {points.filter((p) => p.passed).length}/{points.length} controles aprobados
              </div>
            </div>

            <button type="button" className="btn btn-primary" onClick={issueCertificate}>
              {hasCriticalFail ? <ShieldAlert size={16} /> : <CheckCircle2 size={16} />}
              Registrar Inspección y Emitir Certificado
            </button>

            {issuedOblea && (
              <pre className="code-block" style={{ whiteSpace: 'pre-wrap', color: 'var(--accent-emerald-ink)' }}>
                {issuedOblea}
              </pre>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
