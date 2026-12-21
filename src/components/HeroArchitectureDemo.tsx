'use client';

import { useEffect, useState } from 'react';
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
  softBg: string;
}

const LAYERS: readonly [LayerSpec, LayerSpec, LayerSpec] = [
  {
    id: 'agents',
    code: '01 · AI / MCP',
    title: { es: 'Agentes & MCP', en: 'Agents & MCP' },
    stackLine: 'Claude Code · MCP · Docker',
    proof: {
      es: 'AnalyXer audita PRs en sandbox Docker con tope de $0.50 USD y servidores MCP operan R/InfoStat por stdio.',
      en: 'AnalyXer reviews PRs inside a Docker sandbox ($0.50 cap) and MCP servers drive R/InfoStat over stdio.',
    },
    caseSlug: 'analyxer-claude-code',
    caseLabel: { es: 'Caso AnalyXer', en: 'AnalyXer Case' },
    accent: '#10b981',
    softBg: 'rgba(16, 185, 129, 0.13)',
  },
  {
    id: 'cloud',
    code: '02 · AWS CLOUD',
    title: { es: 'AWS & Datos', en: 'AWS & Data' },
    stackLine: 'OIDC/SSM · Lambda · S3 · PG16',
    proof: {
      es: 'Pipeline Medallion (1.55M+ filas) en S3 + PostgreSQL 16 DW + Bedrock con deploy keyless sin puertos SSH.',
      en: 'Medallion pipeline (1.55M+ rows) on S3 + PostgreSQL 16 DW + Bedrock with keyless zero-SSH OIDC/SSM deploys.',
    },
    caseSlug: 'olist-aws-cloud',
    caseLabel: { es: 'Caso Olist AWS', en: 'Olist AWS Case' },
    accent: '#0f766e',
    softBg: 'rgba(15, 118, 110, 0.13)',
  },
  {
    id: 'product',
    code: '03 · PRODUCT UI',
    title: { es: 'Frontend & Fintech', en: 'Frontend & Fintech' },
    stackLine: 'Next.js 16 · Strict TS · RLS',
    proof: {
      es: 'Interfaces Next.js/React 19 con cero any, liquidación Escrow USDC, Supabase RLS y 8 quality gates en CI.',
      en: 'Zero-any Next.js/React 19 apps with USDC escrow settlement, Supabase RLS, and 8 automated CI quality gates.',
    },
    caseSlug: 'muunar-escrow',
    caseLabel: { es: 'Caso Muunar', en: 'Muunar Case' },
    accent: '#e14968',
    softBg: 'rgba(225, 73, 104, 0.12)',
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

  return (
    <aside
      className="hero-arch-card"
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
        <svg
          viewBox="0 0 540 156"
          width="100%"
          role="img"
          aria-label={
            locale === 'es'
              ? 'Flujo conectado entre Agentes Claude/MCP, Infraestructura AWS Cloud y aplicaciones Next.js TypeScript'
              : 'Connected flow across Claude/MCP Agents, AWS Cloud Infrastructure, and Next.js TypeScript apps'
          }
          style={{ display: 'block', overflow: 'visible' }}
        >
          <defs>
            <linearGradient id="hero-flow-grad-1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#0f766e" />
            </linearGradient>
            <linearGradient id="hero-flow-grad-2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0f766e" />
              <stop offset="100%" stopColor="#e14968" />
            </linearGradient>
          </defs>

          {/* Base connection rails */}
          <line
            x1="154"
            y1="68"
            x2="196"
            y2="68"
            stroke="var(--border-strong)"
            strokeWidth="2"
          />
          <line
            x1="344"
            y1="68"
            x2="386"
            y2="68"
            stroke="var(--border-strong)"
            strokeWidth="2"
          />

          {/* Animated packet streams */}
          <line
            x1="154"
            y1="68"
            x2="196"
            y2="68"
            stroke="url(#hero-flow-grad-1)"
            strokeWidth="2.5"
            className="arch-flow-animated"
          />
          <line
            x1="344"
            y1="68"
            x2="386"
            y2="68"
            stroke="url(#hero-flow-grad-2)"
            strokeWidth="2.5"
            className="arch-flow-animated"
          />

          {/* Return verification telemetry arc */}
          <path
            d="M 462 118 C 462 144, 78 144, 78 118"
            fill="none"
            stroke="var(--border-strong)"
            strokeWidth="1.4"
            strokeDasharray="4 4"
          />
          <rect
            x="194"
            y="129"
            width="152"
            height="18"
            rx="9"
            fill="var(--bg-canvas)"
            stroke="var(--border-subtle)"
          />
          <text
            x="270"
            y="141"
            textAnchor="middle"
            fontSize="9.2"
            fontFamily="var(--font-mono)"
            fill="var(--ink-muted)"
          >
            CI/CD · 8 Quality Gates
          </text>

          {/* Protocol pills above connectors */}
          <text
            x="175"
            y="55"
            textAnchor="middle"
            fontSize="8.5"
            fontFamily="var(--font-mono)"
            fontWeight="600"
            fill="var(--accent-emerald-ink)"
          >
            OIDC / MCP
          </text>
          <text
            x="365"
            y="55"
            textAnchor="middle"
            fontSize="8.5"
            fontFamily="var(--font-mono)"
            fontWeight="600"
            fill="var(--accent-teal-ink)"
          >
            REST / RLS
          </text>

          {/* Node 1: Agents & MCP */}
          <g
            onClick={() => setActiveLayerId('agents')}
            style={{ cursor: 'pointer' }}
          >
            <rect
              x="6"
              y="20"
              width="148"
              height="96"
              rx="14"
              fill={activeLayerId === 'agents' ? 'var(--accent-emerald-soft)' : 'var(--bg-canvas)'}
              stroke={activeLayerId === 'agents' ? '#10b981' : pulseStep === 0 ? 'rgba(16,185,129,0.55)' : 'var(--border-strong)'}
              strokeWidth={activeLayerId === 'agents' ? '2' : '1.2'}
            />
            <circle cx="26" cy="40" r="10" fill="rgba(16, 185, 129, 0.16)" />
            <circle cx="26" cy="40" r="4" fill="#10b981" />
            <text x="42" y="43" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent-emerald-ink)">
              MCP &amp; CLAUDE
            </text>
            <text x="18" y="67" fontSize="12" fontWeight="700" fill="var(--ink-primary)">
              {locale === 'es' ? 'Agentes & Sandbox' : 'Agents & Sandbox'}
            </text>
            <text x="18" y="85" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--ink-secondary)">
              Docker · stdio · SDD
            </text>
            <text x="18" y="102" fontSize="8.8" fill="var(--ink-muted)">
              AnalyXer · InfoStat/R
            </text>
          </g>

          {/* Node 2: AWS Cloud & Data */}
          <g
            onClick={() => setActiveLayerId('cloud')}
            style={{ cursor: 'pointer' }}
          >
            <rect
              x="196"
              y="16"
              width="148"
              height="104"
              rx="14"
              fill={activeLayerId === 'cloud' ? 'var(--accent-teal-soft)' : 'var(--bg-canvas)'}
              stroke={activeLayerId === 'cloud' ? '#0f766e' : pulseStep === 1 ? 'rgba(15,118,110,0.55)' : 'var(--border-strong)'}
              strokeWidth={activeLayerId === 'cloud' ? '2' : '1.2'}
            />
            <circle cx="216" cy="37" r="10" fill="rgba(15, 118, 110, 0.16)" />
            <circle cx="216" cy="37" r="4" fill="#0f766e" />
            <text x="232" y="40" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent-teal-ink)">
              AWS CLOUD
            </text>
            <text x="208" y="65" fontSize="12" fontWeight="700" fill="var(--ink-primary)">
              Lambda · S3 · DW
            </text>
            <text x="208" y="83" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--ink-secondary)">
              SSM · PG16 · Bedrock
            </text>
            <text x="208" y="102" fontSize="8.8" fill="var(--ink-muted)">
              1.55M+ rows · 0 SSH
            </text>
          </g>

          {/* Node 3: Product Web & Fintech */}
          <g
            onClick={() => setActiveLayerId('product')}
            style={{ cursor: 'pointer' }}
          >
            <rect
              x="386"
              y="20"
              width="148"
              height="96"
              rx="14"
              fill={activeLayerId === 'product' ? 'var(--accent-watermelon-soft)' : 'var(--bg-canvas)'}
              stroke={activeLayerId === 'product' ? '#e14968' : pulseStep === 2 ? 'rgba(225,73,104,0.55)' : 'var(--border-strong)'}
              strokeWidth={activeLayerId === 'product' ? '2' : '1.2'}
            />
            <circle cx="406" cy="40" r="10" fill="rgba(225, 73, 104, 0.14)" />
            <circle cx="406" cy="40" r="4" fill="#e14968" />
            <text x="422" y="43" fontSize="9.2" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent-watermelon-ink)">
              WEB &amp; FINTECH
            </text>
            <text x="398" y="67" fontSize="12" fontWeight="700" fill="var(--ink-primary)">
              Next.js · Strict TS
            </text>
            <text x="398" y="85" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--ink-secondary)">
              RLS · USDC · PWA
            </text>
            <text x="398" y="102" fontSize="8.8" fill="var(--ink-muted)">
              Muunar · Paciscore
            </text>
          </g>
        </svg>

        <div className="hero-arch-nodes" role="tablist" aria-label={locale === 'es' ? 'Capas de arquitectura' : 'Architecture layers'}>
          {LAYERS.map((layer) => {
            const isActive = layer.id === activeLayerId;
            const Icon = layer.id === 'agents' ? Bot : layer.id === 'cloud' ? Cloud : Globe2;
            return (
              <button
                key={layer.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`hero-arch-node-btn ${isActive ? 'is-active' : ''}`}
                onClick={() => setActiveLayerId(layer.id)}
              >
                <span
                  className="mono"
                  style={{
                    fontSize: '0.67rem',
                    fontWeight: 700,
                    color: isActive ? 'var(--accent-emerald-ink)' : 'var(--ink-muted)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                  }}
                >
                  <Icon size={12} />
                  {layer.code}
                </span>
                <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--ink-primary)' }}>
                  {layer.title[locale]}
                </span>
                <span className="mono" style={{ fontSize: '0.69rem', color: 'var(--ink-secondary)' }}>
                  {layer.stackLine}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="hero-arch-detail">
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
