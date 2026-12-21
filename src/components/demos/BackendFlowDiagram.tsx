'use client';

import { useEffect, useState } from 'react';
import { AlertTriangle, CheckCircle2, Pause, Play, Sparkles } from 'lucide-react';
import type { Locale } from '@/data/types';

export interface FlowNodeSpec {
  id: string;
  label: string;
  sublabel: string;
  badge: string;
  roleEs: string;
  roleEn: string;
  protocol: string;
  normalPayload: string;
  failurePayload: string;
}

export interface FlowEdgeSpec {
  normalLabel: string;
  failureLabel: string;
}

export interface BackendFlowDiagramProps {
  locale: Locale;
  titleEs: string;
  titleEn: string;
  subtitleEs: string;
  subtitleEn: string;
  normalLabelEs: string;
  normalLabelEn: string;
  failureLabelEs: string;
  failureLabelEn: string;
  returnLabelNormalEs: string;
  returnLabelNormalEn: string;
  returnLabelFailureEs: string;
  returnLabelFailureEn: string;
  nodes: [FlowNodeSpec, FlowNodeSpec, FlowNodeSpec, FlowNodeSpec];
  edges: [FlowEdgeSpec, FlowEdgeSpec, FlowEdgeSpec];
  /** Optional controlled mode for syncing with parent simulator state */
  controlledScenario?: 'normal' | 'failure';
  onScenarioChange?: (scenario: 'normal' | 'failure') => void;
}

const NODE_X = [16, 256, 496, 736] as const;
const NODE_W = 168;
const NODE_H = 92;
const NODE_Y = 26;
const MID_Y = NODE_Y + NODE_H / 2;

