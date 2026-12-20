'use client';

import { Suspense, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowLeft, Download, Globe, Printer } from 'lucide-react';
import { EDUCATION, EXPERIENCES, LENS_COPY, PROFILE } from '@/data/profile';
import { PROJECTS } from '@/data/projects';
import type { FocusLens, Locale } from '@/data/types';
import { normalizeLens, sortProjectsByLens } from '@/lib/format';

function DynamicCvContent() {
  const searchParams = useSearchParams();
  const [lens, setLens] = useState<FocusLens>(normalizeLens(searchParams.get('focus')));
  const [locale, setLocale] = useState<Locale>(searchParams.get('lang') === 'en' ? 'en' : 'es');

  const topProjects = useMemo(() => sortProjectsByLens(PROJECTS, lens).slice(0, 5), [lens]);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-canvas)', padding: '24px 16px 64px' }}>
      <div
        className="container no-print"
        style={{
          maxWidth: 880,
          marginBottom: 20,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 10,
        }}
      >
        <Link href={lens === 'all' ? '/' : `/?focus=${lens}`} className="btn btn-ghost btn-sm">
          <ArrowLeft size={14} />
          {locale === 'es' ? 'Volver al Portafolio' : 'Back to Portfolio'}
        </Link>

        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
          {(['fintech', 'cloud', 'ai', 'all'] as const).map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={lens === item}
              className={`lens-pill ${lens === item ? 'active' : ''}`}
              onClick={() => setLens(item)}
            >
              {LENS_COPY[item].label[locale]}
            </button>
          ))}
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => setLocale((l) => (l === 'es' ? 'en' : 'es'))}
            aria-label={locale === 'es' ? 'Cambiar idioma' : 'Toggle language'}
          >
            <Globe size={14} />
            {locale.toUpperCase()}
          </button>
          <a href="/Estefano-Zappa-CV.pdf" download className="btn btn-primary btn-sm">
            <Download size={14} />
            {locale === 'es' ? 'Descargar PDF (ATS)' : 'Download PDF (ATS)'}
          </a>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => window.print()}>
            <Printer size={14} />
            {locale === 'es' ? 'Imprimir vista' : 'Print view'}
          </button>
        </div>
      </div>

      <article
        className="cv-sheet"
        style={{
          maxWidth: 840,
          margin: '0 auto',
          background: '#ffffff',
          color: '#111827',
          padding: '40px 44px',
          borderRadius: 12,
          boxShadow: 'var(--shadow-lg)',
          lineHeight: 1.48,
        }}
      >
        <header style={{ borderBottom: '2px solid #111827', paddingBottom: 14, marginBottom: 18 }}>
          <h1 style={{ margin: 0, fontSize: '1.85rem', letterSpacing: '-0.03em' }}>{PROFILE.fullName}</h1>
          <div style={{ fontWeight: 600, color: '#0071e3', fontSize: '0.95rem', marginTop: 2 }}>
            {LENS_COPY[lens].kicker[locale]}
          </div>
          <div style={{ fontSize: '0.82rem', color: '#374151', marginTop: 8, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <span>{PROFILE.location}</span>
            <span>·</span>
            <span>{PROFILE.email}</span>
            <span>·</span>
            <span>github.com/extefano</span>
            <span>·</span>
            <span>linkedin.com/in/estefanozappa</span>
            <span>·</span>
            <span>estefano-zappa.cloud.run</span>
          </div>
        </header>

        <section style={{ marginBottom: 18 }}>
          <h2 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#0071e3', margin: '0 0 6px' }}>
            {locale === 'es' ? 'Perfil Profesional' : 'Professional Summary'}
          </h2>
          <p style={{ margin: 0, fontSize: '0.88rem', color: '#1f2937' }}>{LENS_COPY[lens].cvSummary[locale]}</p>
        </section>

        <section style={{ marginBottom: 18 }}>
          <h2 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#0071e3', margin: '0 0 8px' }}>
            {locale === 'es' ? 'Proyectos Clave Seleccionados' : 'Selected Engineering Projects'}
          </h2>
          <div style={{ display: 'grid', gap: 10 }}>
            {topProjects.map((proj) => (
              <div key={proj.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                  <strong style={{ fontSize: '0.9rem' }}>{proj.title}</strong>
                  <span style={{ fontSize: '0.78rem', color: '#4b5563', fontFamily: 'monospace' }}>{proj.year}</span>
                </div>
                <div style={{ fontSize: '0.82rem', color: '#374151' }}>{proj.myRole[locale]}</div>
                <div style={{ fontSize: '0.76rem', color: '#6b7280', fontFamily: 'monospace' }}>
                  Stack: {proj.stack.join(' · ')}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section style={{ marginBottom: 18 }}>
          <h2 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#0071e3', margin: '0 0 8px' }}>
            {locale === 'es' ? 'Experiencia' : 'Experience'}
          </h2>
          <div style={{ display: 'grid', gap: 10 }}>
            {EXPERIENCES.map((exp) => (
              <div key={exp.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                  <strong style={{ fontSize: '0.88rem' }}>
                    {exp.role[locale]} — {exp.organization}
                  </strong>
                  <span style={{ fontSize: '0.78rem', color: '#4b5563', fontFamily: 'monospace' }}>
                    {exp.period[locale]}
                  </span>
                </div>
                <ul style={{ margin: '4px 0 0', paddingLeft: 18, fontSize: '0.82rem', color: '#374151' }}>
                  {exp.bullets[locale].slice(0, 2).map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#0071e3', margin: '0 0 6px' }}>
            {locale === 'es' ? 'Educación & Idiomas' : 'Education & Languages'}
          </h2>
          {EDUCATION.map((edu) => (
            <div key={edu.institution} style={{ fontSize: '0.84rem', marginBottom: 4 }}>
              <strong>{edu.degree[locale]}</strong> — {edu.institution} ({edu.period[locale]})
            </div>
          ))}
          <div style={{ fontSize: '0.82rem', color: '#374151', marginTop: 4 }}>
            <strong>{locale === 'es' ? 'Idiomas:' : 'Languages:'}</strong> Español (Nativo) · English ({PROFILE.englishLevel})
          </div>
        </section>
      </article>
    </div>
  );
}

export default function CvPage() {
  return (
    <Suspense fallback={<div className="container" style={{ padding: 48 }}>Cargando CV...</div>}>
      <DynamicCvContent />
    </Suspense>
  );
}
