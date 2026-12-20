import { Suspense } from 'react';
import { PortfolioApp } from '@/components/PortfolioApp';

export default function HomePage() {
  return (
    <Suspense fallback={<div className="container" style={{ padding: '64px 24px' }}>Cargando portafolio...</div>}>
      <PortfolioApp />
    </Suspense>
  );
}
