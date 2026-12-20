'use client';

import { useState } from 'react';
import { Terminal } from 'lucide-react';
import type { Locale } from '@/data/types';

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
            <pre className="code-block">{current.claudeJson}</pre>
          </div>
        </div>
      )}
    </div>
  );
}
