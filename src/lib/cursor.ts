export type CursorVariant = 'ring' | 'reticle' | 'pill' | 'spotlight' | 'hidden';

export interface CursorResolution {
  variant: CursorVariant;
  label: string;
  isInteractive: boolean;
  isMagnetic: boolean;
}

export interface RectLike {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface MagneticOffset {
  x: number;
  y: number;
}

export interface CardTilt {
  rx: number;
  ry: number;
  mxPct: number;
  myPct: number;
}

export interface CursorResolveInput {
  explicitVariant?: string | null;
  explicitLabel?: string | null;
  isNativeInput?: boolean;
  isIframe?: boolean;
  isInteractive?: boolean;
  isCard?: boolean;
}

const VALID_VARIANTS: ReadonlySet<string> = new Set<CursorVariant>([
  'ring',
  'reticle',
  'pill',
  'spotlight',
  'hidden',
]);

export function clamp(value: number, min: number, max: number): number {
  if (value < min) return min;
  if (value > max) return max;
  return value;
}

export function lerp(current: number, target: number, factor: number): number {
  return current + (target - current) * factor;
}

export function computeMagneticOffset(
  cursorX: number,
  cursorY: number,
  rect: RectLike,
  strength = 0.24,
  maxPx = 8,
): MagneticOffset {
  if (rect.width <= 0 || rect.height <= 0) {
    return { x: 0, y: 0 };
  }
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const dx = (cursorX - centerX) * strength;
  const dy = (cursorY - centerY) * strength;
  return {
    x: Number(clamp(dx, -maxPx, maxPx).toFixed(2)),
    y: Number(clamp(dy, -maxPx, maxPx).toFixed(2)),
  };
}

export function computeCardTilt(
  cursorX: number,
  cursorY: number,
  rect: RectLike,
  maxDeg = 2.2,
): CardTilt {
  if (rect.width <= 0 || rect.height <= 0) {
    return { rx: 0, ry: 0, mxPct: 50, myPct: 50 };
  }
  const nx = clamp((cursorX - rect.left) / rect.width, 0, 1);
  const ny = clamp((cursorY - rect.top) / rect.height, 0, 1);
  const rx = Number(((0.5 - ny) * maxDeg * 2).toFixed(2));
  const ry = Number(((nx - 0.5) * maxDeg * 2).toFixed(2));
  return {
    rx,
    ry,
    mxPct: Number((nx * 100).toFixed(1)),
    myPct: Number((ny * 100).toFixed(1)),
  };
}

export function formatReticleCoords(x: number, y: number): string {
  const rx = Math.round(x);
  const ry = Math.round(y);
  return `[ X: ${rx}, Y: ${ry} ]`;
}

export function resolveCursorFromAttributes(input: CursorResolveInput): CursorResolution {
  if (input.isNativeInput || input.isIframe) {
    return { variant: 'hidden', label: '', isInteractive: false, isMagnetic: false };
  }

  const normalized = input.explicitVariant?.trim().toLowerCase() ?? '';
  if (normalized && VALID_VARIANTS.has(normalized)) {
    const variant = normalized as CursorVariant;
    if (variant === 'pill') {
      return {
        variant: 'pill',
        label: input.explicitLabel?.trim() || 'Abrir',
        isInteractive: true,
        isMagnetic: false,
      };
    }
    if (variant === 'reticle') {
      return {
        variant: 'reticle',
        label: input.explicitLabel?.trim() || '',
        isInteractive: false,
        isMagnetic: false,
      };
    }
    if (variant === 'spotlight') {
      return {
        variant: 'spotlight',
        label: '',
        isInteractive: Boolean(input.isInteractive),
        isMagnetic: Boolean(input.isInteractive),
      };
    }
    if (variant === 'hidden') {
      return { variant: 'hidden', label: '', isInteractive: false, isMagnetic: false };
    }
  }

  if (input.isInteractive) {
    return {
      variant: 'ring',
      label: '',
      isInteractive: true,
      isMagnetic: true,
    };
  }

  if (input.isCard) {
    return {
      variant: 'spotlight',
      label: '',
      isInteractive: false,
      isMagnetic: false,
    };
  }

  return {
    variant: 'ring',
    label: '',
    isInteractive: false,
    isMagnetic: false,
  };
}
