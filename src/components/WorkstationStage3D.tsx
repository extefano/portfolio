'use client';

import { memo, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Loader2,
  Maximize2,
  Minimize2,
  Mouse,
  Play,
} from 'lucide-react';
import type { Locale, ProjectRecord, ThemeMode } from '@/data/types';
import { getProjectHardware } from '@/lib/hardware';
import { isIframeDemo, ProjectDemo } from './ProjectDemo';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

interface WorkstationStage3DProps {
  projects: ProjectRecord[];
  locale: Locale;
  theme: ThemeMode;
  onExpandLiveLab: (project: ProjectRecord) => void;
}

export const WorkstationStage3D = memo(function WorkstationStage3D({
  projects,
  locale,
  theme,
  onExpandLiveLab,
}: WorkstationStage3DProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mountedProjectId, setMountedProjectId] = useState<string | null>(null);
  const [liveReady, setLiveReady] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const centerSlotRef = useRef<HTMLDivElement | null>(null);
  const originRectRef = useRef<DOMRect | null>(null);
  const lastWheelTsRef = useRef<number>(0);
  const wheelAccumRef = useRef<number>(0);
  const touchStartXRef = useRef<number | null>(null);
  const rafTiltRef = useRef<number | null>(null);

  // Reset carousel state when filters change the project list
  useEffect(() => {
    setActiveIndex(0);
    setIsFullscreen(false);
    setMountedProjectId(null);
    setLiveReady(false);
    originRectRef.current = null;
  }, [projects]);

  const safeIndex = Math.min(activeIndex, Math.max(projects.length - 1, 0));
  const activeProject = projects[safeIndex] ?? null;

  const closeFullscreen = useCallback(() => {
    setIsFullscreen(false);
    setMountedProjectId(null);
    setLiveReady(false);
    originRectRef.current = null;
  }, []);

  const openFullscreen = useCallback((project: ProjectRecord) => {
    if (centerSlotRef.current) {
      originRectRef.current = centerSlotRef.current.getBoundingClientRect();
    }
    setLiveReady(false);
    setMountedProjectId(project.id);
    setIsFullscreen(true);
  }, []);

  // FLIP morph animation: expand directly from the centered 3D PC's exact viewport rect into fullscreen
  useIsomorphicLayoutEffect(() => {
    if (!isFullscreen) return;
    const el = centerSlotRef.current;
    const fromRect = originRectRef.current;
    originRectRef.current = null;

    if (!el || !fromRect) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const toRect = el.getBoundingClientRect();
    if (toRect.width === 0 || toRect.height === 0) return;

    const dx = fromRect.left + fromRect.width / 2 - (toRect.left + toRect.width / 2);
    const dy = fromRect.top + fromRect.height / 2 - (toRect.top + toRect.height / 2);
    const sx = Math.max(fromRect.width / toRect.width, 0.2);
    const sy = Math.max(fromRect.height / toRect.height, 0.2);

    el.style.transition = 'none';
    el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;
    // Force layout flush so the starting transform commits before transitioning
    void el.offsetWidth;

    let fallbackTimer: number | null = null;
    const cleanupInline = () => {
      el.style.transition = '';
      el.style.transform = '';
    };

    const rafId = window.requestAnimationFrame(() => {
      el.style.transition = 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1)';
      el.style.transform = 'translate3d(0px, 0px, 0px) scale(1, 1)';
      fallbackTimer = window.setTimeout(cleanupInline, 420);
    });

    const handleEnd = (ev: TransitionEvent) => {
      if (ev.target === el && ev.propertyName === 'transform') {
        cleanupInline();
      }
    };
    el.addEventListener('transitionend', handleEnd);

    return () => {
      window.cancelAnimationFrame(rafId);
      if (fallbackTimer !== null) window.clearTimeout(fallbackTimer);
      el.removeEventListener('transitionend', handleEnd);
      cleanupInline();
    };
  }, [isFullscreen]);

  // Smoothly reveal local React simulators right inside the morph, and safety-timeout slow external iframes
  useEffect(() => {
    if (!isFullscreen || !mountedProjectId || !activeProject) return;
    if (activeProject.id !== mountedProjectId) return;

    const isIframe = isIframeDemo(activeProject.demoMode.kind);
    const timer = window.setTimeout(
      () => {
        setLiveReady(true);
      },
      isIframe ? 9000 : 180,
    );

    return () => window.clearTimeout(timer);
  }, [isFullscreen, mountedProjectId, activeProject]);

  // Lock background body scroll and listen for Esc while in fullscreen mode
  useEffect(() => {
    if (!isFullscreen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeFullscreen();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isFullscreen, closeFullscreen]);

  // Cleanup pending rAF on unmount
  useEffect(() => {
    return () => {
      if (rafTiltRef.current !== null) window.cancelAnimationFrame(rafTiltRef.current);
    };
  }, []);

  const stepBy = useCallback(
    (delta: number) => {
      closeFullscreen();
      setActiveIndex((prev) => Math.min(Math.max(prev + delta, 0), projects.length - 1));
    },
    [projects.length, closeFullscreen],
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

  const handleLiveReady = useCallback(() => {
    setLiveReady(true);
  }, []);

  if (!activeProject) return null;
  const activeDisplayTitle =
    locale === 'en' && activeProject.titleEn ? activeProject.titleEn : activeProject.title;

  return (
    <section
      id="studio-3d"
      className={`studio-section ${isFullscreen ? 'is-stage-fullscreen' : ''}`}
      aria-label="3D Workstation Showcase"
    >
      {isFullscreen && (
        <div
          className="stage-3d-backdrop"
          onClick={closeFullscreen}
          aria-hidden="true"
        />
      )}

      <div className="container">
        <div className="studio-header">
          <div>
            <p className="eyebrow">
              <span className="live-pulse-dot" aria-hidden="true" />
              {locale === 'es' ? 'Estudio 3D Interactivo · UI/UX Real en Vivo' : 'Interactive 3D Studio · Live Real UI/UX'}
            </p>
            <h2 className="section-title">
              {locale === 'es'
                ? 'Demos de proyectos realizados por mí'
                : 'Live demos of my projects'}
            </h2>
          </div>

          <div className="wheel-hint-pill">
            <Mouse size={15} style={{ color: 'var(--accent-emerald)' }} />
            <span>
              {locale === 'es'
                ? 'Flechas, swipe o Shift+rueda para cambiar de PC · Clic para abrir en vivo'
                : 'Arrows, swipe or Shift+wheel to cycle PCs · Click to launch live'}
            </span>
          </div>
        </div>
      </div>

      {/* 3D Cover-Flow Viewport */}
      <div
        ref={stageRef}
        className={`stage-3d-viewport ${isFullscreen ? 'is-stage-fullscreen' : ''}`}
        data-cursor={isFullscreen ? undefined : 'reticle'}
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
            const isLiveMounted = isExpandedNow && mountedProjectId === project.id;
            const hw = getProjectHardware(project);
            const previewSrc =
              theme === 'dark' && project.preview.dark ? project.preview.dark : project.preview.light;
            const displayTitle = locale === 'en' && project.titleEn ? project.titleEn : project.title;

            const translateX = offset * 485;
            const scale = isCenter ? 1 : Math.abs(offset) === 1 ? 0.76 : 0.58;
            const opacity = isCenter ? 1 : Math.abs(offset) === 1 ? 0.65 : 0.26;
            const zIndex = 20 - Math.abs(offset) * 5;
            const slotTransform = isCenter
              ? `perspective(1500px) translateX(0px) rotateY(var(--ry, 0deg)) rotateX(var(--rx, 0deg)) scale(1)`
              : `perspective(1500px) translateX(${translateX}px) rotateY(${offset > 0 ? -34 : 34}deg) scale(${scale})`;

            const urlBarText = project.liveUrl ?? `ssh://extefano@${project.slug}.local`;

            return (
              <div
                key={project.id}
                ref={isCenter ? centerSlotRef : undefined}
                role={!isCenter ? 'button' : undefined}
                tabIndex={!isCenter ? 0 : undefined}
                aria-label={
                  !isCenter
                    ? locale === 'es'
                      ? `Enfocar ${displayTitle}`
                      : `Focus ${displayTitle}`
                    : undefined
                }
                className={`stage-3d-slot chassis-${hw.chassis} ${!isCenter ? 'is-neighbor' : ''} ${isExpandedNow ? 'is-fullscreen' : ''}`}
                data-cursor={!isCenter ? 'pill' : undefined}
                data-cursor-label={!isCenter ? (locale === 'es' ? 'Enfocar' : 'Focus') : undefined}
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
                    closeFullscreen();
                    setActiveIndex(idx);
                  }
                }}
                onKeyDown={(e) => {
                  if (!isCenter && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault();
                    closeFullscreen();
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
                      {isCenter ? (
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
                              closeFullscreen();
                            }}
                          />
                          <button
                            type="button"
                            className="tl-btn tl-yellow"
                            aria-label={
                              isExpandedNow
                                ? locale === 'es'
                                  ? 'Minimizar pantalla completa'
                                  : 'Minimize fullscreen'
                                : locale === 'es'
                                  ? 'Abrir ficha técnica'
                                  : 'Open project info'
                            }
                            onClick={(e) => {
                              e.stopPropagation();
                              if (isExpandedNow) {
                                closeFullscreen();
                              } else {
                                onExpandLiveLab(project);
                              }
                            }}
                          />
                          <button
                            type="button"
                            className="tl-btn tl-green"
                            aria-label={locale === 'es' ? 'Alternar pantalla completa' : 'Toggle fullscreen'}
                            onClick={(e) => {
                              e.stopPropagation();
                              if (isExpandedNow) {
                                closeFullscreen();
                              } else {
                                openFullscreen(project);
                              }
                            }}
                          />
                        </span>
                      ) : (
                        <span className="traffic-lights" aria-hidden="true">
                          <span className="tl-dot tl-red" />
                          <span className="tl-dot tl-yellow" />
                          <span className="tl-dot tl-green" />
                        </span>
                      )}

                      <span className="screen-url-pill">{urlBarText}</span>

                      {isCenter && (
                        <div style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}>
                          {isExpandedNow && project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="btn btn-ghost btn-sm"
                              style={{ minHeight: 28, padding: '0 8px', fontSize: '0.7rem' }}
                              onClick={(e) => e.stopPropagation()}
                            >
                              <ExternalLink size={11} />
                              {locale === 'es' ? 'Nueva pestaña' : 'New tab'}
                            </a>
                          )}
                          <button
                            type="button"
                            className={`btn btn-sm ${isExpandedNow ? 'btn-primary' : 'btn-ghost'}`}
                            style={{ minHeight: 28, padding: '0 10px', fontSize: '0.7rem' }}
                            onClick={(e) => {
                              e.stopPropagation();
                              if (isExpandedNow) {
                                closeFullscreen();
                              } else {
                                openFullscreen(project);
                              }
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
                              style={{ minHeight: 28, padding: '0 8px', fontSize: '0.68rem' }}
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

                    {/* Unified Screen Morph Stage: crisp real preview underlay + seamless live cross-fade */}
                    <div className="screen-morph-stage">
                      <div className={`screen-preview-layer ${isLiveMounted && liveReady ? 'is-hidden' : ''}`}>
                        <img
                          src={previewSrc}
                          alt={
                            locale === 'es'
                              ? `Vista previa de ${displayTitle}`
                              : `Preview of ${displayTitle}`
                          }
                          width={1280}
                          height={720}
                          className="screen-preview-img"
                          loading={isCenter ? 'eager' : 'lazy'}
                          decoding="async"
                          draggable={false}
                        />
                      </div>

                      {!isExpandedNow && isCenter && (
                        <div
                          className="screen-interact-overlay"
                          data-cursor="pill"
                          data-cursor-label={locale === 'es' ? 'Ver demo' : 'View demo'}
                          role="button"
                          tabIndex={0}
                          aria-label={
                            locale === 'es'
                              ? `Abrir ${displayTitle} en vivo`
                              : `Launch ${displayTitle} live`
                          }
                          onClick={(e) => {
                            e.stopPropagation();
                            openFullscreen(project);
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              openFullscreen(project);
                            }
                          }}
                        >
                          <span className="screen-zoom-badge">
                            <Play size={11} style={{ color: 'var(--accent-emerald)', fill: 'var(--accent-emerald)' }} />
                            {locale === 'es' ? 'Abrir en vivo' : 'Launch live'}
                          </span>
                        </div>
                      )}

                      {isLiveMounted && (
                        <>
                          {!liveReady && (
                            <div className="screen-connecting-pill" aria-live="polite">
                              <Loader2 size={12} className="screen-spin-icon" />
                              <span>
                                {locale === 'es' ? 'Conectando demo en vivo...' : 'Connecting live demo...'}
                              </span>
                            </div>
                          )}
                          <div className={`screen-live-layer ${liveReady ? 'is-ready' : ''}`}>
                            <ProjectDemo
                              project={project}
                              locale={locale}
                              variant="screen"
                              expanded
                              onReady={handleLiveReady}
                            />
                          </div>
                        </>
                      )}
                    </div>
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
            <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--ink-primary)' }}>
              {activeDisplayTitle.split(/[—|]/)[0]?.trim()}{' '}
              <span className="mono tabular" style={{ color: 'var(--ink-muted)', fontWeight: 500 }}>
                ({String(safeIndex + 1).padStart(2, '0')}/{String(projects.length).padStart(2, '0')})
              </span>
            </div>
            <div
              className="dock-dots"
              role="tablist"
              aria-label={locale === 'es' ? 'Seleccionar estación 3D' : 'Select 3D workstation'}
            >
              {projects.map((p, i) => {
                const dotTitle = locale === 'en' && p.titleEn ? p.titleEn : p.title;
                return (
                  <button
                    key={p.id}
                    type="button"
                    role="tab"
                    aria-selected={i === safeIndex}
                    aria-label={dotTitle}
                    className={`dock-dot ${i === safeIndex ? 'active' : ''}`}
                    onClick={() => {
                      closeFullscreen();
                      setActiveIndex(i);
                    }}
                  />
                );
              })}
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
