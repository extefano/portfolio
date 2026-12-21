'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Github,
  Globe,
  Layers,
  Lock,
  Play,
  Users,
} from 'lucide-react';
import type { ProjectCase, StackArea } from '@/data/projectCases';
import type { Locale, ProjectRecord } from '@/data/types';
import { ProjectDemo, isIframeDemo } from './ProjectDemo';

interface ProjectCaseViewProps {
  project: ProjectRecord;
  caseData: ProjectCase;
  nextCase?: { slug: string; title: string; titleEn?: string } | null;
}

const STATUS_LABELS: Record<ProjectCase['status'], { es: string; en: string }> = {
  produccion: { es: 'Producción', en: 'Production' },
  demo: { es: 'Demo verificable', en: 'Verifiable Demo' },
  academico: { es: 'Investigación / Académico', en: 'Research / Academic' },
};

const AREA_LABELS: Record<StackArea, { es: string; en: string }> = {
  cloud: { es: 'Cloud & CI/CD', en: 'Cloud & CI/CD' },
  backend: { es: 'Backend & APIs', en: 'Backend & APIs' },
  frontend: { es: 'Frontend & UI', en: 'Frontend & UI' },
  data: { es: 'Datos & BI', en: 'Data & BI' },
  ia: { es: 'IA & Agentes', en: 'AI & Agents' },
  redes: { es: 'Redes & Proxy', en: 'Networking & Proxy' },
};

