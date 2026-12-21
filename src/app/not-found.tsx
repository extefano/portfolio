import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="system-state-shell">
      <div className="surface-card system-state-card">
        <span className="tag tag-watermelon mono">HTTP 404</span>
        <h1 className="system-state-title">Página no encontrada</h1>
        <p className="system-state-copy">
          El enlace que seguiste no existe o fue movido. Podés volver al inicio para explorar los casos de ingeniería y el Live Lab.
        </p>
        <div className="system-state-actions">
          <Link href="/" className="btn btn-primary">
            <ArrowLeft size={15} />
            Volver al portafolio
          </Link>
        </div>
      </div>
    </main>
  );
}
