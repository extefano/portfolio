'use client';

import { useEffect, useRef } from 'react';
import {
  computeCardTilt,
  computeMagneticOffset,
  formatReticleCoords,
  lerp,
  resolveCursorFromAttributes,
  type CursorVariant,
} from '@/lib/cursor';

import { computeGlowAngle } from '@/lib/motion';

const INTERACTIVE_SELECTOR = [
  'a[href]',
  'button:not(:disabled)',
  'summary',
  '[role="button"]',
  '.btn',
  '.lens-pill',
  '.gate-step',
  '.nav-links a',
  '.brand-mark',
  '.tl-btn',
].join(', ');

const MAGNETIC_SELECTOR = [
  '.btn',
  '.nav-links a',
  '.brand-mark',
  '.lens-pill',
  '.wheel-hint-pill',
  '[data-magnetic="true"]',
].join(', ');

const DARK_SURFACE_SELECTOR = '[data-cursor-theme="dark"], .gate-terminal, .contact-highlight-card';

const SURFACE_CARD_SELECTOR = [
  '.linkedin-card',
  '.project-card',
  '.surface-card',
  '.profile-card-clean',
  '.hero-arch-card',
  '.timeline-item',
  '.gate-terminal',
  '.metric-box',
  '.sim-panel',
  '.interactive-surface',
].join(', ');

const NATIVE_INPUT_SELECTOR = 'input, textarea, select, [contenteditable="true"]';

function isElement(node: EventTarget | null): node is HTMLElement {
  return node instanceof HTMLElement;
}

