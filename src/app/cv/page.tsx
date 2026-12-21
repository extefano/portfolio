'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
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

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const topProjects = useMemo(() => sortProjectsByLens(PROJECTS, lens).slice(0, 5), [lens]);
  const backHref = useMemo(() => {
    const params = new URLSearchParams();
    if (lens !== 'all') params.set('focus', lens);
    if (locale === 'en') params.set('lang', 'en');
    const qs = params.toString();
    return qs ? `/?${qs}` : '/';
  }, [lens, locale]);

  return (
    <div style={{ minHeight: '100dvh', paddingBottom: 64 }}>
      <header className="site-header-float no-print">
        <div className="site-header-pill cv-toolbar-pill">
          <Link href={backHref} className="btn btn-ghost btn-sm">
            <ArrowLeft size={14} />
            {locale === 'es' ? 'Volver al Portafolio' : 'Back to Portfolio'}
          </Link>

          <div className="lens-group" role="group" aria-label={locale === 'es' ? 'Enfoque de CV' : 'CV focus'}>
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
          </div>

          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setLocale((l) => (l === 'es' ? 'en' : 'es'))}
              aria-label={locale === 'es' ? 'Idioma actual español. Cambiar a inglés' : 'Current language English. Switch to Spanish'}
            >
              <Globe size={14} />
              {locale === 'es' ? 'ES → EN' : 'EN → ES'}
            </button>
            <a href="/Estefano-Zappa-CV.pdf" download className="btn btn-primary btn-sm">
              <Download size={14} />
              {locale === 'es' ? 'PDF (ATS)' : 'PDF (ATS)'}
            </a>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => window.print()}>
              <Printer size={14} />
              {locale === 'es' ? 'Imprimir' : 'Print'}
            </button>
          </div>
        </div>
      </header>

      <main className="cv-page-main">
        <article className="cv-sheet">
          <header style={{ borderBottom: '2px solid #111827', paddingBottom: 14, marginBottom: 18 }}>
            <h1 style={{ margin: 0, fontSize: '1.85rem', letterSpacing: '-0.03em' }}>{PROFILE.fullName}</h1>
            <div style={{ fontWeight: 600, color: '#047857', fontSize: '0.95rem', marginTop: 2 }}>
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
            <h2 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#047857', margin: '0 0 6px' }}>
              {locale === 'es' ? 'Perfil Profesional' : 'Professional Summary'}
            </h2>
            <p style={{ margin: 0, fontSize: '0.88rem', color: '#1f2937' }}>{LENS_COPY[lens].cvSummary[locale]}</p>
          </section>

          <section style={{ marginBottom: 18 }}>
            <h2 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#047857', margin: '0 0 8px' }}>
              {locale === 'es' ? 'Proyectos Clave Seleccionados' : 'Selected Engineering Projects'}
            </h2>
            <div style={{ display: 'grid', gap: 10 }}>
              {topProjects.map((proj) => (
                <div key={proj.id}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                    <strong style={{ fontSize: '0.9rem' }}>
                      {locale === 'en' && proj.titleEn ? proj.titleEn : proj.title}
                    </strong>
                    <span className="tabular" style={{ fontSize: '0.78rem', color: '#4b5563', fontFamily: 'var(--font-mono)' }}>
                      {proj.year}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.82rem', color: '#374151' }}>{proj.myRole[locale]}</div>
                  <div style={{ fontSize: '0.76rem', color: '#4b5563', fontFamily: 'var(--font-mono)' }}>
                    Stack: {proj.stack.join(' · ')}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section style={{ marginBottom: 18 }}>
            <h2 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#047857', margin: '0 0 8px' }}>
              {locale === 'es' ? 'Experiencia' : 'Experience'}
            </h2>
            <div style={{ display: 'grid', gap: 10 }}>
              {EXPERIENCES.map((exp) => (
                <div key={exp.id}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
                    <strong style={{ fontSize: '0.88rem' }}>
                      {exp.role[locale]} | {exp.organization}
                    </strong>
                    <span className="tabular" style={{ fontSize: '0.78rem', color: '#4b5563', fontFamily: 'var(--font-mono)' }}>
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
            <h2 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#047857', margin: '0 0 6px' }}>
              {locale === 'es' ? 'Educación & Idiomas' : 'Education & Languages'}
            </h2>
            {EDUCATION.map((edu) => (
              <div key={edu.institution} style={{ fontSize: '0.84rem', marginBottom: 4 }}>
                <strong>{edu.degree[locale]}</strong> | {edu.institution} (<span className="tabular">{edu.period[locale]}</span>)
              </div>
            ))}
            <div style={{ fontSize: '0.82rem', color: '#374151', marginTop: 4 }}>
              <strong>{locale === 'es' ? 'Idiomas:' : 'Languages:'}</strong>{' '}
              {locale === 'es' ? 'Español (Nativo)' : 'Spanish (Native)'} · English ({PROFILE.englishLevel})
            </div>
          </section>
        </article>
      </main>
    </div>
  );
}

export default function CvPage() {
  return (
    <Suspense fallback={<div className="container loading-skeleton">Cargando CV...</div>}>
      <DynamicCvContent />
    </Suspense>
  );
}
