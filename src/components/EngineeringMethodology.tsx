'use client';

import { useState } from 'react';
import { Check, Cpu, Layers, ShieldCheck, Terminal } from 'lucide-react';
import { QUALITY_GATES } from '@/data/profile';
import type { Locale } from '@/data/types';

interface EngineeringMethodologyProps {
  locale: Locale;
}

export function EngineeringMethodology({ locale }: EngineeringMethodologyProps) {
  const [selectedGateId, setSelectedGateId] = useState<string>(
    QUALITY_GATES[0]?.id ?? 'typecheck',
  );
  const activeIndex = Math.max(
    QUALITY_GATES.findIndex((g) => g.id === selectedGateId),
    0,
  );
  const activeGate = QUALITY_GATES[activeIndex] ?? QUALITY_GATES[0];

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
          : 'No blind vibe-coding: I steer agents using canonical CLAUDE.md, AGENTS.md, upfront specs (Spec Kit), and test harnesses, critically reviewing every generated pattern before merge.',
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
              <article key={pillar.title} className="surface-card">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 12,
                    marginBottom: 12,
                  }}
                >
                  <span
                    className="tag tag-emerald"
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 10,
                      padding: 0,
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={16} />
                  </span>
                  <h3 style={{ margin: 0, lineHeight: 1.3 }}>{pillar.title}</h3>
                </div>
                <p>{pillar.body}</p>
              </article>
            );
          })}
        </div>

        {/* Sleek Dark Charcoal Terminal Console with subtle Border Beam */}
        <div
          className="gate-terminal interactive-surface border-beam-host"
          data-cursor-theme="dark"
          role="region"
          aria-label={
            locale === 'es'
              ? 'Consola interactiva de 8 Quality Gates'
              : 'Interactive 8 Quality Gates console'
          }
        >
          <span className="border-beam" aria-hidden="true" />
          <div className="gate-terminal-chrome">
            <span
              className="mono"
              style={{
                fontSize: '0.72rem',
                color: '#a1a1aa',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <Terminal size={12} />
              {locale === 'es' ? 'pipeline-de-calidad · ci' : 'ci-quality-pipeline · zsh'}
            </span>
          </div>

          <div className="gate-terminal-body">
            <div className="gate-terminal-header">
              <div className="gate-terminal-title">
                <span className="live-pulse-dot" aria-hidden="true" />
                <span>
                  {locale === 'es'
                    ? 'Pipeline aplicado en Paciscore, Muunar y este portafolio'
                    : 'Pipeline enforced across Paciscore, Muunar & this portfolio'}
                </span>
              </div>

              <span className="mono tabular" style={{ fontSize: '0.72rem', color: '#a1a1aa' }}>
                {String(activeIndex + 1).padStart(2, '0')} / {String(QUALITY_GATES.length).padStart(2, '0')}
              </span>
            </div>

            <div className="gate-steps">
              {QUALITY_GATES.map((gate, index) => {
                const isSelected = gate.id === selectedGateId;
                const gateNumber = String(index + 1).padStart(2, '0');
                const badgeText = gate.badge ?? 'PASS';
                const isVerified = badgeText === 'VERIFIED';
                return (
                  <button
                    key={gate.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedGateId(gate.id)}
                    className={`gate-step ${isSelected ? 'is-selected' : ''}`}
                  >
                    <div>
                      <div className="gate-step-code">GATE {gateNumber}</div>
                      <div className="gate-step-name">{gate.name}</div>
                      {gate.scope && (
                        <div className="gate-step-scope">{gate.scope[locale]}</div>
                      )}
                      <div className="gate-step-status">
                        <span
                          style={{
                            width: 6,
                            height: 6,
                            borderRadius: '50%',
                            background: isVerified ? '#2dd4bf' : '#10b981',
                            display: 'inline-block',
                          }}
                          aria-hidden="true"
                        />
                        {badgeText}
                      </div>
                    </div>
                    <span className="gate-check-badge" aria-hidden="true">
                      <Check size={11} strokeWidth={3} />
                    </span>
                  </button>
                );
              })}
            </div>

            {activeGate && (
              <div className="gate-cli-drawer">
                <div style={{ color: '#e4e4e7' }}>
                  <span style={{ color: '#a1a1aa' }}>$_ </span>
                  {locale === 'es' ? 'inspeccionando' : 'inspecting'}{' '}
                  <strong style={{ color: '#ffffff' }}>
                    GATE {String(activeIndex + 1).padStart(2, '0')}: {activeGate.name}
                  </strong>{' '}
                  {activeGate.scope ? (
                    <span style={{ color: '#a1a1aa' }}>{activeGate.scope[locale]}</span>
                  ) : null}
                </div>
                <div style={{ color: '#d4d4d8' }}>
                  <span style={{ color: '#34d399' }}>$ </span>
                  {activeGate.command}
                </div>
                <div style={{ color: '#a1a1aa' }}>
                  <span style={{ color: activeGate.badge === 'VERIFIED' ? '#5eead4' : '#34d399', fontWeight: 700 }}>
                    {activeGate.badge ?? 'PASS'} ·{' '}
                    {locale === 'es' ? 'REQUERIDO ANTES DE MERGE' : 'REQUIRED BEFORE MERGE'}
                  </span>{' '}
                  · {activeGate.purpose[locale]}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
