'use client';

import { useEffect, useState } from 'react';
import { AlertTriangle, BatteryCharging, Power, ShieldCheck, Zap } from 'lucide-react';
import type { Locale } from '@/data/types';

interface UpsTelemetrySimulatorProps {
  locale: Locale;
}

type UpsMode = 'ONLINE' | 'ON_BATTERY';

export function UpsTelemetrySimulator({ locale }: UpsTelemetrySimulatorProps) {
  const [mode, setMode] = useState<UpsMode>('ONLINE');
  const [batteryPct, setBatteryPct] = useState(100);
  const [loadKva, setLoadKva] = useState(6.4);
  const [events, setEvents] = useState<string[]>([
    '[00:00:01] INFO  UPS-SRT-10K-SIM :: Estado ONLINE · Tensión de red estable (221.4 V)',
    '[00:00:04] INFO  Bot-UPS Python  :: Telemetría verificada · Banco de baterías 100% · Autonomía 48 min',
  ]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setLoadKva((prev) => {
        const delta = (Math.random() - 0.5) * 0.3;
        return Number(Math.min(Math.max(prev + delta, 5.4), 7.8).toFixed(1));
      });
      setBatteryPct((prev) => {
        if (mode === 'ON_BATTERY') return Math.max(prev - 2, 18);
        return Math.min(prev + 3, 100);
      });
    }, 1400);
    return () => window.clearInterval(interval);
  }, [mode]);

  const togglePowerOutage = () => {
    const now = new Date().toTimeString().slice(0, 8);
    if (mode === 'ONLINE') {
      setMode('ON_BATTERY');
      setEvents((prev) => [
        `[${now}] ALERT Grid Loss Detected :: Entrada 0.0 V — Conmutación instantánea a banco de baterías (0 ms)`,
        `[${now}] NOTIF Bot-UPS Telegram/Alert :: Alerta enviada a guardia DataCenter · Autonomía estimada ${Math.round(batteryPct * 0.45)} min`,
        ...prev.slice(0, 5),
      ]);
    } else {
      setMode('ONLINE');
      setEvents((prev) => [
        `[${now}] OK    Grid Restored :: Entrada 220.8 V estable — Recarga de banco de baterías iniciada`,
        ...prev.slice(0, 5),
      ]);
    }
  };

  const inputVoltage = mode === 'ONLINE' ? '221.4 V' : '0.0 V';
  const outputVoltage = '220.0 V';
  const runtimeMin = Math.max(Math.round(batteryPct * 0.48), 8);
  const loadPct = Math.round((loadKva / 10) * 100);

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
          background: mode === 'ONLINE' ? 'var(--bg-surface)' : 'var(--accent-danger-soft)',
          border: `1px solid ${mode === 'ONLINE' ? 'var(--border-subtle)' : 'var(--accent-danger)'}`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {mode === 'ONLINE' ? (
            <ShieldCheck size={20} style={{ color: 'var(--accent-emerald-ink)' }} />
          ) : (
            <AlertTriangle size={20} style={{ color: 'var(--accent-danger)' }} />
          )}
          <div>
            <strong style={{ fontSize: '0.92rem' }}>
              APC Smart-UPS SRT 10000 (10 kVA) —{' '}
              {mode === 'ONLINE'
                ? locale === 'es'
                  ? 'Operación Normal Online'
                  : 'Normal Online Mode'
                : locale === 'es'
                  ? 'ALERTA: Operando en Baterías'
                  : 'ALERT: Running on Battery'}
            </strong>
            <div style={{ fontSize: '0.78rem', color: 'var(--ink-secondary)' }}>
              {locale === 'es'
                ? 'Visualización gráfica educativa 100% sanitizada (sin IPs, credenciales ni nombres internos).'
                : '100% sanitized educational telemetry animation (zero internal IPs, credentials, or hostnames).'}
            </div>
          </div>
        </div>

        <button
          type="button"
          className={`btn btn-sm ${mode === 'ONLINE' ? 'btn-secondary' : 'btn-primary'}`}
          onClick={togglePowerOutage}
        >
          <Power size={14} />
          {mode === 'ONLINE'
            ? locale === 'es'
              ? 'Simular Corte Eléctrico'
              : 'Simulate Grid Outage'
            : locale === 'es'
              ? 'Restaurar Suministro'
              : 'Restore Grid Power'}
        </button>
      </div>

      {/* Animated SVG Power Topology */}
      <div className="sim-panel">
        <div className="eyebrow" style={{ marginBottom: 10 }}>
          {locale === 'es' ? 'Diagrama de Flujo Energético en Vivo' : 'Live Power Flow Topology'}
        </div>
        <svg viewBox="0 0 820 175" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="UPS SRT 10000 Power Flow">
          <defs>
            <style>{`
              @keyframes flowDash { to { stroke-dashoffset: -28; } }
              .flow-active { stroke-dasharray: 8 6; animation: flowDash 0.8s linear infinite; }
            `}</style>
          </defs>

          {/* Grid Node */}
          <rect x="16" y="42" width="140" height="72" rx="10" fill="var(--bg-surface-elevated)" stroke={mode === 'ONLINE' ? '#10b981' : '#ef4444'} strokeWidth="2" />
          <text x="86" y="72" textAnchor="middle" fill="var(--ink-primary)" fontSize="13" fontWeight="700">Red Eléctrica</text>
          <text x="86" y="94" textAnchor="middle" fill={mode === 'ONLINE' ? '#34d399' : '#ef4444'} fontSize="12" fontFamily="monospace">{inputVoltage}</text>

          {/* Line Grid -> Inverter */}
          <line
            x1="156"
            y1="78"
            x2="310"
            y2="78"
            stroke={mode === 'ONLINE' ? '#10b981' : '#ef4444'}
            strokeWidth="3"
            className={mode === 'ONLINE' ? 'flow-active' : undefined}
            strokeDasharray={mode === 'ONLINE' ? undefined : '4 6'}
          />

          {/* UPS Core */}
          <rect x="310" y="24" width="200" height="108" rx="12" fill="var(--bg-surface-elevated)" stroke={mode === 'ONLINE' ? '#10b981' : '#e59a3c'} strokeWidth="2" />
          <text x="410" y="54" textAnchor="middle" fill="var(--ink-primary)" fontSize="13" fontWeight="700">Smart-UPS SRT 10 kVA</text>
          <text x="410" y="76" textAnchor="middle" fill="var(--ink-secondary)" fontSize="11" fontFamily="monospace">Doble Conversión Online</text>
          <text x="410" y="102" textAnchor="middle" fill={mode === 'ONLINE' ? '#34d399' : '#f3b562'} fontSize="12" fontFamily="monospace">
            Batería: {batteryPct}% · {runtimeMin} min
          </text>

          {/* Line Inverter -> Racks */}
          <line x1="510" y1="78" x2="664" y2="78" stroke="#10b981" strokeWidth="3" className="flow-active" />

          {/* Critical Racks */}
          <rect x="664" y="42" width="140" height="72" rx="10" fill="var(--bg-surface-elevated)" stroke="#10b981" strokeWidth="2" />
          <text x="734" y="72" textAnchor="middle" fill="var(--ink-primary)" fontSize="13" fontWeight="700">Racks Críticos</text>
          <text x="734" y="94" textAnchor="middle" fill="#34d399" fontSize="12" fontFamily="monospace">{outputVoltage} · {loadKva} kVA</text>

          {/* Bot-UPS Monitor Label */}
          <text x="410" y="158" textAnchor="middle" fill="var(--ink-muted)" fontSize="11" fontFamily="monospace">
            Python Bot Telemetry Loop · Polling 5s · Zero Downtime Protection
          </text>
        </svg>
      </div>

      <div className="sim-grid">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
          <div className="metric-box">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span className="metric-label">Carga Actual</span>
              <Zap size={14} style={{ color: 'var(--accent-amber-ink)' }} />
            </div>
            <div className="metric-value">{loadKva} kVA</div>
            <div className="metric-label">{loadPct}% de 10 kVA</div>
          </div>
          <div className="metric-box">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span className="metric-label">Batería</span>
              <BatteryCharging size={14} style={{ color: 'var(--accent-emerald-ink)' }} />
            </div>
            <div className="metric-value">{batteryPct}%</div>
            <div className="metric-label">Autonomía ~{runtimeMin} min</div>
          </div>
          <div className="metric-box">
            <div className="metric-label">Entrada / Salida</div>
            <div className="metric-value" style={{ fontSize: '1.05rem' }}>{inputVoltage} → {outputVoltage}</div>
            <div className="metric-label">50.0 Hz estabilizada</div>
          </div>
          <div className="metric-box">
            <div className="metric-label">Temperatura Interna</div>
            <div className="metric-value">{mode === 'ONLINE' ? '26.4 °C' : '29.8 °C'}</div>
            <div className="metric-label">Umbral seguro &lt; 40 °C</div>
          </div>
        </div>

        <div className="sim-panel">
          <div className="eyebrow" style={{ marginBottom: 8 }}>
            {locale === 'es' ? 'Log de Alertas del Bot Python' : 'Python Bot Alert Stream'}
          </div>
          <pre className="code-block" style={{ whiteSpace: 'pre-wrap', minHeight: 150 }}>
            {events.join('\n')}
          </pre>
        </div>
      </div>
    </div>
  );
}
