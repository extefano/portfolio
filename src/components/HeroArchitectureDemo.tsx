'use client';

import { useEffect, useState, type KeyboardEvent } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Bot, Cloud, Globe2 } from 'lucide-react';
import type { FocusLens, Locale } from '@/data/types';

interface HeroArchitectureDemoProps {
  locale: Locale;
  lens: FocusLens;
}

type LayerId = 'agents' | 'cloud' | 'product';

interface LayerSpec {
  id: LayerId;
  code: string;
  title: Record<Locale, string>;
  stackLine: string;
  proof: Record<Locale, string>;
  caseSlug: string;
  caseLabel: Record<Locale, string>;
  accent: string;
  accentInk: string;
  softBg: string;
}

const LAYERS: readonly [LayerSpec, LayerSpec, LayerSpec] = [
  {
    id: 'agents',
    code: 'AI / MCP',
    title: { es: 'Agentes & MCP', en: 'Agents & MCP' },
    stackLine: 'Claude Code · MCP · Docker',
    proof: {
      es: 'AnalyXer audita PRs en sandbox Docker con tope de $0.50 USD y servidores MCP operan R/InfoStat por stdio.',
      en: 'AnalyXer reviews PRs inside a Docker sandbox ($0.50 cap) and MCP servers drive R/InfoStat over stdio.',
    },
    caseSlug: 'analyxer-claude-code',
    caseLabel: { es: 'Caso AnalyXer', en: 'AnalyXer Case' },
    accent: 'var(--accent-emerald)',
    accentInk: 'var(--accent-emerald-ink)',
    softBg: 'var(--accent-emerald-soft)',
  },
  {
    id: 'cloud',
    code: 'AWS CLOUD',
    title: { es: 'AWS & Datos', en: 'AWS & Data' },
    stackLine: 'OIDC/SSM · Lambda · S3 · PG16',
    proof: {
      es: 'Pipeline Medallion (1.55M+ filas) en S3 + PostgreSQL 16 DW + Bedrock con deploy keyless sin puertos SSH.',
      en: 'Medallion pipeline (1.55M+ rows) on S3 + PostgreSQL 16 DW + Bedrock with keyless zero-SSH OIDC/SSM deploys.',
    },
    caseSlug: 'olist-aws-cloud',
    caseLabel: { es: 'Caso Olist AWS', en: 'Olist AWS Case' },
    accent: 'var(--accent-teal)',
    accentInk: 'var(--accent-teal-ink)',
    softBg: 'var(--accent-teal-soft)',
  },
  {
    id: 'product',
    code: 'PRODUCT UI',
    title: { es: 'Frontend & Fintech', en: 'Frontend & Fintech' },
    stackLine: 'Next.js 16 · Strict TS · RLS',
    proof: {
      es: 'Interfaces Next.js/React 19 con cero any, liquidación Escrow USDC, Supabase RLS y 8 quality gates en CI.',
      en: 'Zero-any Next.js/React 19 apps with USDC escrow settlement, Supabase RLS, and 8 automated CI quality gates.',
    },
    caseSlug: 'muunar-escrow',
    caseLabel: { es: 'Caso Muunar', en: 'Muunar Case' },
    accent: 'var(--accent-watermelon-vivid)',
    accentInk: 'var(--accent-watermelon-ink)',
    softBg: 'var(--accent-watermelon-soft)',
  },
];

function lensToLayer(lens: FocusLens): LayerId {
  if (lens === 'ai') return 'agents';
  if (lens === 'fintech') return 'product';
  return 'cloud';
}

