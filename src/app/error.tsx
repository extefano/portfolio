'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, RotateCcw } from 'lucide-react';

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

const CHUNK_RELOAD_KEY = 'ez-chunk-reload-path';

function isStaleChunkError(error: Error | undefined): boolean {
  if (!error) return false;
  const text = `${error.name} ${error.message}`.toLowerCase();
  return (
    text.includes('chunkloaderror') ||
    text.includes('loading chunk') ||
    text.includes('css_chunk_load_failed') ||
    text.includes('failed to fetch dynamically imported module') ||
    text.includes('importing a module script failed')
  );
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  const staleChunk = isStaleChunkError(error);

  useEffect(() => {
    if (!staleChunk) return;
    try {
      const currentPath = window.location.pathname;
      if (window.sessionStorage.getItem(CHUNK_RELOAD_KEY) !== currentPath) {
        window.sessionStorage.setItem(CHUNK_RELOAD_KEY, currentPath);
        window.location.reload();
      }
    } catch {
      // sessionStorage no disponible (modo privado estricto): dejamos el botón manual.
    }
  }, [staleChunk]);

  const handleRetry = () => {
    if (staleChunk) {
      window.location.reload();
      return;
    }
    reset();
  };

  return (
    <main className="system-state-shell">
      <div className="surface-card system-state-card" role="alert">
        <span className="tag tag-amber mono">Error en cliente</span>
        <h1 className="system-state-title">
          {staleChunk ? 'Se publicó una nueva versión del sitio' : 'Algo salió mal al cargar esta vista'}
        </h1>
        <p className="system-state-copy">
          {staleChunk
            ? 'Tu navegador tenía una versión anterior en caché. Recargá la página para traer los archivos actualizados.'
            : 'Ocurrió un error inesperado al renderizar la página. Podés reintentar o volver al inicio del portafolio.'}
        </p>
        <div className="system-state-actions">
          <button type="button" className="btn btn-primary" onClick={handleRetry}>
            <RotateCcw size={15} />
            {staleChunk ? 'Recargar página' : 'Reintentar'}
          </button>
          <Link href="/" className="btn btn-secondary">
            <ArrowLeft size={15} />
            Ir al inicio
          </Link>
        </div>
      </div>
    </main>
  );
}
