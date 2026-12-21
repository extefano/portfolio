export interface SpringState {
  value: number;
  velocity: number;
}

export interface SpringConfig {
  stiffness: number;
  damping: number;
  target: number;
}

export interface ParsedMetric {
  prefix: string;
  target: number;
  decimals: number;
  suffix: string;
}

/**
 * Avanza un resorte amortiguado un paso dt (segundos), acotado para evitar
 * saltos si la pestaña pierde foco. Inspirado en el ticker de aerimusic.app.
 */
export function stepSpring(
  state: SpringState,
  config: SpringConfig,
  dtSeconds: number,
): SpringState {
  const dt = Math.min(0.032, Math.max(0, dtSeconds));
  const accel = -config.stiffness * (state.value - config.target) - config.damping * state.velocity;
  const velocity = state.velocity + accel * dt;
  const value = state.value + velocity * dt;
  return { value, velocity };
}

/**
 * Calcula el ángulo en grados (0° arriba, sentido horario) desde el centro de
 * un elemento hacia el puntero, normalizando la transición angular más corta
 * para que el borde luminoso (glowing-effect) no salte al cruzar ±180°.
 */
export function computeGlowAngle(
  currentAngle: number,
  pointerX: number,
  pointerY: number,
  rect: Pick<DOMRect, 'left' | 'top' | 'width' | 'height'>,
  smoothing = 0.16,
): number {
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const target = (180 * Math.atan2(pointerY - cy, pointerX - cx)) / Math.PI + 90;
  const diff = ((target - currentAngle + 540) % 360) - 180;
  return currentAngle + diff * smoothing;
}

/**
 * Retraso escalonado inspirado en arrive.rs (ytm-rs): topea en maxSeq para que
 * listas extensas no sigan entrando indefinidamente.
 */
export function computeArriveDelayMs(index: number, stepMs = 55, maxSeq = 8): number {
  const clampedIndex = Math.max(0, Math.min(index, maxSeq));
  return clampedIndex * stepMs;
}

/**
 * Extrae el primer valor numérico de una métrica corta (ej: "1.55M+", "0",
 * "8 en <60s") para animarlo con resorte sin perder prefijos ni sufijos.
 * Devuelve null para valores puramente textuales ("Zero any", "Headless JSON").
 */
export function parseMetricNumber(raw: string): ParsedMetric | null {
  const match = raw.match(/^([^0-9-]*)(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  const prefix = match[1] ?? '';
  const numStr = match[2] ?? '';
  const suffix = match[3] ?? '';
  if (!numStr) return null;
  // Evita animar años aislados o strings con formato compuesto tipo "15/02" o "24/7"
  if (raw.includes('/') || raw.includes(':')) return null;
  const target = Number.parseFloat(numStr);
  if (!Number.isFinite(target)) return null;
  const dotIdx = numStr.indexOf('.');
  const decimals = dotIdx >= 0 ? numStr.length - dotIdx - 1 : 0;
  return { prefix, target, decimals, suffix };
}

/**
 * Formatea el valor animado respetando exactamente los decimales, prefijo y sufijo.
 */
export function formatMetricValue(parsed: ParsedMetric, current: number): string {
  const safe = Math.max(0, current);
  const formatted = parsed.decimals > 0 ? safe.toFixed(parsed.decimals) : String(Math.round(safe));
  return `${parsed.prefix}${formatted}${parsed.suffix}`;
}
