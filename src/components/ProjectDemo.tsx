'use client';

import type { Locale, ProjectRecord } from '@/data/types';
import { AnalyXerClaudeSimulator } from './demos/AnalyXerClaudeSimulator';
import { ConsultoraProSimulator } from './demos/ConsultoraProSimulator';
import { McpInspectorSimulator, NetScannerSimulator, SddHarnessSimulator } from './demos/McpAndNetSimulators';
import { OlistAwsSimulator } from './demos/OlistAwsSimulator';
import { UpsTelemetrySimulator } from './demos/UpsTelemetrySimulator';

export interface ProjectDemoProps {
  project: ProjectRecord;
  locale: Locale;
  /** 'screen' renders inside 3D monitor; 'modal' renders inside LiveLabModal; 'page' renders inside /projects/[slug] */
  variant?: 'screen' | 'modal' | 'page';
  viewport?: 'desktop' | 'mobile';
  expanded?: boolean;
  onReady?: () => void;
}

export function isIframeDemo(kind: ProjectRecord['demoMode']['kind']): boolean {
  return kind === 'live-iframe' || kind === 'internal-route';
}

/**
 * Single source of truth for rendering any project's live iframe, internal demo route,
 * or interactive backend/CLI simulator across WorkstationStage3D, LiveLabModal, and /projects/[slug].
 */
export function ProjectDemo({
  project,
  locale,
  variant = 'modal',
  viewport = 'desktop',
  expanded = false,
  onReady,
}: ProjectDemoProps) {
  const { demoMode } = project;
  const title = locale === 'en' && project.titleEn ? project.titleEn : project.title;

  if (demoMode.kind === 'internal-route') {
    if (variant === 'screen') {
      return (
        <iframe
          src={demoMode.route}
          title={title}
          className="screen-live-iframe"
          onLoad={onReady}
        />
      );
    }
    return (
      <div className="iframe-stage">
        <iframe
          src={demoMode.route}
          title={title}
          className="iframe-frame"
          style={{
            width: viewport === 'mobile' ? 390 : '100%',
            ...(variant === 'page' ? { minHeight: 540 } : {}),
          }}
        />
      </div>
    );
  }

  if (demoMode.kind === 'live-iframe') {
    if (variant === 'screen') {
      return (
        <iframe
          src={demoMode.url}
          title={title}
          className="screen-live-iframe"
          onLoad={onReady}
        />
      );
    }
    return (
      <div style={{ display: 'grid', gap: 10 }}>
        {demoMode.fallbackNote && (
          <div style={{ fontSize: '0.8rem', color: 'var(--accent-amber-ink)' }}>
            {demoMode.fallbackNote[locale]}
          </div>
        )}
        <div className="iframe-stage">
          <iframe
            src={demoMode.url}
            title={title}
            className="iframe-frame"
            style={{
              width: viewport === 'mobile' ? 390 : '100%',
              ...(variant === 'page' ? { minHeight: 540 } : {}),
            }}
            loading="lazy"
          />
        </div>
      </div>
    );
  }

  const content = (
    <>
      {demoMode.kind === 'aws-olist-sim' && (
        <OlistAwsSimulator locale={locale} liveUrl={demoMode.liveUrl} />
      )}
      {demoMode.kind === 'ups-telemetry-sim' && <UpsTelemetrySimulator locale={locale} />}
      {demoMode.kind === 'consultora-sim' && <ConsultoraProSimulator locale={locale} />}
      {demoMode.kind === 'analyxer-pr-sim' && <AnalyXerClaudeSimulator locale={locale} />}
      {demoMode.kind === 'mcp-inspector-sim' && <McpInspectorSimulator locale={locale} />}
      {demoMode.kind === 'net-scanner-sim' && <NetScannerSimulator locale={locale} />}
      {demoMode.kind === 'sdd-harness-sim' && <SddHarnessSimulator locale={locale} />}
    </>
  );

  if (variant === 'screen') {
    return (
      <div
        style={
          expanded
            ? { padding: 24, maxWidth: 1200, margin: '0 auto' }
            : { padding: 14, transform: 'scale(0.92)', transformOrigin: 'top left', width: '108%' }
        }
      >
        {content}
      </div>
    );
  }

  return content;
}