export function CustomCursorSystem() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const reticleRef = useRef<HTMLDivElement | null>(null);
  const reticleCoordsRef = useRef<HTMLSpanElement | null>(null);
  const pillRef = useRef<HTMLDivElement | null>(null);
  const pillLabelRef = useRef<HTMLSpanElement | null>(null);
  const spotlightRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const finePointerMq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointerMq.matches || reducedMotionMq.matches) return;

    const root = rootRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const reticle = reticleRef.current;
    const reticleCoords = reticleCoordsRef.current;
    const pill = pillRef.current;
    const pillLabel = pillLabelRef.current;
    const spotlight = spotlightRef.current;
    if (!root || !dot || !ring || !reticle || !reticleCoords || !pill || !pillLabel || !spotlight) {
      return;
    }

    let isVisible = false;
    let isPressed = false;
    let activeVariant: CursorVariant = 'ring';
    let activeIsInteractive = false;
    let activeIsDarkSurface = false;
    let activeLabel = '';

    let targetX = -100;
    let targetY = -100;
    let smoothX = -100;
    let smoothY = -100;
    let reticleAngle = 0;

    let activeMagneticEl: HTMLElement | null = null;
    let activeSurfaceEl: HTMLElement | null = null;
    let activeReticleContainer: HTMLElement | null = null;
    let activeGlowAngle = 0;
    let rafId: number | null = null;

    const resetMagnetic = () => {
      if (!activeMagneticEl) return;
      activeMagneticEl.style.removeProperty('--mag-x');
      activeMagneticEl.style.removeProperty('--mag-y');
      activeMagneticEl.removeAttribute('data-magnetic-active');
      activeMagneticEl = null;
    };

    const resetSurface = () => {
      if (!activeSurfaceEl) return;
      activeSurfaceEl.style.setProperty('--card-rx', '0deg');
      activeSurfaceEl.style.setProperty('--card-ry', '0deg');
      activeSurfaceEl.removeAttribute('data-surface-hover');
      activeSurfaceEl = null;
    };

    const syncRootState = () => {
      root.dataset.visible = isVisible ? 'true' : 'false';
      root.dataset.variant = activeVariant;
      root.dataset.interactive = activeIsInteractive ? 'true' : 'false';
      root.dataset.pressed = isPressed ? 'true' : 'false';
      root.dataset.surface = activeIsDarkSurface ? 'dark' : 'light';
    };

    // Posiciona TODAS las capas (incluidas las ocultas). El tooltip pill y el
    // retículo usan las coordenadas exactas del puntero para aparecer siempre
    // directo bajo el cursor, sin recorrido ni salto desde la esquina.
    const applyPositions = () => {
      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      ring.style.transform = `translate3d(${smoothX}px, ${smoothY}px, 0)`;
      reticle.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      reticle.style.setProperty('--reticle-rot', `${reticleAngle.toFixed(1)}deg`);
      pill.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      spotlight.style.transform = `translate3d(${smoothX}px, ${smoothY}px, 0)`;

      // Evita que la etiqueta pill se recorte contra el borde derecho del viewport.
      const flipLeft = targetX > window.innerWidth - 150;
      pill.dataset.flip = flipLeft ? 'true' : 'false';

      if (activeVariant === 'reticle') {
        if (activeReticleContainer) {
          const rect = activeReticleContainer.getBoundingClientRect();
          reticleCoords.textContent = formatReticleCoords(targetX - rect.left, targetY - rect.top);
        } else {
          reticleCoords.textContent = formatReticleCoords(targetX, targetY);
        }
      }
    };

    const inspectTarget = (target: EventTarget | null, clientX: number, clientY: number) => {
      const previousVariant = activeVariant;

      if (!isElement(target)) {
        resetMagnetic();
        resetSurface();
        activeReticleContainer = null;
        activeVariant = 'ring';
        activeIsInteractive = false;
        activeIsDarkSurface = false;
        if (previousVariant !== activeVariant) {
          smoothX = targetX;
          smoothY = targetY;
          reticleAngle = 0;
          applyPositions();
        }
        syncRootState();
        return;
      }

      const isNativeInput = Boolean(target.closest(NATIVE_INPUT_SELECTOR));
      const isIframe = target.tagName === 'IFRAME' || Boolean(target.closest('iframe'));
      const explicitEl = target.closest<HTMLElement>('[data-cursor]');
      const interactiveEl = target.closest<HTMLElement>(INTERACTIVE_SELECTOR);
      const magneticEl = target.closest<HTMLElement>(MAGNETIC_SELECTOR);
      const surfaceEl = target.closest<HTMLElement>(SURFACE_CARD_SELECTOR);
      activeIsDarkSurface = Boolean(target.closest(DARK_SURFACE_SELECTOR));

      // Priority: if user hovers a specific button/link inside a spotlight/reticle zone,
      // allow explicit button data-cursor (e.g. pill) or magnetic ring to take precedence
      let explicitVariant: string | null = explicitEl?.dataset.cursor ?? null;
      let explicitLabel: string | null = explicitEl?.dataset.cursorLabel ?? null;

      if (interactiveEl && explicitEl && !interactiveEl.contains(explicitEl) && explicitEl.contains(interactiveEl)) {
        const interactiveExplicit = interactiveEl.dataset.cursor;
        if (interactiveExplicit) {
          explicitVariant = interactiveExplicit;
          explicitLabel = interactiveEl.dataset.cursorLabel ?? explicitLabel;
        } else if (explicitVariant === 'spotlight' || explicitVariant === 'reticle') {
          explicitVariant = null;
        }
      }

      const resolution = resolveCursorFromAttributes({
        explicitVariant,
        explicitLabel,
        isNativeInput,
        isIframe,
        isInteractive: Boolean(interactiveEl),
        isCard: Boolean(surfaceEl),
      });

      activeVariant = resolution.variant;
      activeIsInteractive = resolution.isInteractive;
      activeReticleContainer =
        activeVariant === 'reticle' ? (explicitEl ?? target.closest<HTMLElement>('#studio-3d')) : null;

      if (resolution.variant === 'pill' && resolution.label !== activeLabel) {
        activeLabel = resolution.label;
        pillLabel.textContent = activeLabel;
      }

      // Al cambiar de variante, encajamos la posición suavizada en el puntero
      // real para que la nueva capa aparezca exactamente donde está el mouse.
      if (previousVariant !== activeVariant) {
        smoothX = targetX;
        smoothY = targetY;
        reticleAngle = 0;
        applyPositions();
      }

      // Magnetic pull on interactive controls
      if (resolution.isMagnetic && magneticEl && !isNativeInput && !isIframe) {
        if (activeMagneticEl && activeMagneticEl !== magneticEl) {
          resetMagnetic();
        }
        activeMagneticEl = magneticEl;
        const rect = magneticEl.getBoundingClientRect();
        const offset = computeMagneticOffset(clientX, clientY, rect, 0.22, 6);
        magneticEl.style.setProperty('--mag-x', `${offset.x}px`);
        magneticEl.style.setProperty('--mag-y', `${offset.y}px`);
        magneticEl.setAttribute('data-magnetic-active', 'true');
      } else {
        resetMagnetic();
      }

      // Surface elevation + ambient spotlight + micro-tilt + glowing-effect border angle
      if (surfaceEl && !isIframe) {
        if (activeSurfaceEl && activeSurfaceEl !== surfaceEl) {
          activeSurfaceEl.style.setProperty('--glow-active', '0');
          resetSurface();
          activeGlowAngle = 0;
        }
        activeSurfaceEl = surfaceEl;
        const rect = surfaceEl.getBoundingClientRect();
        const tilt = computeCardTilt(clientX, clientY, rect, 2.0);
        activeGlowAngle = computeGlowAngle(activeGlowAngle, clientX, clientY, rect, 0.22);
        surfaceEl.style.setProperty('--card-rx', `${tilt.rx}deg`);
        surfaceEl.style.setProperty('--card-ry', `${tilt.ry}deg`);
        surfaceEl.style.setProperty('--mx', `${tilt.mxPct}%`);
        surfaceEl.style.setProperty('--my', `${tilt.myPct}%`);
        surfaceEl.style.setProperty('--mx-px', `${Math.round(clientX - rect.left)}px`);
        surfaceEl.style.setProperty('--my-px', `${Math.round(clientY - rect.top)}px`);
        surfaceEl.style.setProperty('--glow-angle', activeGlowAngle.toFixed(2));
        surfaceEl.style.setProperty('--glow-active', '1');
        surfaceEl.setAttribute('data-surface-hover', 'true');
      } else {
        if (activeSurfaceEl) {
          activeSurfaceEl.style.setProperty('--glow-active', '0');
        }
        resetSurface();
      }

      syncRootState();
    };

    const tick = () => {
      const dx = targetX - smoothX;
      const dy = targetY - smoothY;
      smoothX = lerp(smoothX, targetX, 0.34);
      smoothY = lerp(smoothY, targetY, 0.34);

      // Subtle velocity-driven reticle tilt for precision feel
      const targetAngle = Math.max(-10, Math.min(10, dx * 0.25));
      reticleAngle = lerp(reticleAngle, targetAngle, 0.2);

      applyPositions();

      if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1 || Math.abs(reticleAngle) > 0.08) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        smoothX = targetX;
        smoothY = targetY;
        reticleAngle = 0;
        applyPositions();
        rafId = null;
      }
    };

    const scheduleTick = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    // Inicializamos fuera de pantalla antes del primer movimiento real.
    applyPositions();

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') {
        document.documentElement.classList.remove('has-custom-cursor');
        isVisible = false;
        syncRootState();
        return;
      }

      targetX = e.clientX;
      targetY = e.clientY;

      if (!isVisible) {
        smoothX = targetX;
        smoothY = targetY;
        isVisible = true;
        document.documentElement.classList.add('has-custom-cursor');
      }

      applyPositions();
      inspectTarget(e.target, e.clientX, e.clientY);
      scheduleTick();
    };

    const handleScroll = () => {
      if (!isVisible || targetX < 0 || targetY < 0) return;
      smoothX = targetX;
      smoothY = targetY;
      reticleAngle = 0;
      applyPositions();
      inspectTarget(document.elementFromPoint(targetX, targetY), targetX, targetY);
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      targetX = e.clientX;
      targetY = e.clientY;
      smoothX = targetX;
      smoothY = targetY;
      isPressed = true;
      applyPositions();
      syncRootState();
    };

    const handlePointerUp = () => {
      isPressed = false;
      syncRootState();
      if (isVisible) {
        window.requestAnimationFrame(() => {
          const el = document.elementFromPoint(targetX, targetY);
          inspectTarget(el, targetX, targetY);
        });
      }
    };

    const handlePointerLeave = () => {
      isVisible = false;
      isPressed = false;
      resetMagnetic();
      if (activeSurfaceEl) activeSurfaceEl.style.setProperty('--glow-active', '0');
      resetSurface();
      syncRootState();
    };

    const handleWindowBlur = () => {
      isVisible = false;
      isPressed = false;
      resetMagnetic();
      if (activeSurfaceEl) activeSurfaceEl.style.setProperty('--glow-active', '0');
      resetSurface();
      syncRootState();
    };

    const handleMediaChange = () => {
      if (!finePointerMq.matches || reducedMotionMq.matches) {
        document.documentElement.classList.remove('has-custom-cursor');
        isVisible = false;
        resetMagnetic();
        if (activeSurfaceEl) activeSurfaceEl.style.setProperty('--glow-active', '0');
        resetSurface();
        syncRootState();
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    window.addEventListener('pointercancel', handlePointerUp, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.documentElement.addEventListener('mouseleave', handlePointerLeave);
    window.addEventListener('blur', handleWindowBlur);
    finePointerMq.addEventListener('change', handleMediaChange);
    reducedMotionMq.addEventListener('change', handleMediaChange);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
      window.removeEventListener('scroll', handleScroll);
      document.documentElement.removeEventListener('mouseleave', handlePointerLeave);
      window.removeEventListener('blur', handleWindowBlur);
      finePointerMq.removeEventListener('change', handleMediaChange);
      reducedMotionMq.removeEventListener('change', handleMediaChange);
      document.documentElement.classList.remove('has-custom-cursor');
      resetMagnetic();
      if (activeSurfaceEl) activeSurfaceEl.style.setProperty('--glow-active', '0');
      resetSurface();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="ez-cursor-root no-print"
      aria-hidden="true"
      data-visible="false"
      data-variant="ring"
      data-interactive="false"
      data-pressed="false"
    >
      {/* 01 / Magnetic Ring + Crisp Center Dot */}
      <div ref={dotRef} className="ez-cursor-dot">
        <span className="ez-cursor-dot-visual" />
      </div>
      <div ref={ringRef} className="ez-cursor-ring">
        <span className="ez-cursor-ring-visual" />
      </div>

      {/* 02 / Precision Reticle for 3D Studio & Canvas */}
      <div ref={reticleRef} className="ez-cursor-reticle">
        <div className="ez-cursor-reticle-visual">
          <span className="ez-reticle-cross-h" />
          <span className="ez-reticle-cross-v" />
          <span className="ez-reticle-ticks-h" />
          <span className="ez-reticle-ticks-v" />
          <span className="ez-reticle-center" />
          <span ref={reticleCoordsRef} className="ez-reticle-coords mono tabular">
            [ X: 0, Y: 0 ]
          </span>
        </div>
      </div>

      {/* 03 / Contextual Pill Badge ("Ver demo ↗" / "Abrir ↗") */}
      <div ref={pillRef} className="ez-cursor-pill" data-flip="false">
        <div className="ez-cursor-pill-visual">
          <span ref={pillLabelRef} className="ez-cursor-pill-label">
            Ver demo
          </span>
          <span className="ez-cursor-pill-arrow" aria-hidden="true">
            ↗
          </span>
        </div>
      </div>

      {/* 04 / Glassmorphic Spotlight Glow */}
      <div ref={spotlightRef} className="ez-cursor-spotlight">
        <span className="ez-cursor-spotlight-visual" />
      </div>
    </div>
  );
}