export function HeroArchitectureDemo({ locale, lens }: HeroArchitectureDemoProps) {
  const [activeLayerId, setActiveLayerId] = useState<LayerId>(() => lensToLayer(lens));
  const [pulseStep, setPulseStep] = useState<number>(0);

  useEffect(() => {
    setActiveLayerId(lensToLayer(lens));
  }, [lens]);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setPulseStep((prev) => (prev + 1) % 3);
    }, 2400);
    return () => window.clearInterval(timer);
  }, []);

  const activeLayer = LAYERS.find((l) => l.id === activeLayerId) ?? LAYERS[1];

  const handleNodeKeyDown = (e: KeyboardEvent<Element>, layerId: LayerId) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setActiveLayerId(layerId);
    }
  };

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      const next = LAYERS[(index + 1) % LAYERS.length];
      if (next) setActiveLayerId(next.id);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = LAYERS[(index - 1 + LAYERS.length) % LAYERS.length];
      if (prev) setActiveLayerId(prev.id);
    }
  };

  return (
    <aside
      className="hero-arch-card interactive-surface"
      aria-label={
        locale === 'es'
          ? 'Arquitectura interactiva en producción: Agentes MCP, AWS Cloud y Producto Web'
          : 'Interactive production architecture: MCP Agents, AWS Cloud, and Web Product'
      }
    >
      <div className="hero-arch-top">
        <span className="hero-arch-badge">
          <span className="live-pulse-dot" aria-hidden="true" />
          {locale === 'es'
            ? 'Arquitectura End-to-End en Producción'
            : 'End-to-End Production Architecture'}
        </span>
        <span className="mono tabular" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
          MCP → AWS → Next.js
        </span>
      </div>

      <div className="hero-arch-stage">
        {/* Desktop SVG diagram with ytm-rs / aerimusic.app Bézier Animated Beams */}
        <svg
          className="hero-arch-svg"
          viewBox="0 0 560 162"
          width="100%"
          role="group"
          aria-label={
            locale === 'es'
              ? 'Flujo conectado entre Agentes Claude/MCP, Infraestructura AWS Cloud y aplicaciones Next.js TypeScript'
              : 'Connected flow across Claude/MCP Agents, AWS Cloud Infrastructure, and Next.js TypeScript apps'
          }
        >
          <defs>
            <linearGradient id="hero-beam-grad-1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#0f766e" />
            </linearGradient>
            <linearGradient id="hero-beam-grad-2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0f766e" />
              <stop offset="100%" stopColor="#e14968" />
            </linearGradient>
            <linearGradient id="hero-beam-return" x1="100%" y1="0%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#e14968" />
              <stop offset="50%" stopColor="#0f766e" />
              <stop offset="100%" stopColor="#10b981" />
            </linearGradient>
          </defs>

          {/* Cubic Bézier base tracks (aerimusic.app animated-beam style) */}
          <path
            d="M 148 72 C 178 72, 178 58, 208 58"
            className="arch-beam-track"
          />
          <path
            d="M 352 58 C 382 58, 382 72, 412 72"
            className="arch-beam-track"
          />
          <path
            d="M 484 118 C 484 148, 76 148, 76 118"
            className="arch-beam-track"
          />

          {/* Glowing traveling beam pulses */}
          <path
            d="M 148 72 C 178 72, 178 58, 208 58"
            pathLength="1000"
            stroke="url(#hero-beam-grad-1)"
            className="arch-beam-pulse"
            style={{ ['--beam-color' as string]: '#10b981', ['--beam-dur' as string]: '2.8s', ['--beam-delay' as string]: '0s' }}
          />
          <path
            d="M 352 58 C 382 58, 382 72, 412 72"
            pathLength="1000"
            stroke="url(#hero-beam-grad-2)"
            className="arch-beam-pulse"
            style={{ ['--beam-color' as string]: '#e14968', ['--beam-dur' as string]: '2.8s', ['--beam-delay' as string]: '0.85s' }}
          />
          <path
            d="M 484 118 C 484 148, 76 148, 76 118"
            pathLength="1000"
            stroke="url(#hero-beam-return)"
            className="arch-beam-pulse arch-beam-pulse--return"
            style={{ ['--beam-color' as string]: '#10b981', ['--beam-dur' as string]: '4.6s', ['--beam-delay' as string]: '1.4s' }}
          />

          <rect
            x="194"
            y="132"
            width="172"
            height="20"
            rx="10"
            fill="var(--bg-canvas)"
            stroke="var(--border-subtle)"
          />
          <text
            x="280"
            y="145"
            textAnchor="middle"
            fontSize="9.2"
            fontFamily="var(--font-mono)"
            fill="var(--ink-muted)"
          >
            {locale === 'es' ? 'CI/CD · 8 controles de calidad' : 'CI/CD · 8 Quality Gates'}
          </text>

          <rect
            x="151"
            y="34"
            width="54"
            height="15"
            rx="7.5"
            fill="var(--bg-surface)"
            stroke="var(--border-subtle)"
          />
          <text
            x="178"
            y="44.2"
            textAnchor="middle"
            fontSize="7.4"
            fontFamily="var(--font-mono)"
            fontWeight="600"
            fill="var(--accent-emerald-ink)"
          >
            OIDC/MCP
          </text>
          <rect
            x="355"
            y="34"
            width="54"
            height="15"
            rx="7.5"
            fill="var(--bg-surface)"
            stroke="var(--border-subtle)"
          />
          <text
            x="382"
            y="44.2"
            textAnchor="middle"
            fontSize="7.4"
            fontFamily="var(--font-mono)"
            fontWeight="600"
            fill="var(--accent-teal-ink)"
          >
            REST/RLS
          </text>

          {/* Node 1: Agents & MCP */}
          <g
            role="button"
            tabIndex={0}
            aria-label={locale === 'es' ? 'Inspeccionar capa Agentes y MCP' : 'Inspect Agents and MCP layer'}
            aria-pressed={activeLayerId === 'agents'}
            onClick={() => setActiveLayerId('agents')}
            onKeyDown={(e) => handleNodeKeyDown(e, 'agents')}
            className="hero-svg-node"
          >
            <rect
              x="4"
              y="20"
              width="144"
              height="98"
              rx="14"
              fill={activeLayerId === 'agents' ? 'var(--accent-emerald-soft)' : 'var(--diagram-node-bg)'}
              stroke={activeLayerId === 'agents' ? 'var(--accent-emerald-vivid)' : pulseStep === 0 ? 'rgba(16,185,129,0.55)' : 'var(--diagram-node-border)'}
              strokeWidth={activeLayerId === 'agents' ? '2' : '1.2'}
            />
            <circle cx="24" cy="40" r="10" fill="var(--accent-emerald-soft)" />
            <circle cx="24" cy="40" r="4" fill="var(--accent-emerald-vivid)" />
            <text x="40" y="43" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent-emerald-ink)">
              MCP &amp; CLAUDE
            </text>
            <text x="16" y="68" fontSize="11.6" fontWeight="700" fill="var(--diagram-ink)">
              {locale === 'es' ? 'Agentes & Sandbox' : 'Agents & Sandbox'}
            </text>
            <text x="16" y="86" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--ink-secondary)">
              Docker · stdio · SDD
            </text>
            <text x="16" y="103" fontSize="8.6" fill="var(--diagram-ink-muted)">
              AnalyXer · InfoStat/R
            </text>
          </g>

          {/* Node 2: AWS Cloud & Data */}
          <g
            role="button"
            tabIndex={0}
            aria-label={locale === 'es' ? 'Inspeccionar capa AWS Cloud y Datos' : 'Inspect AWS Cloud and Data layer'}
            aria-pressed={activeLayerId === 'cloud'}
            onClick={() => setActiveLayerId('cloud')}
            onKeyDown={(e) => handleNodeKeyDown(e, 'cloud')}
            className="hero-svg-node"
          >
            <rect
              x="208"
              y="14"
              width="144"
              height="104"
              rx="14"
              fill={activeLayerId === 'cloud' ? 'var(--accent-teal-soft)' : 'var(--diagram-node-bg)'}
              stroke={activeLayerId === 'cloud' ? 'var(--accent-teal)' : pulseStep === 1 ? 'rgba(15,118,110,0.55)' : 'var(--diagram-node-border)'}
              strokeWidth={activeLayerId === 'cloud' ? '2' : '1.2'}
            />
            <circle cx="228" cy="36" r="10" fill="var(--accent-teal-soft)" />
            <circle cx="228" cy="36" r="4" fill="var(--accent-teal)" />
            <text x="244" y="39" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent-teal-ink)">
              AWS CLOUD
            </text>
            <text x="220" y="64" fontSize="11.6" fontWeight="700" fill="var(--diagram-ink)">
              Lambda · S3 · DW
            </text>
            <text x="220" y="83" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--ink-secondary)">
              SSM · PG16 · Bedrock
            </text>
            <text x="220" y="102" fontSize="8.6" fill="var(--diagram-ink-muted)">
              {locale === 'es' ? '1.55M+ filas · 0 SSH' : '1.55M+ rows · 0 SSH'}
            </text>
          </g>

          {/* Node 3: Product Web & Fintech */}
          <g
            role="button"
            tabIndex={0}
            aria-label={locale === 'es' ? 'Inspeccionar capa Frontend y Fintech' : 'Inspect Frontend and Fintech layer'}
            aria-pressed={activeLayerId === 'product'}
            onClick={() => setActiveLayerId('product')}
            onKeyDown={(e) => handleNodeKeyDown(e, 'product')}
            className="hero-svg-node"
          >
            <rect
              x="412"
              y="20"
              width="144"
              height="98"
              rx="14"
              fill={activeLayerId === 'product' ? 'var(--accent-watermelon-soft)' : 'var(--diagram-node-bg)'}
              stroke={activeLayerId === 'product' ? 'var(--accent-watermelon-vivid)' : pulseStep === 2 ? 'rgba(225,73,104,0.55)' : 'var(--diagram-node-border)'}
              strokeWidth={activeLayerId === 'product' ? '2' : '1.2'}
            />
            <circle cx="432" cy="40" r="10" fill="var(--accent-watermelon-soft)" />
            <circle cx="432" cy="40" r="4" fill="var(--accent-watermelon-vivid)" />
            <text x="448" y="43" fontSize="9" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent-watermelon-ink)">
              WEB &amp; FINTECH
            </text>
            <text x="424" y="68" fontSize="11.6" fontWeight="700" fill="var(--diagram-ink)">
              Next.js · Strict TS
            </text>
            <text x="424" y="86" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--ink-secondary)">
              RLS · USDC · PWA
            </text>
            <text x="424" y="103" fontSize="8.6" fill="var(--diagram-ink-muted)">
              Muunar · Paciscore
            </text>
          </g>
        </svg>

        <div
          className="hero-arch-nodes"
          role="tablist"
          aria-label={locale === 'es' ? 'Capas de arquitectura' : 'Architecture layers'}
        >
          {LAYERS.map((layer, index) => {
            const isActive = layer.id === activeLayerId;
            const Icon = layer.id === 'agents' ? Bot : layer.id === 'cloud' ? Cloud : Globe2;
            return (
              <button
                key={layer.id}
                id={`arch-tab-${layer.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`arch-panel-${layer.id}`}
                tabIndex={isActive ? 0 : -1}
                className={`hero-arch-node-btn ${isActive ? 'is-active' : ''}`}
                style={
                  isActive
                    ? {
                        borderColor: layer.accent,
                        background: layer.softBg,
                      }
                    : undefined
                }
                onClick={() => setActiveLayerId(layer.id)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
              >
                <span
                  className="mono"
                  style={{
                    fontSize: '0.67rem',
                    fontWeight: 700,
                    color: isActive ? layer.accentInk : 'var(--ink-muted)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                  }}
                >
                  <Icon size={12} />
                  {layer.code}
                </span>
                <span style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--ink-primary)' }}>
                  {layer.title[locale]}
                </span>
                <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--ink-secondary)' }}>
                  {layer.stackLine}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        id={`arch-panel-${activeLayer.id}`}
        role="tabpanel"
        aria-labelledby={`arch-tab-${activeLayer.id}`}
        className="hero-arch-detail"
      >
        <p style={{ margin: 0, color: 'var(--ink-secondary)', flex: '1 1 240px', lineHeight: 1.48 }}>
          <strong style={{ color: 'var(--ink-primary)' }}>{activeLayer.title[locale]}: </strong>
          {activeLayer.proof[locale]}
        </p>
        <Link
          href={`/projects/${activeLayer.caseSlug}`}
          className="btn btn-secondary btn-sm"
          style={{ flexShrink: 0 }}
        >
          {activeLayer.caseLabel[locale]}
          <ArrowUpRight size={13} />
        </Link>
      </div>
    </aside>
  );
}
