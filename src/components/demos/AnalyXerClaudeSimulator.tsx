'use client';

import { useState } from 'react';
import { Terminal } from 'lucide-react';
import type { Locale } from '@/data/types';
import { BackendFlowDiagram } from './BackendFlowDiagram';

const PR_CASES = [
  {
    id: 'fintech-float',
    title: 'PR #42 · Fintech Checkout (Next.js/TS)',
    diff: `+ export function splitFee(amount: any, feePct: number) {
+   const fee = amount * (feePct / 100);
+   return { fee, net: amount - fee };
+ }`,
    linter: 'ESLint: @typescript-eslint/no-explicit-any (line 1) · Vitest: edge case 0.1 + 0.2 precision drift',
    claudeJson: `{
  "agent": "claude-code-headless",
  "budget_used_usd": 0.04,
  "comments": [
    {
      "file": "src/lib/billing.ts",
      "line": 2,
      "severity": "HIGH",
      "category": "Fintech Precision & Strict Typing",
      "body": "Evitar 'any' y aritmética IEEE-754 directa en montos monetarios. Operar en centavos enteros (amountCents: number) con Math.round() y validación Zod."
    }
  ]
}`,
  },
  {
    id: 'rls-leak',
    title: 'PR #58 · Supabase Client Exposure',
    diff: `+ const supabase = createClient(
+   process.env.NEXT_PUBLIC_SUPABASE_URL!,
+   process.env.NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY!
+ );`,
    linter: 'Gitleaks / Policy Gate: CRITICAL — service_role referenced with NEXT_PUBLIC_ prefix',
    claudeJson: `{
  "agent": "claude-code-headless",
  "budget_used_usd": 0.03,
  "comments": [
    {
      "file": "src/lib/supabase.ts",
      "line": 3,
      "severity": "CRITICAL",
      "category": "OWASP A01 Broken Access Control",
      "body": "Jamás exponer service_role en el bundle cliente (NEXT_PUBLIC_). Usar anon key con RLS habilitado en cliente y reservar service_role exclusivamente para Server Actions / Route Handlers."
    }
  ]
}`,
  },
];

