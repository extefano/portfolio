'use client';

import Link from 'next/link';
import { ArrowLeft, RotateCcw } from 'lucide-react';

interface ErrorPageProps {
  reset: () => void;
}

export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <main className="system-state-shell">
      <div className="surface-card system-state-card" role="alert">
        <span className="tag tag-amber mono">Error en cliente</span>
        <h1 className="system-state-title">Algo salió mal al cargar esta vista</h1>
        <p className="system-state-copy">
          Ocurrió un error inesperado al renderizar la página. Podés reintentar o volver al inicio del portafolio.
        </p>
        <div className="system-state-actions">
          <button type="button" className="btn btn-primary" onClick={reset}>
            <RotateCcw size={15} />
            Reintentar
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
