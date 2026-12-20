'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

interface DemoBackToPortfolioLinkProps {
  href: string;
  label?: string;
}

/**
 * Renders the "Back to Portfolio" link ONLY when the demo is opened standalone
 * (top-level tab). When embedded inside a 3D PC iframe or Live Lab modal, it
 * hides itself so users can never trigger recursive portfolio-inside-PC nesting.
 */
export function DemoBackToPortfolioLink({ href, label = 'Volver al Portafolio' }: DemoBackToPortfolioLinkProps) {
  const [isEmbedded, setIsEmbedded] = useState(true);

  useEffect(() => {
    try {
      setIsEmbedded(window.self !== window.top);
    } catch {
      setIsEmbedded(true);
    }
  }, []);

  if (isEmbedded) return null;

  return (
    <Link href={href} className="btn btn-ghost btn-sm">
      <ArrowLeft size={14} />
      {label}
    </Link>
  );
}