export function AnalyXerClaudeSimulator({ locale }: { locale: Locale }) {
  const [caseIdx, setCaseIdx] = useState(0);
  const current = PR_CASES[caseIdx] ?? PR_CASES[0];

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <BackendFlowDiagram
        locale={locale}
        titleEs="Flujo Backend · Code Review Headless con Claude Code"
        titleEn="Backend Flow · Headless Code Review with Claude Code"
        subtitleEs="Hacé clic en cada nodo para inspeccionar el contrato técnico o alterná entre PR limpio y bloqueo crítico."
        subtitleEn="Click any node to inspect its technical contract or toggle between clean PR and critical block."
        normalLabelEs="PR Válida (Approve)"
        normalLabelEn="Clean PR (Approve)"
        failureLabelEs="Falla OWASP / Tipos (Block)"
        failureLabelEn="OWASP / Type Issue (Block)"
        returnLabelNormalEs="← GitHub Status Check: PASS · Listo para Merge"
        returnLabelNormalEn="← GitHub Status Check: PASS · Ready to Merge"
        returnLabelFailureEs="← Request Changes: Comentario inline + Merge bloqueado"
        returnLabelFailureEn="← Request Changes: Inline comment + Merge blocked"
        nodes={[
          {
            id: 'pr-trigger',
            badge: 'STEP 01',
            label: 'GitHub PR Event',
            sublabel: 'pull_request.sync',
            roleEs: 'Extrae el diff exacto y archivos tocados en el Pull Request.',
            roleEn: 'Extracts the exact diff and modified files from the Pull Request.',
            protocol: 'GitHub Actions',
            normalPayload: 'git diff origin/main...HEAD > pr_diff.patch (4 files, +68 -12)',
            failurePayload: 'git diff origin/main...HEAD > pr_diff.patch (NEXT_PUBLIC_SERVICE_ROLE detected)',
          },
          {
            id: 'docker-lint',
            badge: 'STEP 02',
            label: 'Docker Sandbox',
            sublabel: 'ESLint + Gitleaks',
            roleEs: 'Corre linters deterministas y escaneo de secretos en contenedor aislado.',
            roleEn: 'Runs deterministic linters and secret scanning inside an isolated container.',
            protocol: 'Docker CLI',
            normalPayload: 'eslint: 0 errors · tsc --noEmit: OK · gitleaks: 0 secrets found',
            failurePayload: 'Gitleaks CRITICAL: service_role key exposed in client bundle (src/lib/supabase.ts:3)',
          },
          {
            id: 'claude-cli',
            badge: 'STEP 03',
            label: 'Claude Headless',
            sublabel: 'claude -p --json',
            roleEs: 'Audita arquitectura, precisión fintech y seguridad con tope de costo.',
            roleEn: 'Audits architecture, fintech precision, and security with strict budget cap.',
            protocol: 'JSON Schema · $0.50 cap',
            normalPayload: '{"decision":"APPROVE","budget_used_usd":0.02,"comments":[]}',
            failurePayload: '{"decision":"REQUEST_CHANGES","severity":"CRITICAL","category":"OWASP A01"}',
          },
          {
            id: 'gh-review',
            badge: 'STEP 04',
            label: 'GitHub Review API',
            sublabel: 'POST /reviews',
            roleEs: 'Publica comentarios inline exactos por línea y actualiza el Quality Gate.',
            roleEn: 'Posts line-accurate inline review comments and updates the Quality Gate.',
            protocol: 'REST API v3',
            normalPayload: 'HTTP 200 OK · Check Run: AnalyXer Gate = SUCCESS',
            failurePayload: 'HTTP 200 OK · Check Run: AnalyXer Gate = FAILURE (Merge Blocked)',
          },
        ]}
        edges={[
          { normalLabel: 'pr_diff.patch', failureLabel: 'pr_diff.patch' },
          { normalLabel: 'lint_ok.json', failureLabel: 'alert_context' },
          { normalLabel: 'review.json', failureLabel: 'block.json' },
        ]}
      />

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {PR_CASES.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            className={`lens-pill ${idx === caseIdx ? 'active' : ''}`}
            onClick={() => setCaseIdx(idx)}
          >
            {item.title}
          </button>
        ))}
      </div>

      {current && (
        <div className="sim-grid">
          <div className="sim-panel" style={{ display: 'grid', gap: 12 }}>
            <div className="eyebrow" style={{ marginBottom: 0 }}>
              <Terminal size={13} style={{ display: 'inline', marginRight: 6 }} />
              {locale === 'es' ? '1. PR Diff + Linters Deterministas (Docker Sandbox)' : '1. PR Diff + Deterministic Linters (Docker Sandbox)'}
            </div>
            <pre className="code-block">{current.diff}</pre>
            <div
              style={{
                padding: '10px 12px',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--accent-amber-soft)',
                color: 'var(--accent-amber-ink)',
                fontSize: '0.8rem',
                fontFamily: 'var(--font-mono)',
              }}
            >
              {current.linter}
            </div>
            <pre className="code-block" style={{ fontSize: '0.74rem', color: 'var(--ink-secondary)' }}>
              {`docker exec -i ai-reviewer claude -p "Audita pr_diff.patch (OWASP, tipos, lógica)" \\\n  --output-format json --max-turns 5 --max-budget-usd 0.50`}
            </pre>
          </div>

          <div className="sim-panel">
            <div className="eyebrow" style={{ marginBottom: 10 }}>
              {locale === 'es' ? '2. Salida JSON Estructurada → GitHub REST API' : '2. Structured JSON Output → GitHub REST API'}
            </div>
            <pre className="code-block" style={{ whiteSpace: 'pre-wrap' }}>{current.claudeJson}</pre>
          </div>
        </div>
      )}
    </div>
  );
}
