'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Mouse,
  Power,
  PowerOff,
} from 'lucide-react';
import type { Locale, ProjectRecord } from '@/data/types';
import { getProjectHardware } from '@/lib/hardware';
import { OlistAwsSimulator } from './demos/OlistAwsSimulator';
import { UpsTelemetrySimulator } from './demos/UpsTelemetrySimulator';
import { ConsultoraProSimulator } from './demos/ConsultoraProSimulator';
import { AnalyXerClaudeSimulator } from './demos/AnalyXerClaudeSimulator';
import { McpInspectorSimulator, NetScannerSimulator, SddHarnessSimulator } from './demos/McpAndNetSimulators';

interface WorkstationStage3DProps {
  projects: ProjectRecord[];
  locale: Locale;
  onExpandLiveLab: (project: ProjectRecord) => void;
}

export function WorkstationStage3D({ projects, locale, onExpandLiveLab }: WorkstationStage3DProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [poweredOnId, setPoweredOnId] = useState<string | null>(null);
  const [tilt, setTilt] = useState<{ rx: number; ry: number }>({ rx: 0, ry: 0 });
  const stageRef = useRef<HTMLDivElement | null>(null);
  const lastWheelTsRef = useRef<number>(0);

  // Reset index when focus lens / filters reorder the project list
  useEffect(() => {
    setActiveIndex(0);
    setPoweredOnId(null);
  }, [projects]);

  const safeIndex = Math.min(activeIndex, Math.max(projects.length - 1, 0));
  const activeProject = projects[safeIndex] ?? null;

  const stepBy = useCallback(
    (delta: number) => {
      setPoweredOnId(null);
      setActiveIndex((prev) => Math.min(Math.max(prev + delta, 0), projects.length - 1));
    },
    [projects.length],
  );

  // Smart non-passive wheel listener: spins 3D PCs smoothly, releases scroll at boundaries or when live screen is active
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      if (projects.length <= 1) return;
      // If user powered on the live screen inside the PC, let them scroll inside the app freely
      if (poweredOnId !== null) return;

      const dominantDelta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(dominantDelta) < 12) return;

      const direction = dominantDelta > 0 ? 1 : -1;

      // Never trap scroll: at first PC scrolling up or last PC scrolling down, let page scroll normally
      if (direction === -1 && safeIndex === 0) return;
      if (direction === 1 && safeIndex === projects.length - 1) return;

      e.preventDefault();

      const now = Date.now();
      if (now - lastWheelTsRef.current < 280) return;
      lastWheelTsRef.current = now;

      stepBy(direction);
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [projects.length, poweredOnId, safeIndex, stepBy]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (poweredOnId !== null) {
      if (tilt.rx !== 0 || tilt.ry !== 0) setTilt({ rx: 0, ry: 0 });
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-ny * 7).toFixed(2)),
      ry: Number((nx * 9).toFixed(2)),
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  if (!activeProject) return null;
  const activeHardware = getProjectHardware(activeProject);

  const renderLiveScreenContent = (project: ProjectRecord) => {
    if (project.demoMode.kind === 'internal-route') {
      return (
        <iframe
          src={project.demoMode.route}
          title={project.title}
          className="screen-live-iframe"
        />
      );
    }
    if (project.demoMode.kind === 'live-iframe') {
      return (
        <iframe
          src={project.demoMode.url}
          title={project.title}
          className="screen-live-iframe"
        />
      );
    }
    return (
      <div style={{ padding: 14, transform: 'scale(0.92)', transformOrigin: 'top left', width: '108%' }}>
        {project.demoMode.kind === 'aws-olist-sim' && (
          <OlistAwsSimulator locale={locale} liveUrl={project.demoMode.liveUrl} />
        )}
        {project.demoMode.kind === 'ups-telemetry-sim' && <UpsTelemetrySimulator locale={locale} />}
        {project.demoMode.kind === 'consultora-sim' && <ConsultoraProSimulator locale={locale} />}
        {project.demoMode.kind === 'analyxer-pr-sim' && <AnalyXerClaudeSimulator locale={locale} />}
        {project.demoMode.kind === 'mcp-inspector-sim' && <McpInspectorSimulator locale={locale} />}
        {project.demoMode.kind === 'net-scanner-sim' && <NetScannerSimulator locale={locale} />}
        {project.demoMode.kind === 'sdd-harness-sim' && <SddHarnessSimulator locale={locale} />}
      </div>
    );
  };

  return (
    <section id="studio-3d" className="studio-section" aria-label="3D Workstation Showcase">
      <div className="container">
        <div className="studio-header">
          <div>
            <p className="eyebrow">
              {locale === 'es' ? 'Estudio 3D Interactivo · 5 Estaciones de Hardware' : 'Interactive 3D Studio · 5 Hardware Stations'}
            </p>
            <h2 className="section-title">
              {locale === 'es'
                ? 'Recorré cada proyecto en su propia PC 3D'
                : 'Explore each project on its own 3D workstation'}
            </h2>
          </div>

          <div className="wheel-hint-pill">
            <Mouse size={15} style={{ color: 'var(--accent-blue)' }} />
            <span>
              {locale === 'es'
                ? 'Girá la ruedita del mouse acá para rotar entre PCs'
                : 'Scroll mouse wheel here to cycle 3D PCs'}
            </span>
          </div>
        </div>
      </div>

      {/* 3D Cover-Flow Viewport */}
      <div
        ref={stageRef}
        className="stage-3d-viewport"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') stepBy(1);
          if (e.key === 'ArrowLeft') stepBy(-1);
        }}
        aria-roledescription="carousel"
      >
        <div className="stage-3d-track">
          {projects.map((project, idx) => {
            const offset = idx - safeIndex;
            if (Math.abs(offset) > 2) return null;

            const isCenter = offset === 0;
            const isPowered = isCenter && poweredOnId === project.id;
            const hw = getProjectHardware(project);

            const translateX = offset * 440;
            const translateZ = isCenter ? 40 : -Math.abs(offset) * 190;
            const rotateY = isCenter ? tilt.ry : offset > 0 ? -36 : 36;
            const rotateX = isCenter ? tilt.rx : 0;
            const scale = isCenter ? 1 : Math.abs(offset) === 1 ? 0.78 : 0.6;
            const opacity = isCenter ? 1 : Math.abs(offset) === 1 ? 0.62 : 0.25;
            const zIndex = 20 - Math.abs(offset) * 5;

            const urlBarText =
              project.liveUrl ??
              `ssh://extefano@${project.slug}.local`;

            return (
              <div
                key={project.id}
                className={`stage-3d-slot chassis-${hw.chassis} ${!isCenter ? 'is-neighbor' : ''}`}
                style={{
                  transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) rotateX(${rotateX}deg) scale(${scale})`,
                  opacity,
                  zIndex,
                }}
                onClick={() => {
                  if (!isCenter) {
                    setPoweredOnId(null);
                    setActiveIndex(idx);
                  }
                }}
              >
                <div className="bezel-frame">
                  {hw.chassis === 'macbook-pro' && <div className="macbook-notch" aria-hidden="true" />}

                  {hw.chassis === 'rack-console' && (
                    <div className="rack-status-strip">
                      <span>UNIT-4U · {project.slug.toUpperCase()}</span>
                      <span className="rack-leds">
                        <span>PWR</span>
                        <span className="rack-led" />
                        <span>NET</span>
                        <span className="rack-led amber" />
                      </span>
                    </div>
                  )}

                  <div className="device-screen-glass">
                    <div className="screen-chrome-bar">
                      <span className="traffic-lights" aria-hidden="true">
                        <span className="tl-dot tl-red" />
                        <span className="tl-dot tl-yellow" />
                        <span className="tl-dot tl-green" />
                      </span>

                      <span className="screen-url-pill">{urlBarText}</span>

                      {isCenter && (
                        <div style={{ display: 'inline-flex', gap: 6 }}>
                          <button
                            type="button"
                            className="btn btn-ghost btn-sm"
                            style={{ minHeight: 24, padding: '0 8px', fontSize: '0.7rem' }}
                            onClick={(e) => {
                              e.stopPropagation();
                              setPoweredOnId(isPowered ? null : project.id);
                            }}
                          >
                            {isPowered ? <PowerOff size={12} /> : <Power size={12} />}
                            {isPowered
                              ? locale === 'es'
                                ? 'Apagar'
                                : 'Standby'
                              : locale === 'es'
                                ? 'Encender'
                                : 'Power On'}
                          </button>
                        </div>
                      )}
                    </div>

                    {isPowered ? (
                      <div className="screen-body-live">{renderLiveScreenContent(project)}</div>
                    ) : (
                      <div className="screen-body-preview">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                          <span className="tag tag-emerald">{hw.modelName}</span>
                          <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                            {project.year}
                          </span>
                        </div>

                        <div>
                          <h3 style={{ margin: 0, fontSize: '1.22rem', fontWeight: 700, letterSpacing: '-0.025em' }}>
                            {project.title}
                          </h3>
                          <p style={{ margin: '6px 0 0', fontSize: '0.84rem', color: 'var(--ink-secondary)', lineHeight: 1.45 }}>
                            {project.subtitle[locale]}
                          </p>
                        </div>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
                          {project.metrics.slice(0, 3).map((m) => (
                            <div key={m.label.es}>
                              <div className="tabular" style={{ fontWeight: 700, fontSize: '0.92rem' }}>
                                {m.value}
                              </div>
                              <div style={{ fontSize: '0.7rem', color: 'var(--ink-muted)' }}>{m.label[locale]}</div>
                            </div>
                          ))}
                        </div>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                          {project.stack.slice(0, 5).map((t) => (
                            <span key={t} className="tag">
                              {t}
                            </span>
                          ))}
                        </div>

                        {isCenter && (
                          <div style={{ marginTop: 'auto', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                            <button
                              type="button"
                              className="btn btn-primary btn-sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                setPoweredOnId(project.id);
                              }}
                            >
                              <Power size={13} />
                              {locale === 'es' ? 'Usar en esta PC' : 'Run on this PC'}
                            </button>
                            <button
                              type="button"
                              className="btn btn-secondary btn-sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                onExpandLiveLab(project);
                              }}
                            >
                              <Maximize2 size={13} />
                              {locale === 'es' ? 'Expandir Live Lab' : 'Expand Live Lab'}
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Hardware Stand / Base */}
                {hw.chassis === 'studio-display' && (
                  <>
                    <div className="stand-neck" aria-hidden="true" />
                    <div className="stand-foot" aria-hidden="true" />
                  </>
                )}
                {hw.chassis === 'macbook-pro' && <div className="macbook-base" aria-hidden="true" />}
                {hw.chassis === 'pro-terminal' && (
                  <>
                    <div className="pro-stand" aria-hidden="true" />
                    <div className="pro-base" aria-hidden="true" />
                  </>
                )}

                <div className="device-floor-shadow" aria-hidden="true" />
              </div>
            );
          })}
        </div>
      </div>

      {/* Apple Liquid Glass Floating Dock */}
      <div className="container">
        <div className="liquid-glass-dock">
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => stepBy(-1)}
            disabled={safeIndex === 0}
            aria-label={locale === 'es' ? 'PC anterior' : 'Previous PC'}
          >
            <ChevronLeft size={16} />
            {locale === 'es' ? 'Anterior' : 'Prev'}
          </button>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <div style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--ink-primary)' }}>
              {activeHardware.modelName}{' '}
              <span className="mono tabular" style={{ color: 'var(--ink-muted)', fontWeight: 500 }}>
                · {String(safeIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
              </span>
            </div>
            <div className="dock-dots" role="tablist" aria-label="Select 3D workstation">
              {projects.map((p, i) => (
                <button
                  key={p.id}
                  type="button"
                  role="tab"
                  aria-selected={i === safeIndex}
                  aria-label={p.title}
                  className={`dock-dot ${i === safeIndex ? 'active' : ''}`}
                  onClick={() => {
                    setPoweredOnId(null);
                    setActiveIndex(i);
                  }}
                />
              ))}
            </div>
          </div>

          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => stepBy(1)}
            disabled={safeIndex === projects.length - 1}
            aria-label={locale === 'es' ? 'Siguiente PC' : 'Next PC'}
          >
            {locale === 'es' ? 'Siguiente' : 'Next'}
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
