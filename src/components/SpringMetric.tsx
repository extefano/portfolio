'use client';

import { useEffect, useRef, useState } from 'react';
import { formatMetricValue, parseMetricNumber, stepSpring } from '@/lib/motion';

interface SpringMetricProps {
  value: string;
  className?: string;
}

/**
 * Renderiza el valor final en HTML (seguro para SSR/no-JS) y al entrar al viewport
 * anima la parte numérica con física spring amortiguada (estilo aerimusic.app).
 */
export function SpringMetric({ value, className }: SpringMetricProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const parsed = parseMetricNumber(value);
  const [display, setDisplay] = useState<string>(value);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    setDisplay(value);
    hasAnimatedRef.current = false;
  }, [value]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !parsed || hasAnimatedRef.current) return;
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (parsed.target === 0) return;

    let rafId = 0;
    const startSpring = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;
      let state = { value: 0, velocity: 0 };
      let last = performance.now();
      const tick = (now: number) => {
        const dt = (now - last) / 1000;
        last = now;
        state = stepSpring(state, { stiffness: 110, damping: 20, target: parsed.target }, dt);
        setDisplay(formatMetricValue(parsed, state.value));
        if (Math.abs(state.value - parsed.target) > 0.02 || Math.abs(state.velocity) > 0.02) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          setDisplay(value);
        }
      };
      rafId = window.requestAnimationFrame(tick);
    };

    if (!('IntersectionObserver' in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startSpring();
          observer.disconnect();
        }
      },
      { threshold: 0.5 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [parsed, value]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
