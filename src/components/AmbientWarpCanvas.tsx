'use client';

import { useEffect, useRef } from 'react';

const VERTEX_SHADER = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';

const FRAGMENT_SHADER = `precision mediump float;
uniform vec2 u_res;
uniform float u_t;
float wave(vec2 uv, float s, float ph) {
  return 0.5 + 0.5 * sin(uv.x * s + u_t * 0.32 + ph + 0.45 * cos(uv.y * (s * 0.85) - u_t * 0.26 + ph));
}
void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  vec2 q = uv - 0.5;
  q += 0.14 * vec2(sin(uv.y * 3.8 + u_t * 0.4), cos(uv.x * 3.2 - u_t * 0.35));
  float w1 = wave(q + 0.5, 4.2, 0.0);
  float w2 = wave(q * 1.3 + 0.5, 3.6, 2.1);
  vec3 base = vec3(0.020, 0.165, 0.130);
  vec3 emerald = vec3(0.063, 0.725, 0.506);
  vec3 teal = vec3(0.059, 0.463, 0.431);
  vec3 watermelon = vec3(0.882, 0.286, 0.408);
  vec3 col = mix(base, teal, w1 * 0.42);
  col = mix(col, emerald, smoothstep(0.35, 0.95, w2) * 0.28);
  float roseGlow = smoothstep(0.75, 0.0, length(uv - vec2(0.14, 0.18))) * (0.65 + 0.35 * sin(u_t * 0.45));
  col = mix(col, watermelon, roseGlow * 0.22);
  gl_FragColor = vec4(col, 1.0);
}`;

/**
 * Fondo shader estilo Kawarp (port ligero inspirado en ytm-rs / aerimusic.app):
 * renderiza al 18% de resolución a máx. 30 fps (el upscale bilineal genera el blur),
 * se pausa fuera del viewport o con pestaña oculta y se desactiva con reduced-motion.
 */
export function AmbientWarpCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const gl = canvas.getContext('webgl', {
      antialias: false,
      alpha: false,
      preserveDrawingBuffer: false,
      powerPreference: 'low-power',
    });
    if (!gl) return;

    const compile = (type: number, source: string): WebGLShader | null => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }

    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const posLoc = gl.getAttribLocation(program, 'p');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, 'u_res');
    const uT = gl.getUniformLocation(program, 'u_t');

    const SCALE = 0.18;
    const t0 = performance.now();
    let rafId = 0;
    let lastDraw = 0;
    let visible = false;
    let disposed = false;

    const draw = (now: number) => {
      if (disposed) return;
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uT, (now - t0) / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(32, Math.round(rect.width * SCALE));
      canvas.height = Math.max(32, Math.round(rect.height * SCALE));
      gl.viewport(0, 0, canvas.width, canvas.height);
      draw(performance.now());
    };

    const loop = (now: number) => {
      rafId = 0;
      if (disposed || !visible || document.hidden) return;
      if (now - lastDraw >= 1000 / 30) {
        draw(now);
        lastDraw = now;
      }
      rafId = window.requestAnimationFrame(loop);
    };

    const kick = () => {
      if (!disposed && visible && !document.hidden && rafId === 0) {
        rafId = window.requestAnimationFrame(loop);
      }
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    const io = new IntersectionObserver(
      (entries) => {
        visible = Boolean(entries[0]?.isIntersecting);
        if (visible) {
          canvas.classList.add('is-ready');
          kick();
        }
      },
      { threshold: 0.05 },
    );
    io.observe(canvas);

    const onVisibility = () => kick();
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      disposed = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return <canvas ref={canvasRef} className="contact-warp-canvas" aria-hidden="true" />;
}
