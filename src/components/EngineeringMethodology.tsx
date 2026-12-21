'use client';

import { useState } from 'react';
import { CheckCircle2, Cpu, Layers, ShieldCheck } from 'lucide-react';
import { QUALITY_GATES } from '@/data/profile';
import type { Locale } from '@/data/types';

interface EngineeringMethodologyProps {
  locale: Locale;
}

export function EngineeringMethodology({ locale }: EngineeringMethodologyProps) {
  const [selectedGateId, setSelectedGateId] = useState<string>(QUALITY_GATES[0]?.id ?? 'typecheck');
  const activeGate = QUALITY_GATES.find((g) => g.id === selectedGateId) ?? QUALITY_GATES[0];

  const pillars = [
    {
      icon: Cpu,
      title:
        locale === 'es'
          ? 'Orquestación real con Claude Code & SDD'
          : 'Real Claude Code & SDD Orchestration',
      body:
        locale === 'es'
          ? 'No "vibe-coding" a ciegas: trabajo con CLAUDE.md, AGENTS.md, especificaciones previas (Spec Kit) y arneses de prueba. Leo, cuestiono y valido cada patrón que genera el agente antes de mergear.'
          : 'No blind vibe-coding: I steer agents using canonical CLAUDE.md, AGENTS.md, upfront specs (Spec Kit), and test harnesses—critically reviewing every generated pattern before merge.',
    },
    {
      icon: Layers,
      title:
        locale === 'es'
          ? 'Patrones Frontend de Precisión para Fintech'
          : 'Precision Frontend Patterns for Fintech',
      body:
        locale === 'es'
          ? 'En una fintech un estado ambiguo o un componente mal tipado rompe producción. Uso TypeScript estricto (cero any), separación Server/Client en Next.js App Router, validación Zod y números tabulares deterministas.'
          : 'In fintech, ambiguous state or weak typing breaks production. I enforce strict zero-any TypeScript, clean Next.js App Router boundaries, Zod validation, and tabular deterministic numbers.',
    },
    {
      icon: ShieldCheck,
      title:
        locale === 'es'
          ? 'Mentalidad Producción: Cloud, CI/CD & Seguridad'
          : 'Production Mindset: Cloud, CI/CD & Security',
      body:
        locale === 'es'
          ? 'Mi base en Infraestructura (Ecom Chaco) y AWS (Bootcamp Olist) se refleja en cada repo: cero secretos en cliente, RLS en Supabase, despliegue sin SSH vía OIDC/SSM y entornos QA aislados.'
          : 'My Infrastructure (Ecom Chaco) and AWS (Olist Bootcamp) background shows in every repo: zero client-side secrets, Supabase RLS, keyless OIDC/SSM deploys, and isolated QA environments.',
    },
  ];

  return (
    <section id="methodology" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="eyebrow">
              {locale === 'es' ? 'Cómo trabajo en equipo' : 'How I Engineer Software'}
            </p>
            <h2 className="section-title">
              {locale === 'es'
                ? 'Claude Code + Lectura Crítica + 8 Quality Gates'
                : 'Claude Code + Critical Code Review + 8 Quality Gates'}
            </h2>
            <p className="section-subtitle">
              {locale === 'es'
                ? 'Este mismo portafolio incluye CLAUDE.md, tipado estricto sin any, tests deterministas y componentes custom auditables.'
                : 'This portfolio itself ships with CLAUDE.md, strict zero-any TypeScript, deterministic unit tests, and auditable custom components.'}
            </p>
          </div>
        </div>

        <div className="method-grid">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <article key={pillar.title} className="surface-card" data-cursor="spotlight">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                  <span className="tag tag-emerald" style={{ padding: '6px' }}>
                    <Icon size={16} />
                  </span>
                  <h3 style={{ margin: 0 }}>{pillar.title}</h3>
                </div>
                <p>{pillar.body}</p>
              </article>
            );
          })}
        </div>

        <div className="gate-pipeline" data-cursor="spotlight">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <div>
              <span className="eyebrow" style={{ marginBottom: 2 }}>
                {locale === 'es' ? 'Pipeline aplicado en Paciscore, Muunar y este portafolio' : 'Pipeline enforced across Paciscore, Muunar & this portfolio'}
              </span>
              <div style={{ fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>
                {locale === 'es'
                  ? 'Hacé clic en cualquier gate para inspeccionar el comando y criterio de aprobación:'
                  : 'Click any gate to inspect its verification command and pass criteria:'}
              </div>
            </div>
            {activeGate && (
              <span className="tag tag-emerald mono">
                $ {activeGate.command}
              </span>
            )}
          </div>

          <div className="gate-steps">
            {QUALITY_GATES.map((gate, index) => {
              const isSelected = gate.id === selectedGateId;
              return (
                <button
                  key={gate.id}
                  type="button"
                  onClick={() => setSelectedGateId(gate.id)}
                  className="gate-step"
                  style={{
                    textAlign: 'left',
                    borderColor: isSelected ? 'var(--accent-emerald)' : undefined,
                    background: isSelected ? 'var(--accent-emerald-soft)' : undefined,
                  }}
                >
                  <div>
                    <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--ink-muted)' }}>
                      GATE 0{index + 1}
                    </div>
                    <div style={{ fontWeight: 600, color: 'var(--ink-primary)' }}>{gate.name}</div>
                  </div>
                  <CheckCircle2
                    size={16}
                    style={{ color: isSelected ? 'var(--accent-emerald-ink)' : 'var(--ink-muted)', flexShrink: 0 }}
                  />
                </button>
              );
            })}
          </div>

          {activeGate && (
            <div
              style={{
                marginTop: 14,
                padding: '12px 14px',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-code)',
                border: '1px solid var(--border-subtle)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 10,
                fontSize: '0.85rem',
              }}
            >
              <span style={{ color: 'var(--ink-primary)' }}>
                <strong>{activeGate.name}:</strong> {activeGate.purpose[locale]}
              </span>
              <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--accent-emerald-ink)' }}>
                PASS · REQUIRED BEFORE MERGE
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
