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
  const stageRef = useRef<HTMLDivElement | null>(null);
  const lastWheelTsRef = useRef<number>(0);
  const wheelAccumRef = useRef<number>(0);
  const touchStartXRef = useRef<number | null>(null);
  const rafTiltRef = useRef<number | null>(null);

  const isIframeKind = (kind: ProjectRecord['demoMode']['kind']) =>
    kind === 'live-iframe' || kind === 'internal-route';

  // Lazy-boot lightweight local React simulators only when #studio-3d approaches viewport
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
      isInView && !isReducedMotion && first && !isIframeKind(first.demoMode.kind);
    setSettledProjectId(canAutoBootFirst ? first.id : null);
  }, [projects, isInView]);

  const safeIndex = Math.min(activeIndex, Math.max(projects.length - 1, 0));
  const activeProject = projects[safeIndex] ?? null;

  // Auto-boot only lightweight React simulators; all iframe apps stay click-to-boot (zero cold-start/network waste)
  useEffect(() => {
    if (!isInView || !activeProject) return;
    if (isIframeKind(activeProject.demoMode.kind)) return;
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

  // Non-hijacking wheel listener: NEVER blocks vertical page scroll; intercepts horizontal swipes and Shift+wheel
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      if (projects.length <= 1 || isFullscreen) return;

      const absX = Math.abs(e.deltaX);
      const absY = Math.abs(e.deltaY);
      const isHorizontalSwipe = absX > 0 && absX >= absY;
      const isShiftWheel = e.shiftKey && absY > 0;

      if (!isHorizontalSwipe && !isShiftWheel) return;

      const dominantDelta = isHorizontalSwipe ? e.deltaX : e.deltaY;
      if (dominantDelta === 0) return;

      // Always prevent default for intentional horizontal / Shift+wheel gestures so page never drifts vertically
      e.preventDefault();

      const direction = dominantDelta > 0 ? 1 : -1;
      const atBoundary =
        (direction === -1 && safeIndex === 0) || (direction === 1 && safeIndex === projects.length - 1);
      if (atBoundary) {
        wheelAccumRef.current = 0;
        return;
      }

      const now = Date.now();
      if (Math.sign(wheelAccumRef.current) !== 0 && Math.sign(wheelAccumRef.current) !== direction) {
        wheelAccumRef.current = 0;
      }
      wheelAccumRef.current += dominantDelta;

      if (Math.abs(wheelAccumRef.current) < 32) return;
      if (now - lastWheelTsRef.current < 240) {
        wheelAccumRef.current = 0;
        return;
      }

      lastWheelTsRef.current = now;
      wheelAccumRef.current = 0;
      stepBy(direction);
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [projects.length, isFullscreen, safeIndex, stepBy]);

  // Zero-rerender CSS-variable 3D tilt (writes --rx/--ry directly to DOM ref inside rAF)
  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (isFullscreen) return;
      if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
      }
      const el = stageRef.current;
      if (!el) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      if (rafTiltRef.current !== null) return;
      rafTiltRef.current = window.requestAnimationFrame(() => {
        rafTiltRef.current = null;
        el.style.setProperty('--rx', `${(-ny * 4).toFixed(2)}deg`);
        el.style.setProperty('--ry', `${(nx * 5).toFixed(2)}deg`);
      });
    },
    [isFullscreen],
  );

  const handleMouseLeave = useCallback(() => {
    if (rafTiltRef.current !== null) {
      window.cancelAnimationFrame(rafTiltRef.current);
      rafTiltRef.current = null;
    }
    const el = stageRef.current;
    if (el) {
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    }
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
                ? 'Flechas, swipe o Shift+rueda para cambiar de PC · Clic para Fullscreen'
                : 'Arrows, swipe or Shift+wheel to cycle PCs · Click for Fullscreen'}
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
        onTouchStart={(e) => {
          if (isFullscreen) return;
          touchStartXRef.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (isFullscreen || touchStartXRef.current === null) return;
          const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
          const diff = touchStartXRef.current - endX;
          touchStartXRef.current = null;
          if (Math.abs(diff) >= 42) {
            stepBy(diff > 0 ? 1 : -1);
          }
        }}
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
            const scale = isCenter ? 1 : Math.abs(offset) === 1 ? 0.76 : 0.58;
            const opacity = isCenter ? 1 : Math.abs(offset) === 1 ? 0.6 : 0.22;
            const zIndex = 20 - Math.abs(offset) * 5;
            const slotTransform = isCenter
              ? `translateX(0px) translateZ(${translateZ}px) rotateY(var(--ry, 0deg)) rotateX(var(--rx, 0deg)) scale(1)`
              : `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${offset > 0 ? -36 : 36}deg) scale(${scale})`;

            const urlBarText = project.liveUrl ?? `ssh://extefano@${project.slug}.local`;

            return (
              <div
                key={project.id}
                className={`stage-3d-slot chassis-${hw.chassis} ${!isCenter ? 'is-neighbor' : ''} ${isExpandedNow ? 'is-fullscreen' : ''}`}
                style={
                  isExpandedNow
                    ? undefined
                    : {
                        transform: slotTransform,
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
                          aria-label={
                            isExpandedNow
                              ? locale === 'es'
                                ? 'Salir de pantalla completa'
                                : 'Exit fullscreen'
                              : locale === 'es'
                                ? 'Restaurar vista'
                                : 'Reset view'
                          }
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
                          {locale === 'en' && project.titleEn ? project.titleEn : project.title}
                        </h3>
                        <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                          {project.subtitle[locale]}
                        </p>
                        <div
                          style={{
                            marginTop: 'auto',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: 8,
                            flexWrap: 'wrap',
                          }}
                        >
                          <span style={{ fontSize: '0.8rem', color: 'var(--accent-blue)', fontWeight: 600 }}>
                            {isCenter
                              ? isIframeKind(project.demoMode.kind)
                                ? locale === 'es'
                                  ? '▶ Clic para iniciar demo (Fullscreen)'
                                  : '▶ Click to launch demo (Fullscreen)'
                                : locale === 'es'
                                  ? 'Cargando simulador...'
                                  : 'Loading simulator...'
                              : locale === 'es'
                                ? 'Clic para centrar esta PC'
                                : 'Click to center this PC'}
                          </span>
                          {isCenter && project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="btn btn-secondary btn-sm"
                              style={{ minHeight: 28, padding: '0 10px', fontSize: '0.72rem' }}
                              onClick={(e) => e.stopPropagation()}
                            >
                              <ExternalLink size={11} />
                              {locale === 'es' ? 'Nueva pestaña' : 'New tab'}
                            </a>
                          )}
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
