'use client';

import { memo, useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  Minimize2,
  Mouse,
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

export const WorkstationStage3D = memo(function WorkstationStage3D({
  projects,
  locale,
  onExpandLiveLab,
}: WorkstationStage3DProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const [settledProjectId, setSettledProjectId] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [tilt, setTilt] = useState<{ rx: number; ry: number }>({ rx: 0, ry: 0 });
  const stageRef = useRef<HTMLDivElement | null>(null);
  const lastWheelTsRef = useRef<number>(0);
  const wheelAccumRef = useRef<number>(0);
  const boundaryLatchTsRef = useRef<number>(0);
  const rafTiltRef = useRef<number | null>(null);

  // Lazy-boot live iframe only when #studio-3d approaches viewport (protects initial Hero LCP)
  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Reset index when focus lens / filters reorder the project list
  useEffect(() => {
    setActiveIndex(0);
    setIsFullscreen(false);
    const first = projects[0];
    const isReducedMotion =
      typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canAutoBootFirst =
      isInView && !isReducedMotion && first && first.demoMode.kind !== 'live-iframe';
    setSettledProjectId(canAutoBootFirst ? first.id : null);
  }, [projects, isInView]);

  const safeIndex = Math.min(activeIndex, Math.max(projects.length - 1, 0));
  const activeProject = projects[safeIndex] ?? null;

  // Auto-boot lightweight local demos/simulators after 320ms settle; external live-iframe demos stay click-to-boot
  useEffect(() => {
    if (!isInView || !activeProject) return;
    if (activeProject.demoMode.kind === 'live-iframe') return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    if (settledProjectId === activeProject.id) return;
    const timer = window.setTimeout(() => {
      setSettledProjectId(activeProject.id);
    }, 320);
    return () => window.clearTimeout(timer);
  }, [activeProject, settledProjectId, isInView]);

  // Lock background body scroll and listen for Esc while in seamless fullscreen mode
  useEffect(() => {
    if (!isFullscreen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsFullscreen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isFullscreen]);

  // Cleanup pending rAF on unmount
  useEffect(() => {
    return () => {
      if (rafTiltRef.current !== null) window.cancelAnimationFrame(rafTiltRef.current);
    };
  }, []);

  const stepBy = useCallback(
    (delta: number) => {
      setIsFullscreen(false);
      setActiveIndex((prev) => Math.min(Math.max(prev + delta, 0), projects.length - 1));
    },
    [projects.length],
  );

  // Smart non-passive wheel listener: locks vertical scroll while cycling PCs, always captures horizontal swipes
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      if (projects.length <= 1 || isFullscreen) return;

      const absX = Math.abs(e.deltaX);
      const absY = Math.abs(e.deltaY);
      const isHorizontal = absX >= absY && absX > 0;
      const dominantDelta = isHorizontal ? e.deltaX : e.deltaY;

      if (dominantDelta === 0) return;

      const direction = dominantDelta > 0 ? 1 : -1;
      const atStartBoundary = direction === -1 && safeIndex === 0;
      const atEndBoundary = direction === 1 && safeIndex === projects.length - 1;
      const now = Date.now();

      // Always intercept horizontal swipes (trackpad left/right or Shift+wheel) so page never drifts vertically
      if (isHorizontal) {
        e.preventDefault();
        if (atStartBoundary || atEndBoundary) {
          wheelAccumRef.current = 0;
          return;
        }
      } else {
        // Vertical wheel over 3D stage: lock page scroll while cycling projects (plus 350ms boundary latch)
        if (atStartBoundary || atEndBoundary) {
          if (now - boundaryLatchTsRef.current < 350) {
            e.preventDefault();
          }
          wheelAccumRef.current = 0;
          return;
        }
        e.preventDefault();
      }

      // Accumulate micro-deltas (trackpads emit many small 2-10px events) after preventDefault
      if (Math.sign(wheelAccumRef.current) !== 0 && Math.sign(wheelAccumRef.current) !== direction) {
        wheelAccumRef.current = 0;
      }
      wheelAccumRef.current += dominantDelta;

      if (Math.abs(wheelAccumRef.current) < 32) return;
      if (now - lastWheelTsRef.current < 260) {
        wheelAccumRef.current = 0;
        return;
      }

      lastWheelTsRef.current = now;
      wheelAccumRef.current = 0;

      const nextIndex = Math.min(Math.max(safeIndex + direction, 0), projects.length - 1);
      if (nextIndex === 0 || nextIndex === projects.length - 1) {
        boundaryLatchTsRef.current = now;
      }
      stepBy(direction);
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [projects.length, isFullscreen, safeIndex, stepBy]);

  // rAF-throttled subtle 3D tilt (zero main-thread jank / optimal INP)
  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (isFullscreen) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      if (rafTiltRef.current !== null) return;
      rafTiltRef.current = window.requestAnimationFrame(() => {
        rafTiltRef.current = null;
        setTilt({
          rx: Number((-ny * 4.5).toFixed(2)),
          ry: Number((nx * 5.5).toFixed(2)),
        });
      });
    },
    [isFullscreen],
  );

  const handleMouseLeave = useCallback(() => {
    if (rafTiltRef.current !== null) {
      window.cancelAnimationFrame(rafTiltRef.current);
      rafTiltRef.current = null;
    }
    setTilt({ rx: 0, ry: 0 });
  }, []);

  if (!activeProject) return null;
  const activeHardware = getProjectHardware(activeProject);

  const renderLiveScreenContent = (project: ProjectRecord, expanded: boolean) => {
    if (project.demoMode.kind === 'internal-route') {
      return (
        <iframe
          src={project.demoMode.route}
          title={project.title}
          className="screen-live-iframe"
          loading="lazy"
        />
      );
    }
    if (project.demoMode.kind === 'live-iframe') {
      return (
        <iframe
          src={project.demoMode.url}
          title={project.title}
          className="screen-live-iframe"
          loading="lazy"
        />
      );
    }
    return (
      <div
        style={
          expanded
            ? { padding: 24, maxWidth: 1200, margin: '0 auto' }
            : { padding: 14, transform: 'scale(0.92)', transformOrigin: 'top left', width: '108%' }
        }
      >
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
    <section
      id="studio-3d"
      className={`studio-section ${isFullscreen ? 'is-stage-fullscreen' : ''}`}
      aria-label="3D Workstation Showcase"
    >
      {isFullscreen && (
        <div
          className="stage-3d-backdrop"
          onClick={() => setIsFullscreen(false)}
          aria-hidden="true"
        />
      )}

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
              {locale === 'es'
                ? 'Ruedita para cambiar de PC · Clic en la pantalla para usarla en Fullscreen'
                : 'Wheel to cycle PCs · Click screen to expand seamlessly to Fullscreen'}
            </span>
          </div>
        </div>
      </div>

      {/* 3D Cover-Flow Viewport */}
      <div
        ref={stageRef}
        className={`stage-3d-viewport ${isFullscreen ? 'is-stage-fullscreen' : ''}`}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        tabIndex={0}
        onKeyDown={(e) => {
          if (isFullscreen) return;
          if (e.key === 'ArrowRight') stepBy(1);
          if (e.key === 'ArrowLeft') stepBy(-1);
        }}
        aria-roledescription="carousel"
      >
        <div className={`stage-3d-track ${isFullscreen ? 'is-stage-fullscreen' : ''}`}>
          {projects.map((project, idx) => {
            const offset = idx - safeIndex;
            if (Math.abs(offset) > 2) return null;

            const isCenter = offset === 0;
            if (isFullscreen && !isCenter) return null;

            const isExpandedNow = isCenter && isFullscreen;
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
                className={`stage-3d-slot chassis-${hw.chassis} ${!isCenter ? 'is-neighbor' : ''} ${isExpandedNow ? 'is-fullscreen' : ''}`}
                style={
                  isExpandedNow
                    ? undefined
                    : {
                        transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) rotateX(${rotateX}deg) scale(${scale})`,
                        opacity,
                        zIndex,
                      }
                }
                onClick={() => {
                  if (!isCenter) {
                    setIsFullscreen(false);
                    setActiveIndex(idx);
                  }
                }}
              >
                <div className="bezel-frame">
                  {hw.chassis === 'macbook-pro' && !isExpandedNow && (
                    <div className="macbook-notch" aria-hidden="true" />
                  )}

                  {hw.chassis === 'rack-console' && !isExpandedNow && (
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
                      <span className="traffic-lights">
                        <button
                          type="button"
                          className="tl-btn tl-red"
                          aria-label={locale === 'es' ? 'Salir de pantalla completa' : 'Exit fullscreen'}
                          onClick={(e) => {
                            e.stopPropagation();
                            setIsFullscreen(false);
                          }}
                        />
                        <button
                          type="button"
                          className="tl-btn tl-yellow"
                          aria-label={locale === 'es' ? 'Minimizar' : 'Minimize'}
                          onClick={(e) => {
                            e.stopPropagation();
                            setIsFullscreen(false);
                          }}
                        />
                        <button
                          type="button"
                          className="tl-btn tl-green"
                          aria-label={locale === 'es' ? 'Alternar pantalla completa' : 'Toggle fullscreen'}
                          onClick={(e) => {
                            e.stopPropagation();
                            if (isCenter) setIsFullscreen((v) => !v);
                          }}
                        />
                      </span>

                      <span className="screen-url-pill">{urlBarText}</span>

                      {isCenter && (
                        <div style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}>
                          {isExpandedNow && project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="btn btn-ghost btn-sm"
                              style={{ minHeight: 24, padding: '0 8px', fontSize: '0.7rem' }}
                              onClick={(e) => e.stopPropagation()}
                            >
                              <ExternalLink size={11} />
                              {locale === 'es' ? 'Nueva pestaña' : 'New tab'}
                            </a>
                          )}
                          <button
                            type="button"
                            className={`btn btn-sm ${isExpandedNow ? 'btn-primary' : 'btn-ghost'}`}
                            style={{ minHeight: 24, padding: '0 10px', fontSize: '0.7rem' }}
                            onClick={(e) => {
                              e.stopPropagation();
                              setSettledProjectId(project.id);
                              setIsFullscreen((v) => !v);
                            }}
                          >
                            {isExpandedNow ? <Minimize2 size={11} /> : <Maximize2 size={11} />}
                            {isExpandedNow
                              ? locale === 'es'
                                ? 'Volver a PC 3D (Esc)'
                                : 'Exit Fullscreen (Esc)'
                              : locale === 'es'
                                ? 'Usar en Fullscreen'
                                : 'Use Fullscreen'}
                          </button>
                          {!isExpandedNow && (
                            <button
                              type="button"
                              className="btn btn-ghost btn-sm"
                              style={{ minHeight: 24, padding: '0 8px', fontSize: '0.68rem' }}
                              onClick={(e) => {
                                e.stopPropagation();
                                onExpandLiveLab(project);
                              }}
                              title={locale === 'es' ? 'Ver arquitectura y rol' : 'View architecture & role'}
                            >
                              {locale === 'es' ? 'Ficha' : 'Info'}
                            </button>
                          )}
                        </div>
                      )}
                    </div>

                    {isLiveMounted ? (
                      <div className="screen-body-live">
                        {!isExpandedNow && (
                          <div
                            className="screen-interact-overlay"
                            role="button"
                            tabIndex={0}
                            aria-label={
                              locale === 'es'
                                ? `Ampliar ${project.title} en pantalla completa`
                                : `Expand ${project.title} to fullscreen`
                            }
                            onClick={(e) => {
                              e.stopPropagation();
                              setIsFullscreen(true);
                            }}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                setIsFullscreen(true);
                              }
                            }}
                          >
                            <span className="screen-zoom-badge">
                              <Maximize2 size={12} style={{ color: 'var(--accent-blue)' }} />
                              {locale === 'es' ? 'Clic para usar en pantalla completa' : 'Click to use fullscreen'}
                            </span>
                          </div>
                        )}
                        {renderLiveScreenContent(project, isExpandedNow)}
                      </div>
                    ) : (
                      <div
                        className="screen-body-preview"
                        role={isCenter ? 'button' : undefined}
                        tabIndex={isCenter ? 0 : undefined}
                        onClick={
                          isCenter
                            ? (e) => {
                                e.stopPropagation();
                                setSettledProjectId(project.id);
                                setIsFullscreen(true);
                              }
                            : undefined
                        }
                        onKeyDown={
                          isCenter
                            ? (e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault();
                                  setSettledProjectId(project.id);
                                  setIsFullscreen(true);
                                }
                              }
                            : undefined
                        }
                        style={isCenter ? { cursor: 'pointer' } : undefined}
                      >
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
                            ? project.demoMode.kind === 'live-iframe'
                              ? locale === 'es'
                                ? 'Clic para iniciar demo en vivo (Fullscreen)'
                                : 'Click to launch live demo (Fullscreen)'
                              : locale === 'es'
                                ? 'Cargando interfaz real...'
                                : 'Loading live interface...'
                            : locale === 'es'
                              ? 'Clic o girá la ruedita para centrar esta PC'
                              : 'Click or scroll wheel to center this PC'}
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
                    setIsFullscreen(false);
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
});