export function ProjectCaseView({ project, caseData, nextCase }: ProjectCaseViewProps) {
  const [locale, setLocale] = useState<Locale>('es');
  const [demoStarted, setDemoStarted] = useState(!isIframeDemo(project.demoMode.kind));

  const title = locale === 'en' && project.titleEn ? project.titleEn : project.title;
  const periodLabel = caseData.period.to
    ? `${caseData.period.from} – ${caseData.period.to}`
    : caseData.period.from;

  const groupedStack = caseData.stackByArea.reduce<Record<StackArea, string[]>>(
    (acc, item) => {
      acc[item.area].push(item.name);
      return acc;
    },
    { cloud: [], backend: [], frontend: [], data: [], ia: [], redes: [] },
  );

  return (
    <div style={{ minHeight: '100vh', color: 'var(--ink-primary)' }}>
      {/* Floating Glass Pill Header */}
      <header className="site-header-float">
        <div className="site-header-pill">
          <Link href="/#projects" className="btn btn-ghost btn-sm">
            <ArrowLeft size={14} />
            {locale === 'es' ? 'Volver al Portafolio' : 'Back to Portfolio'}
          </Link>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setLocale((l) => (l === 'es' ? 'en' : 'es'))}
              aria-label={locale === 'es' ? 'Cambiar idioma' : 'Toggle language'}
            >
              <Globe size={14} />
              {locale.toUpperCase()}
            </button>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary btn-sm"
                data-cursor="pill"
                data-cursor-label={locale === 'es' ? 'Ver demo' : 'View demo'}
              >
                <ExternalLink size={13} />
                Live
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary btn-sm"
                data-cursor="pill"
                data-cursor-label={locale === 'es' ? 'Abrir' : 'Open'}
              >
                <Github size={13} />
                GitHub
              </a>
            )}
          </div>
        </div>
      </header>

      <main className="container" style={{ maxWidth: 960, padding: '36px 20px 80px', display: 'grid', gap: 28 }}>
        {/* 1. Cabecera */}
        <section style={{ display: 'grid', gap: 12 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
            <span className="tag tag-emerald">{STATUS_LABELS[caseData.status][locale]}</span>
            <span className="tag mono">{periodLabel}</span>
            <span className="tag">
              <Clock size={12} />
              {locale === 'es' ? `Lectura: ${caseData.readingTime}` : `Read: ${caseData.readingTime}`}
            </span>
            {project.isPrivateRepo && (
              <span className="tag tag-amber">
                <Lock size={12} />
                {locale === 'es' ? 'Código privado · Demo verificable' : 'Private code · Verifiable demo'}
              </span>
            )}
          </div>

          <h1 style={{ margin: 0, fontSize: 'clamp(1.7rem, 3.2vw, 2.35rem)', letterSpacing: '-0.03em', lineHeight: 1.15 }}>
            {title}
          </h1>

          <p style={{ margin: 0, fontSize: '1.02rem', color: 'var(--ink-secondary)' }}>
            {project.subtitle[locale]}
          </p>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              fontSize: '0.86rem',
              color: 'var(--ink-secondary)',
              marginTop: 4,
            }}
          >
            <Users size={15} style={{ color: 'var(--accent-blue)', flexShrink: 0 }} />
            <span>{caseData.teamContext[locale]}</span>
          </div>

          {caseData.privateNote && (
            <div
              style={{
                padding: '10px 14px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--accent-amber-soft)',
                color: 'var(--accent-amber-ink)',
                fontSize: '0.84rem',
              }}
            >
              {caseData.privateNote[locale]}
            </div>
          )}
        </section>

        {/* 2. Resumen en 30 segundos */}
        <section className="surface-card" style={{ padding: 24, display: 'grid', gap: 16 }}>
          <div className="eyebrow" style={{ margin: 0 }}>
            {locale === 'es' ? '1 · Resumen en 30 segundos' : '1 · 30-Second Summary'}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
            <div>
              <strong style={{ display: 'block', marginBottom: 4, fontSize: '0.88rem' }}>
                {locale === 'es' ? 'Contexto' : 'Context'}
              </strong>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                {caseData.context[locale]}
              </p>
            </div>
            <div>
              <strong style={{ display: 'block', marginBottom: 4, fontSize: '0.88rem' }}>
                {locale === 'es' ? 'Problema' : 'Problem'}
              </strong>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                {caseData.problem[locale]}
              </p>
            </div>
            <div>
              <strong style={{ display: 'block', marginBottom: 4, fontSize: '0.88rem' }}>
                {locale === 'es' ? 'Solución' : 'Solution'}
              </strong>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                {caseData.solution[locale]}
              </p>
            </div>
          </div>
        </section>

        {/* 3. Pruébalo en 60 segundos + Demo interactiva */}
        <section className="surface-card" style={{ padding: 24, display: 'grid', gap: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <div>
              <div className="eyebrow" style={{ margin: 0 }}>
                {locale === 'es' ? '2 · Qué probar en 60 segundos' : '2 · What to try in 60 seconds'}
              </div>
            </div>
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
                <ExternalLink size={13} />
                {locale === 'es' ? 'Abrir en pestaña nueva' : 'Open in new tab'}
              </a>
            )}
          </div>

          <ol style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 6, fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
            {caseData.tryIt.map((step) => (
              <li key={step.es}>{step[locale]}</li>
            ))}
          </ol>

          {demoStarted ? (
            <div style={{ marginTop: 4 }}>
              <ProjectDemo project={project} locale={locale} variant="page" />
            </div>
          ) : (
            <div
              style={{
                padding: '28px 20px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--bg-subtle)',
                border: '1px solid var(--border-subtle)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 12,
              }}
            >
              <span style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
                {locale === 'es'
                  ? 'La demo interactiva se carga bajo demanda para mantener la página instantánea.'
                  : 'The interactive demo loads on demand to keep this page fast.'}
              </span>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => setDemoStarted(true)}>
                <Play size={14} />
                {locale === 'es' ? 'Iniciar demo aquí' : 'Launch demo here'}
              </button>
            </div>
          )}
        </section>

        {/* 4. Decisiones técnicas y Retos */}
        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 18 }}>
          <div className="surface-card" style={{ padding: 22, display: 'grid', gap: 12 }}>
            <div className="eyebrow" style={{ margin: 0 }}>
              {locale === 'es' ? '3 · Decisiones técnicas' : '3 · Technical Decisions'}
            </div>
            {caseData.decisions.map((d) => (
              <div
                key={d.what.es}
                style={{
                  padding: '10px 12px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <strong style={{ display: 'block', fontSize: '0.88rem', marginBottom: 4 }}>{d.what[locale]}</strong>
                <span style={{ fontSize: '0.83rem', color: 'var(--ink-secondary)' }}>{d.why[locale]}</span>
              </div>
            ))}
          </div>

          <div className="surface-card" style={{ padding: 22, display: 'grid', gap: 12 }}>
            <div className="eyebrow" style={{ margin: 0 }}>
              {locale === 'es' ? '4 · Retos y soluciones' : '4 · Challenges & Fixes'}
            </div>
            {caseData.challenges.map((c) => (
              <div
                key={c.problem.es}
                style={{
                  padding: '10px 12px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <strong style={{ display: 'block', fontSize: '0.86rem', marginBottom: 4 }}>
                  {locale === 'es' ? 'Reto: ' : 'Challenge: '}
                  {c.problem[locale]}
                </strong>
                <span style={{ fontSize: '0.83rem', color: 'var(--ink-secondary)' }}>
                  {locale === 'es' ? 'Solución: ' : 'Fix: '}
                  {c.fix[locale]}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Resultados con fuente */}
        <section className="surface-card" style={{ padding: 22, display: 'grid', gap: 14 }}>
          <div className="eyebrow" style={{ margin: 0 }}>
            {locale === 'es' ? '5 · Resultados verificables (con fuente)' : '5 · Verifiable Results (with source)'}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
            {caseData.results.map((r) => (
              <div
                key={r.label.es}
                style={{
                  padding: '14px 16px',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-canvas)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div className="tabular" style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--accent-emerald-ink)' }}>{r.value}</div>
                <div style={{ fontSize: '0.84rem', fontWeight: 600, marginTop: 2 }}>{r.label[locale]}</div>
                <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)', marginTop: 4 }}>{r.source[locale]}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Stack agrupado por área + 7. Aprendizajes */}
        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 18 }}>
          <div className="surface-card" style={{ padding: 22, display: 'grid', gap: 12 }}>
            <div className="eyebrow" style={{ margin: 0, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Layers size={13} />
              {locale === 'es' ? '6 · Stack agrupado por área' : '6 · Stack by Area'}
            </div>
            {(Object.keys(groupedStack) as StackArea[])
              .filter((area) => groupedStack[area].length > 0)
              .map((area) => (
                <div key={area} style={{ display: 'grid', gap: 6 }}>
                  <span style={{ fontSize: '0.76rem', fontWeight: 600, color: 'var(--ink-muted)' }}>
                    {AREA_LABELS[area][locale]}
                  </span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {groupedStack[area].map((tech) => (
                      <span key={tech} className="tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
          </div>

          <div className="surface-card" style={{ padding: 22, display: 'grid', gap: 12, alignContent: 'start' }}>
            <div className="eyebrow" style={{ margin: 0 }}>
              {locale === 'es' ? '7 · Aprendizajes' : '7 · Key Learnings'}
            </div>
            <ul style={{ margin: 0, paddingLeft: 18, display: 'grid', gap: 8, fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
              {caseData.learnings.map((l) => (
                <li key={l.es}>
                  <CheckCircle2 size={13} style={{ display: 'inline', marginRight: 6, color: 'var(--accent-emerald-ink)' }} />
                  {l[locale]}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Navigation footer */}
        <nav
          aria-label={locale === 'es' ? 'Navegación de casos' : 'Case study navigation'}
          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}
        >
          <Link href="/#projects" className="btn btn-secondary">
            <ArrowLeft size={14} />
            {locale === 'es' ? 'Todos los casos' : 'All cases'}
          </Link>

          {nextCase && (
            <Link href={`/projects/${nextCase.slug}`} className="btn btn-primary">
              {locale === 'es' ? 'Siguiente caso: ' : 'Next case: '}
              {locale === 'en' && nextCase.titleEn ? nextCase.titleEn : nextCase.title}
              <ArrowRight size={14} />
            </Link>
          )}
        </nav>
      </main>
    </div>
  );
}
