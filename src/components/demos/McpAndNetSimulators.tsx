'use client';

import { useState } from 'react';
import type { Locale } from '@/data/types';

const MCP_TOOLS = [
  {
    name: 'data_load',
    request: `{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"data_load","arguments":{"path":"ensayo_rendimiento.csv","delimiter":","}}}`,
    response: `{"ok":true,"engine":"InfoStat-MCP","rows":1480,"columns":["bloque","tratamiento","rendimiento_kg"],"sandbox_path_verified":true}`,
  },
  {
    name: 'results_get_last',
    request: `{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"results_get_last","arguments":{"format":"structured","analysis":"anova_dca"}}}`,
    response: `{"ok":true,"analysis":"anova_dca","f_value":14.82,"p_value":0.0003,"significant":true,"normality_shapiro_p":0.41}`,
  },
  {
    name: 'jamovi_descriptives (Docker + R)',
    request: `{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"descriptives","arguments":{"dataset":"cohorte_utn.omv","vars":["nota_final"]}}}`,
    response: `{"ok":true,"runtime":"docker:r-4.4","n":312,"mean":7.84,"sd":1.21,"median":8.0,"missing":0}`,
  },
];

export function McpInspectorSimulator({ locale }: { locale: Locale }) {
  const [idx, setIdx] = useState(0);
  const current = MCP_TOOLS[idx] ?? MCP_TOOLS[0];

  return (
    <div style={{ display: 'grid', gap: 14 }}>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {MCP_TOOLS.map((tool, i) => (
          <button
            key={tool.name}
            type="button"
            className={`lens-pill ${i === idx ? 'active' : ''}`}
            onClick={() => setIdx(i)}
          >
            {tool.name}
          </button>
        ))}
      </div>
      {current && (
        <div className="sim-grid">
          <div className="sim-panel">
            <div className="eyebrow">{locale === 'es' ? 'Llamada MCP (stdio JSON-RPC)' : 'MCP Call (stdio JSON-RPC)'}</div>
            <pre className="code-block" style={{ whiteSpace: 'pre-wrap' }}>{current.request}</pre>
          </div>
          <div className="sim-panel">
            <div className="eyebrow">{locale === 'es' ? 'Respuesta Estructurada al Agente' : 'Structured Agent Response'}</div>
            <pre className="code-block" style={{ whiteSpace: 'pre-wrap', color: 'var(--accent-emerald-ink)' }}>{current.response}</pre>
          </div>
        </div>
      )}
    </div>
  );
}

const NET_DEVICES = [
  { host: 'EDGE-FW-01', vendor: 'Fortinet FortiGate', role: 'Firewall / VPN', firmware: 'v7.4.5', status: 'UP_TO_DATE' },
  { host: 'CORE-SW-02', vendor: 'MikroTik CRS', role: 'Core Switching', firmware: 'v7.15.3', status: 'UP_TO_DATE' },
  { host: 'CAM-PERIM-04', vendor: 'Hikvision', role: 'IP Camera', firmware: 'v5.5.82', status: 'UPDATE_AVAILABLE' },
  { host: 'NVR-BLDG-01', vendor: 'Dahua', role: 'NVR Recorder', firmware: 'v4.002.0', status: 'UPDATE_AVAILABLE' },
];

export function NetScannerSimulator({ locale }: { locale: Locale }) {
  const [onlyOutdated, setOnlyOutdated] = useState(false);
  const rows = onlyOutdated ? NET_DEVICES.filter((d) => d.status !== 'UP_TO_DATE') : NET_DEVICES;

  return (
    <div style={{ display: 'grid', gap: 14 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
        <span className="mono" style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>
          PS&gt; .\Net-Scanner.ps1 -Subnet 10.20.0.0/24 -AuditFirmware (datos sintéticos)
        </span>
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => setOnlyOutdated((v) => !v)}>
          {onlyOutdated
            ? locale === 'es'
              ? 'Mostrar todos (4)'
              : 'Show all (4)'
            : locale === 'es'
              ? 'Filtrar firmware pendiente (2)'
              : 'Filter pending firmware (2)'}
        </button>
      </div>
      <div className="sim-panel" style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left', color: 'var(--ink-muted)' }}>
              <th style={{ padding: '8px' }}>Host</th>
              <th style={{ padding: '8px' }}>Vendor</th>
              <th style={{ padding: '8px' }}>Role</th>
              <th style={{ padding: '8px' }}>Firmware</th>
              <th style={{ padding: '8px' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.host} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                <td className="mono" style={{ padding: '10px 8px', fontWeight: 600 }}>{row.host}</td>
                <td style={{ padding: '10px 8px' }}>{row.vendor}</td>
                <td style={{ padding: '10px 8px', color: 'var(--ink-secondary)' }}>{row.role}</td>
                <td className="mono" style={{ padding: '10px 8px' }}>{row.firmware}</td>
                <td style={{ padding: '10px 8px' }}>
                  <span className={`tag ${row.status === 'UP_TO_DATE' ? 'tag-emerald' : 'tag-amber'}`}>
                    {row.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const SDD_STEPS = [
  { phase: '1. SPEC', cmd: 'specs/feature/spec.md', out: 'Define reglas de negocio, bordes y criterios de aceptación antes de escribir código.' },
  { phase: '2. TDD RED', cmd: 'npx playwright test / npm test', out: 'Se escriben tests que fallan reproduciendo exactamente el contrato esperado.' },
  { phase: '3. HARNESS + RTK', cmd: 'rtk test && claude -p ...', out: 'RTK resume logs repetitivos ahorrando ~68% de tokens mientras Claude Code itera contra el harness.' },
  { phase: '4. GREEN GATE', cmd: 'tsc --noEmit && vitest run', out: 'Suite 100% en verde verificada por humano antes de aprobar la PR.' },
];

export function SddHarnessSimulator({ locale }: { locale: Locale }) {
  const [step, setStep] = useState(0);
  const current = SDD_STEPS[step] ?? SDD_STEPS[0];

  return (
    <div style={{ display: 'grid', gap: 14 }}>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {SDD_STEPS.map((s, i) => (
          <button
            key={s.phase}
            type="button"
            className={`lens-pill ${i === step ? 'active' : ''}`}
            onClick={() => setStep(i)}
          >
            {s.phase}
          </button>
        ))}
      </div>
      {current && (
        <div className="sim-panel">
          <div className="eyebrow">{locale === 'es' ? 'Flujo Spec-Driven + Harness Engineering' : 'Spec-Driven + Harness Engineering Loop'}</div>
          <div className="mono" style={{ fontSize: '0.84rem', color: 'var(--accent-emerald-ink)', marginBottom: 8 }}>
            $ {current.cmd}
          </div>
          <p style={{ margin: 0, color: 'var(--ink-secondary)' }}>{current.out}</p>
        </div>
      )}
    </div>
  );
}
