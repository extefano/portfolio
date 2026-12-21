'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ExternalLink, Github, Lock, Monitor, Smartphone, X } from 'lucide-react';
import type { Locale, ProjectRecord } from '@/data/types';
import { ProjectDemo, isIframeDemo } from './ProjectDemo';

interface LiveLabModalProps {
  project: ProjectRecord | null;
  locale: Locale;
  onClose: () => void;
}

export function LiveLabModal({ project, locale, onClose }: LiveLabModalProps) {
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setViewport('desktop');
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const panel = panelRef.current;

    const getFocusable = () =>
      panel
        ? Array.from(
            panel.querySelectorAll<HTMLElement>(
              'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
            ),
          )
        : [];

    const initialFocusable = getFocusable();
    (initialFocusable[0] ?? panel)?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== 'Tab') return;
      const focusables = getFocusable();
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      prevFocused?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  const isIframeMode = isIframeDemo(project.demoMode.kind);
  const displayTitle = locale === 'en' && project.titleEn ? project.titleEn : project.title;

  return (
    <div
      className="modal-backdrop modal-enter"
      role="dialog"
      aria-modal="true"
      aria-label={displayTitle}
      onClick={onClose}
    >
      <div
        ref={panelRef}
        tabIndex={-1}
        className="modal-panel modal-panel-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <strong style={{ fontSize: '1rem' }}>{displayTitle}</strong>
              {project.isPrivateRepo && (
                <span className="tag tag-amber">
                  <Lock size={11} />
                  {locale === 'es' ? 'Repo Privado · Case Study' : 'Private Repo · Case Study'}
                </span>
              )}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)', marginTop: 2 }}>
              {project.subtitle[locale]}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            {isIframeMode && (
              <div
                style={{ display: 'inline-flex', gap: 4 }}
                role="group"
                aria-label={locale === 'es' ? 'Tamaño de vista previa' : 'Preview viewport'}
              >
                <button
                  type="button"
                  aria-pressed={viewport === 'desktop'}
                  aria-label={locale === 'es' ? 'Vista escritorio' : 'Desktop view'}
                  className={`btn btn-ghost btn-sm ${viewport === 'desktop' ? 'active' : ''}`}
                  onClick={() => setViewport('desktop')}
                  title={locale === 'es' ? 'Escritorio' : 'Desktop'}
                >
                  <Monitor size={14} />
                </button>
                <button
                  type="button"
                  aria-pressed={viewport === 'mobile'}
                  aria-label={locale === 'es' ? 'Vista móvil (390px)' : 'Mobile view (390px)'}
                  className={`btn btn-ghost btn-sm ${viewport === 'mobile' ? 'active' : ''}`}
                  onClick={() => setViewport('mobile')}
                  title={locale === 'es' ? 'Móvil (390px)' : 'Mobile (390px)'}
                >
                  <Smartphone size={14} />
                </button>
              </div>
            )}

            {project.demoMode.kind === 'internal-route' ? (
              project.demoMode.route.endsWith('.html') ? (
                <a href={project.demoMode.route} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">
                  <ExternalLink size={14} />
                  {locale === 'es' ? 'Abrir pantalla completa' : 'Open full page'}
                </a>
              ) : (
                <Link href={project.demoMode.route} className="btn btn-primary btn-sm">
                  <ExternalLink size={14} />
                  {locale === 'es' ? 'Abrir pantalla completa' : 'Open full page'}
                </Link>
              )
            ) : project.liveUrl ? (
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">
                <ExternalLink size={14} />
                {locale === 'es' ? 'Abrir app en nueva pestaña' : 'Open in new tab'}
              </a>
            ) : null}

            {project.repoUrl && (
              <a href={project.repoUrl} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
                <Github size={14} />
                GitHub
              </a>
            )}

            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={onClose}
              aria-label={locale === 'es' ? 'Cerrar modal' : 'Close modal'}
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="modal-body" style={{ display: 'grid', gap: 18 }}>
          <ProjectDemo project={project} locale={locale} variant="modal" viewport={viewport} />

          <div className="sim-grid">
            <div className="sim-panel">
              <div className="eyebrow">{locale === 'es' ? 'Mi Rol y Decisiones' : 'My Role & Decisions'}</div>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                {project.myRole[locale]}
              </p>
            </div>
            <div className="sim-panel">
              <div className="eyebrow">{locale === 'es' ? 'Puntos Clave de Arquitectura' : 'Architecture Highlights'}</div>
              <ul className="timeline-bullets" style={{ marginTop: 0 }}>
                {project.architectureHighlights[locale].map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
