'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Lock,
  Maximize2,
  Mouse,
  Unlock,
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
  const [settledProjectId, setSettledProjectId] = useState<string | null>(projects[0]?.id ?? null);
  const [scrollLockedInScreen, setScrollLockedInScreen] = useState(false);
  const [tilt, setTilt] = useState<{ rx: number; ry: number }>({ rx: 0, ry: 0 });
  const stageRef = useRef<HTMLDivElement | null>(null);
  const lastWheelTsRef = useRef<number>(0);

  // Reset index when focus lens / filters reorder the project list
  useEffect(() => {
    setActiveIndex(0);
    setScrollLockedInScreen(false);
    setSettledProjectId(projects[0]?.id ?? null);
  }, [projects]);

  const safeIndex = Math.min(activeIndex, Math.max(projects.length - 1, 0));
  const activeProject = projects[safeIndex] ?? null;

  // Automatically boot the live running UI inside the centered 3D PC after 350ms settle
  useEffect(() => {
    if (!activeProject) return;
    if (settledProjectId === activeProject.id) return;
    const timer = window.setTimeout(() => {
      setSettledProjectId(activeProject.id);
    }, 350);
    return () => window.clearTimeout(timer);
  }, [activeProject, settledProjectId]);

  const stepBy = useCallback(
    (delta: number) => {
      setScrollLockedInScreen(false);
      setActiveIndex((prev) => Math.min(Math.max(prev + delta, 0), projects.length - 1));
    },
    [projects.length],
  );

  // Smart non-passive wheel listener: spins 3D PCs smoothly, releases scroll at boundaries or when locked inside screen
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      if (projects.length <= 1) return;
      if (scrollLockedInScreen) return;

      const dominantDelta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(dominantDelta) < 12) return;

      const direction = dominantDelta > 0 ? 1 : -1;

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
  }, [projects.length, scrollLockedInScreen, safeIndex, stepBy]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (scrollLockedInScreen) {
      if (tilt.rx !== 0 || tilt.ry !== 0) setTilt({ rx: 0, ry: 0 });
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-ny * 5).toFixed(2)),
      ry: Number((nx * 6).toFixed(2)),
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
          style={{ pointerEvents: scrollLockedInScreen ? 'auto' : 'auto' }}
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
              {locale === 'es' ? 'Estudio 3D Interactivo · UI/UX Real en Vivo' : 'Interactive 3D Studio · Live Real UI/UX'}
            </p>
            <h2 className="section-title">
              {locale === 'es'
                ? 'Probá cada sitio real funcionando en su PC 3D'
                : 'Experience every live app running inside its 3D PC'}
            </h2>
          </div>

          <div className="wheel-hint-pill">
            <Mouse size={15} style={{ color: 'var(--accent-blue)' }} />
            <span>
              {scrollLockedInScreen
                ? locale === 'es'
                  ? 'Scroll bloqueado dentro de la PC · Tocá "Soltar" para girar'
                  : 'Scroll locked inside PC · Click "Release" to cycle'
                : locale === 'es'
                  ? 'Girá la ruedita acá para pasar de PC · Clic para usar'
                  : 'Scroll wheel here to cycle PCs · Click inside to use'}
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
            const isLiveMounted = isCenter && settledProjectId === project.id;
            const hw = getProjectHardware(project);

            const translateX = offset * 470;
            const translateZ = isCenter ? 45 : -Math.abs(offset) * 195;
            const rotateY = isCenter ? tilt.ry : offset > 0 ? -36 : 36;
            const rotateX = isCenter ? tilt.rx : 0;
            const scale = isCenter ? 1 : Math.abs(offset) === 1 ? 0.76 : 0.58;
            const opacity = isCenter ? 1 : Math.abs(offset) === 1 ? 0.6 : 0.22;
            const zIndex = 20 - Math.abs(offset) * 5;

            const urlBarText = project.liveUrl ?? `ssh://extefano@${project.slug}.local`;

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
                    setScrollLockedInScreen(false);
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
                        <div style={{ display: 'inline-flex', gap: 4 }}>
                          <button
                            type="button"
                            className={`btn btn-sm ${scrollLockedInScreen ? 'btn-primary' : 'btn-ghost'}`}
                            style={{ minHeight: 24, padding: '0 8px', fontSize: '0.68rem' }}
                            onClick={(e) => {
                              e.stopPropagation();
                              setScrollLockedInScreen((v) => !v);
                            }}
                          >
                            {scrollLockedInScreen ? <Unlock size={11} /> : <Lock size={11} />}
                            {scrollLockedInScreen
                              ? locale === 'es'
                                ? 'Soltar'
                                : 'Release'
                              : locale === 'es'
                                ? 'Interactuar'
                                : 'Interact'}
                          </button>
                          <button
                            type="button"
                            className="btn btn-ghost btn-sm"
                            style={{ minHeight: 24, padding: '0 8px', fontSize: '0.68rem' }}
                            onClick={(e) => {
                              e.stopPropagation();
                              onExpandLiveLab(project);
                            }}
                            aria-label="Expandir Live Lab"
                          >
                            <Maximize2 size={11} />
                          </button>
                        </div>
                      )}
                    </div>

                    {isLiveMounted ? (
                      <div
                        className="screen-body-live"
                        onClick={() => {
                          if (!scrollLockedInScreen) setScrollLockedInScreen(true);
                        }}
                      >
                        {renderLiveScreenContent(project)}
                      </div>
                    ) : (
                      <div className="screen-body-preview">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                          <span className="tag tag-emerald">{hw.modelName}</span>
                          <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                            {project.year}
                          </span>
                        </div>
                        <h3 style={{ margin: 0, fontSize: '1.16rem', fontWeight: 700, letterSpacing: '-0.025em' }}>
                          {project.title}
                        </h3>
                        <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                          {project.subtitle[locale]}
                        </p>
                        <div style={{ marginTop: 'auto', fontSize: '0.78rem', color: 'var(--accent-blue)', fontWeight: 600 }}>
                          {isCenter
                            ? locale === 'es'
                              ? 'Iniciando entorno interactivo en vivo...'
                              : 'Booting live interactive UI...'
                            : locale === 'es'
                              ? 'Clic o girá la ruedita para abrir esta PC'
                              : 'Click or scroll wheel to focus this PC'}
                        </div>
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
              {activeHardware.modelName} · {activeProject.title.split('—')[0]?.trim()}{' '}
              <span className="mono tabular" style={{ color: 'var(--ink-muted)', fontWeight: 500 }}>
                ({String(safeIndex + 1).padStart(2, '0')}/{String(projects.length).padStart(2, '0')})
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
                    setScrollLockedInScreen(false);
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