export function BackendFlowDiagram({
  locale,
  titleEs,
  titleEn,
  subtitleEs,
  subtitleEn,
  normalLabelEs,
  normalLabelEn,
  failureLabelEs,
  failureLabelEn,
  returnLabelNormalEs,
  returnLabelNormalEn,
  returnLabelFailureEs,
  returnLabelFailureEn,
  nodes,
  edges,
  controlledScenario,
  onScenarioChange,
}: BackendFlowDiagramProps) {
  const [internalScenario, setInternalScenario] = useState<'normal' | 'failure'>('normal');
  const [playing, setPlaying] = useState(true);
  const [activeStep, setActiveStep] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState(0);

  const scenario = controlledScenario ?? internalScenario;
  const isFailure = scenario === 'failure';

  const setScenario = (next: 'normal' | 'failure') => {
    setInternalScenario(next);
    onScenarioChange?.(next);
    setActiveStep(0);
  };

  useEffect(() => {
    if (!playing) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 5);
    }, 1350);
    return () => window.clearInterval(timer);
  }, [playing]);

  const accentStroke = isFailure ? '#dc2626' : '#059669';
  const accentSoft = isFailure ? 'rgba(220, 38, 38, 0.10)' : 'rgba(16, 185, 129, 0.11)';
  const selectedNode = nodes[selectedIdx] ?? nodes[0];
  const returnLabel = isFailure
    ? locale === 'es'
      ? returnLabelFailureEs
      : returnLabelFailureEn
    : locale === 'es'
      ? returnLabelNormalEs
      : returnLabelNormalEn;

  return (
    <div
      className="sim-panel"
      style={{
        display: 'grid',
        gap: 12,
        padding: '14px 16px',
        background: 'var(--bg-surface)',
        border: `1px solid ${isFailure ? 'rgba(220, 38, 38, 0.35)' : 'var(--border-subtle)'}`,
      }}
    >
      {/* Header + Controls */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 10,
        }}
      >
        <div>
          <div className="eyebrow" style={{ marginBottom: 2, display: 'flex', alignItems: 'center', gap: 6 }}>
            <Sparkles size={12} />
            {locale === 'es' ? titleEs : titleEn}
          </div>
          <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--ink-secondary)' }}>
            {locale === 'es' ? subtitleEs : subtitleEn}
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`lens-pill ${!isFailure ? 'active' : ''}`}
            onClick={() => setScenario('normal')}
            style={{ fontSize: '0.74rem', padding: '5px 10px' }}
          >
            <CheckCircle2 size={12} style={{ display: 'inline', marginRight: 4 }} />
            {locale === 'es' ? normalLabelEs : normalLabelEn}
          </button>
          <button
            type="button"
            className={`lens-pill ${isFailure ? 'active' : ''}`}
            onClick={() => setScenario('failure')}
            style={{
              fontSize: '0.74rem',
              padding: '5px 10px',
              ...(isFailure ? { background: '#dc2626', color: '#ffffff', borderColor: '#dc2626' } : {}),
            }}
          >
            <AlertTriangle size={12} style={{ display: 'inline', marginRight: 4 }} />
            {locale === 'es' ? failureLabelEs : failureLabelEn}
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Pause flow animation' : 'Play flow animation'}
            style={{ fontSize: '0.74rem', padding: '5px 9px' }}
          >
            {playing ? <Pause size={12} /> : <Play size={12} />}
            {playing ? (locale === 'es' ? 'Pausar' : 'Pause') : locale === 'es' ? 'Animar' : 'Play'}
          </button>
        </div>
      </div>

      {/* Animated SVG Architecture Flow */}
      <div
        style={{
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-subtle)',
          background: 'var(--bg-subtle)',
          padding: '8px 6px 4px',
          overflowX: 'auto',
        }}
      >
        <svg
          viewBox="0 0 920 184"
          role="img"
          aria-label={locale === 'es' ? titleEs : titleEn}
          style={{ width: '100%', minWidth: 620, height: 'auto', display: 'block' }}
        >
          <defs>
            <marker
              id={`arrow-${nodes[0].id}-${scenario}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill={accentStroke} />
            </marker>
            <filter id={`glow-${nodes[0].id}`} x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor={accentStroke} floodOpacity="0.28" />
            </filter>
          </defs>

          {/* Forward edges (0->1, 1->2, 2->3) */}
          {edges.map((edge, i) => {
            const x1 = (NODE_X[i] ?? 16) + NODE_W;
            const x2 = NODE_X[i + 1] ?? x1 + 72;
            const midX = (x1 + x2) / 2;
            const pathId = `edge-${nodes[0].id}-${i}-${scenario}`;
            const isEdgeActive = activeStep === i || activeStep === i + 1;
            const edgeLabel = isFailure ? edge.failureLabel : edge.normalLabel;

            return (
              <g key={pathId}>
                <path
                  id={pathId}
                  d={`M ${x1} ${MID_Y} L ${x2 - 5} ${MID_Y}`}
                  fill="none"
                  stroke={isEdgeActive ? accentStroke : 'var(--border-strong)'}
                  strokeWidth={isEdgeActive ? 2.4 : 1.6}
                  strokeDasharray="4 3"
                  markerEnd={`url(#arrow-${nodes[0].id}-${scenario})`}
                />
                {playing && (
                  <circle r="4" fill={accentStroke}>
                    <animateMotion
                      dur="1.5s"
                      repeatCount="indefinite"
                      begin={`${i * 0.35}s`}
                      path={`M ${x1} ${MID_Y} L ${x2 - 5} ${MID_Y}`}
                    />
                  </circle>
                )}
                <text
                  x={midX}
                  y={MID_Y - 12}
                  textAnchor="middle"
                  fontSize="9.5"
                  fontFamily="var(--font-mono)"
                  fontWeight="600"
                  fill={isEdgeActive ? accentStroke : 'var(--ink-secondary)'}
                >
                  {edgeLabel}
                </text>
              </g>
            );
          })}

          {/* Return / Feedback loop path (Node 3 -> Node 0) */}
          <g>
            <path
              d={`M ${NODE_X[3] + NODE_W / 2} ${NODE_Y + NODE_H} L ${NODE_X[3] + NODE_W / 2} 154 L ${NODE_X[0] + NODE_W / 2} 154 L ${NODE_X[0] + NODE_W / 2} ${NODE_Y + NODE_H + 5}`}
              fill="none"
              stroke={activeStep === 4 ? accentStroke : 'var(--border-strong)'}
              strokeWidth={activeStep === 4 ? 2.2 : 1.4}
              strokeDasharray="5 4"
              markerEnd={`url(#arrow-${nodes[0].id}-${scenario})`}
            />
            {playing && (
              <circle r="4" fill={accentStroke}>
                <animateMotion
                  dur="3.2s"
                  repeatCount="indefinite"
                  path={`M ${NODE_X[3] + NODE_W / 2} ${NODE_Y + NODE_H} L ${NODE_X[3] + NODE_W / 2} 154 L ${NODE_X[0] + NODE_W / 2} 154 L ${NODE_X[0] + NODE_W / 2} ${NODE_Y + NODE_H + 5}`}
                />
              </circle>
            )}
            <rect
              x="200"
              y="141"
              width="520"
              height="25"
              rx="12.5"
              fill={activeStep === 4 ? accentSoft : 'var(--bg-surface)'}
              stroke={activeStep === 4 ? accentStroke : 'var(--border-subtle)'}
              strokeWidth="1"
            />
            <text
              x="460"
              y="157"
              textAnchor="middle"
              fontSize="10.5"
              fontFamily="var(--font-mono)"
              fontWeight="600"
              fill={isFailure ? '#dc2626' : 'var(--ink-primary)'}
            >
              {returnLabel}
            </text>
          </g>

          {/* 4 Interactive Architecture Nodes */}
          {nodes.map((node, idx) => {
            const x = NODE_X[idx] ?? 18;
            const isActive = activeStep === idx;
            const isSelected = selectedIdx === idx;

            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedIdx(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedIdx(idx);
                  }
                }}
                style={{ cursor: 'pointer', outline: 'none' }}
              >
                <rect
                  x={x}
                  y={NODE_Y}
                  width={NODE_W}
                  height={NODE_H}
                  rx="14"
                  fill="var(--bg-surface)"
                  stroke={isSelected || isActive ? accentStroke : 'var(--border-strong)'}
                  strokeWidth={isSelected ? 2.4 : isActive ? 2 : 1.2}
                  filter={isActive ? `url(#glow-${nodes[0].id})` : undefined}
                />
                {/* Step Pill */}
                <rect
                  x={x + 12}
                  y={NODE_Y + 11}
                  width="54"
                  height="18"
                  rx="9"
                  fill={isActive || isSelected ? accentSoft : 'var(--bg-subtle)'}
                />
                <text
                  x={x + 39}
                  y={NODE_Y + 23.5}
                  textAnchor="middle"
                  fontSize="9.5"
                  fontFamily="var(--font-mono)"
                  fontWeight="700"
                  fill={isActive || isSelected ? accentStroke : 'var(--ink-muted)'}
                >
                  {node.badge}
                </text>
                {/* Live status dot */}
                <circle
                  cx={x + NODE_W - 18}
                  cy={NODE_Y + 20}
                  r={isActive ? 4.5 : 3.2}
                  fill={isActive ? accentStroke : 'var(--border-strong)'}
                />
                {/* Title */}
                <text
                  x={x + 12}
                  y={NODE_Y + 51}
                  fontSize="12.5"
                  fontWeight="700"
                  fill="var(--ink-primary)"
                >
                  {node.label}
                </text>
                {/* Subtitle */}
                <text
                  x={x + 12}
                  y={NODE_Y + 71}
                  fontSize="10.2"
                  fontFamily="var(--font-mono)"
                  fill="var(--ink-secondary)"
                >
                  {node.sublabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Interactive Node Inspector Strip */}
      <div
        style={{
          display: 'grid',
          gap: 8,
          padding: '10px 12px',
          borderRadius: 'var(--radius-sm)',
          background: accentSoft,
          border: `1px solid ${isFailure ? 'rgba(220, 38, 38, 0.25)' : 'rgba(16, 185, 129, 0.26)'}`,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span className="tag tag-emerald" style={{ fontSize: '0.72rem' }}>
              {selectedNode.badge} · {selectedNode.label}
            </span>
            <span style={{ fontSize: '0.8rem', color: 'var(--ink-primary)', fontWeight: 500 }}>
              {locale === 'es' ? selectedNode.roleEs : selectedNode.roleEn}
            </span>
          </div>
          <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-secondary)' }}>
            {selectedNode.protocol}
          </span>
        </div>
        <div
          className="mono"
          style={{
            fontSize: '0.75rem',
            padding: '7px 10px',
            borderRadius: 'var(--radius-sm)',
            background: 'var(--bg-surface)',
            color: isFailure ? '#b91c1c' : 'var(--ink-primary)',
            border: '1px solid var(--border-subtle)',
            overflowX: 'auto',
          }}
        >
          {isFailure ? selectedNode.failurePayload : selectedNode.normalPayload}
        </div>
      </div>
    </div>
  );
}
