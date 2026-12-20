'use client';

import { useState } from 'react';
import type { Locale } from '@/data/types';
import { BackendFlowDiagram } from './BackendFlowDiagram';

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
      <BackendFlowDiagram
        locale={locale}
        titleEs="Flujo MCP · Puente IA ↔ Motores Estadísticos (InfoStat / Jamovi)"
        titleEn="MCP Flow · AI Agent ↔ Statistical Engines (InfoStat / Jamovi)"
        subtitleEs="Permite que Claude ejecute análisis científicos reales con validación de rutas y resultados estructurados."
        subtitleEn="Enables Claude to run real statistical analyses with sandboxed paths and typed JSON responses."
        normalLabelEs="Consulta ANOVA OK"
        normalLabelEn="ANOVA Query OK"
        failureLabelEs="Path Traversal / Error"
        failureLabelEn="Path Guard / Error"
        returnLabelNormalEs="← JSON-RPC Result: f_value=14.82, p=0.0003 (tipado)"
        returnLabelNormalEn="← JSON-RPC Result: f_value=14.82, p=0.0003 (typed)"
        returnLabelFailureEs="← JSON-RPC Error -32602: Ruta fuera de sandbox bloqueada"
        returnLabelFailureEn="← JSON-RPC Error -32602: Out-of-sandbox path blocked"
        nodes={[
          {
            id: 'mcp-client',
            badge: 'AGENT',
            label: 'Claude / IDE',
            sublabel: 'MCP Host Client',
            roleEs: 'Traduce una pregunta científica en lenguaje natural a una llamada de herramienta MCP.',
            roleEn: 'Translates natural-language research prompts into structured MCP tool calls.',
            protocol: 'JSON-RPC 2.0',
            normalPayload: 'tools/call -> {"name":"results_get_last","arguments":{"analysis":"anova_dca"}}',
            failurePayload: 'tools/call -> {"name":"data_load","arguments":{"path":"../../etc/passwd"}}',
          },
          {
            id: 'mcp-server',
            badge: 'SERVER',
            label: 'MCP Server',
            sublabel: 'Python / stdio',
            roleEs: 'Valida esquemas, restringe acceso al directorio sandbox y orquesta la ejecución.',
            roleEn: 'Validates schemas, enforces directory sandboxing, and orchestrates execution.',
            protocol: 'stdio · Schema Guard',
            normalPayload: 'validate_schema(OK) · resolve_sandbox_path("ensayo_rendimiento.csv") -> SAFE',
            failurePayload: 'SECURITY_BLOCK: Path escapes WORKSPACE_ROOT -> abort before spawning engine',
          },
          {
            id: 'mcp-engine',
            badge: 'ENGINE',
            label: 'InfoStat / R 4.4',
            sublabel: 'Docker Runtime',
            roleEs: 'Ejecuta ANOVA, Shapiro-Wilk o descriptivos de Jamovi sin intervención manual.',
            roleEn: 'Executes ANOVA, Shapiro-Wilk, or Jamovi descriptives headlessly.',
            protocol: 'Docker + R / IPC',
            normalPayload: 'jmv::anova(data, dep="rendimiento_kg", factors="tratamiento") -> converged',
            failurePayload: 'SKIPPED (Engine protected — never invoked on invalid/unsafe request)',
          },
          {
            id: 'mcp-parser',
            badge: 'OUTPUT',
            label: 'Parser Tipado',
            sublabel: 'Structured JSON',
            roleEs: 'Convierte tablas estadísticas crudas en JSON limpio listo para razonamiento IA.',
            roleEn: 'Transforms raw statistical output into clean JSON ready for AI reasoning.',
            protocol: 'Typed Contract',
            normalPayload: '{"ok":true,"f_value":14.82,"p_value":0.0003,"significant":true}',
            failurePayload: '{"ok":false,"code":-32602,"error":"Invalid sandbox path"}',
          },
        ]}
        edges={[
          { normalLabel: 'tools/call', failureLabel: 'bad_path' },
          { normalLabel: 'exec_job', failureLabel: 'blocked' },
          { normalLabel: 'raw_stats', failureLabel: 'err_code' },
        ]}
      />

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
      <BackendFlowDiagram
        locale={locale}
        titleEs="Flujo Infraestructura · Descubrimiento de Red y Auditoría Firmware"
        titleEn="Infra Flow · Network Discovery & Firmware Audit"
        subtitleEs="Escanea subredes en paralelo, identifica fabricantes y cruza versiones contra el repositorio local de firmware."
        subtitleEn="Scans subnets in parallel, fingerprints vendors, and cross-checks versions against the local firmware catalog."
        normalLabelEs="Subred Completa (4 hosts)"
        normalLabelEn="Full Subnet (4 hosts)"
        failureLabelEs="Firmware Pendiente (2 CVE)"
        failureLabelEn="Outdated Firmware (2)"
        returnLabelNormalEs="← Inventario CSV/JSON actualizado · 4 activos clasificados"
        returnLabelNormalEn="← CSV/JSON Inventory updated · 4 assets classified"
        returnLabelFailureEs="← Alerta de Auditoría: 2 equipos con firmware desactualizado"
        returnLabelFailureEn="← Audit Alert: 2 devices flagged for firmware update"
        controlledScenario={onlyOutdated ? 'failure' : 'normal'}
        onScenarioChange={(next) => setOnlyOutdated(next === 'failure')}
        nodes={[
          {
            id: 'net-cli',
            badge: 'CLI',
            label: 'Net-Scanner.ps1',
            sublabel: 'PowerShell Jobs',
            roleEs: 'Lanza barrido paralelo ICMP/ARP sobre la subred objetivo sin saturar el enlace.',
            roleEn: 'Launches parallel ICMP/ARP sweep across the target subnet safely.',
            protocol: 'PowerShell 7',
            normalPayload: '.\\Net-Scanner.ps1 -Subnet 10.20.0.0/24 -AuditFirmware',
            failurePayload: '.\\Net-Scanner.ps1 -Subnet 10.20.0.0/24 -OnlyOutdated -FailOnCVE',
          },
          {
            id: 'net-probe',
            badge: 'PROBE',
            label: 'Fingerprint',
            sublabel: 'MAC OUI + SNMP',
            roleEs: 'Detecta fabricante (Fortinet, MikroTik, Hikvision, Dahua) y lee versión activa.',
            roleEn: 'Fingerprints vendor (Fortinet, MikroTik, Hikvision, Dahua) and active firmware.',
            protocol: 'ARP / SNMP / HTTP',
            normalPayload: '4 active hosts discovered · 4/4 vendor + firmware headers resolved',
            failurePayload: 'CAM-PERIM-04 (Hikvision v5.5.82) · NVR-BLDG-01 (Dahua v4.002.0)',
          },
          {
            id: 'net-repo',
            badge: 'MATCH',
            label: 'Firmware Repo',
            sublabel: 'Baseline Catalog',
            roleEs: 'Compara cada equipo contra la matriz aprobada de versiones seguras.',
            roleEn: 'Compares each host against the approved baseline firmware catalog.',
            protocol: 'Local Manifest',
            normalPayload: 'EDGE-FW-01 v7.4.5 == baseline · CORE-SW-02 v7.15.3 == baseline',
            failurePayload: 'DIFF: v5.5.82 < v5.7.15 (UPDATE_AVAILABLE) · v4.002.0 < v4.003.1',
          },
          {
            id: 'net-out',
            badge: 'REPORT',
            label: 'Inventario + Alert',
            sublabel: 'CSV / Audit Diff',
            roleEs: 'Exporta tabla auditable y marca exactamente qué equipos requieren ventana de parcheo.',
            roleEn: 'Exports auditable inventory and flags exact devices needing maintenance.',
            protocol: 'CSV / JSON',
            normalPayload: 'Exported inventory_2026.csv (4 hosts, 0 critical drift)',
            failurePayload: 'Flagged 2 hosts for patching: CAM-PERIM-04, NVR-BLDG-01',
          },
        ]}
        edges={[
          { normalLabel: 'ICMP/ARP', failureLabel: 'audit_scan' },
          { normalLabel: 'hosts[]', failureLabel: 'drift[]' },
          { normalLabel: 'report', failureLabel: 'flag_2' },
        ]}
      />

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
      <BackendFlowDiagram
        locale={locale}
        titleEs="Flujo Agentic · Spec-Driven Development & Harness Engineering"
        titleEn="Agentic Flow · Spec-Driven Development & Harness Engineering"
        subtitleEs="Cómo controlo a Claude Code con especificaciones previas, tests deterministas y ahorro de tokens (RTK)."
        subtitleEn="How I steer Claude Code with upfront specs, deterministic tests, and RTK token compression."
        normalLabelEs="Iteración Verde (8 Gates)"
        normalLabelEn="Green Run (8 Gates)"
        failureLabelEs="Test Rojo → Auto-Fix Loop"
        failureLabelEn="Red Test → Auto-Fix Loop"
        returnLabelNormalEs="← Quality Gates 8/8 PASS · PR lista para revisión humana"
        returnLabelNormalEn="← Quality Gates 8/8 PASS · PR ready for human review"
        returnLabelFailureEs="← Test fallido resumido por RTK (-68% tokens) → Re-intento automático"
        returnLabelFailureEn="← Failed test compressed by RTK (-68% tokens) → Auto-retry loop"
        nodes={[
          {
            id: 'sdd-spec',
            badge: '1. SPEC',
            label: 'Spec Markdown',
            sublabel: 'Contrato previo',
            roleEs: 'Documenta reglas de negocio y casos borde antes de generar una sola línea de código.',
            roleEn: 'Documents business rules and edge cases before generating a single line of code.',
            protocol: 'specs/*.md',
            normalPayload: 'AC-01: Empate en puntos se resuelve por diferencia de gol + fair-play',
            failurePayload: 'AC-01 violation detected: tie-breaker ignored head-to-head rule',
          },
          {
            id: 'sdd-tdd',
            badge: '2. TDD',
            label: 'Tests Contrato',
            sublabel: 'Vitest + Playwright',
            roleEs: 'Convierte cada criterio de aceptación en una prueba ejecutable que valida al agente.',
            roleEn: 'Turns each acceptance criterion into an executable check that constrains the agent.',
            protocol: 'TDD Red → Green',
            normalPayload: 'vitest run: 24/24 passed · playwright e2e: 6/6 passed',
            failurePayload: 'FAIL tests/standings.test.ts: expected Team A (#1), received Team B',
          },
          {
            id: 'sdd-rtk',
            badge: '3. RTK',
            label: 'Claude + RTK',
            sublabel: '-68% tokens',
            roleEs: 'Filtra ruido de logs de build/test para que Claude itere rápido y preciso.',
            roleEn: 'Compresses repetitive build/test logs so Claude iterates fast with low token cost.',
            protocol: 'Claude Code CLI',
            normalPayload: 'rtk test -> compact summary (420 tokens vs 1,350 raw) · 0 retries needed',
            failurePayload: 'rtk diff -> sends only failing assertion + stack line -> patch applied',
          },
          {
            id: 'sdd-gate',
            badge: '4. GATE',
            label: 'Quality Gates',
            sublabel: 'TS + Lint + Build',
            roleEs: 'Verifica tipos estrictos, lint, cobertura y build antes de entregar el cambio.',
            roleEn: 'Verifies strict types, linting, coverage, and build before shipping.',
            protocol: 'CI Verification',
            normalPayload: 'tsc --noEmit (OK) · eslint (OK) · next build (OK) -> READY',
            failurePayload: 'Gate blocked until test turns GREEN -> loops back to Claude + RTK',
          },
        ]}
        edges={[
          { normalLabel: 'criteria', failureLabel: 'criteria' },
          { normalLabel: 'test_spec', failureLabel: 'fail_log' },
          { normalLabel: 'patch_ok', failureLabel: 'recheck' },
        ]}
      />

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
