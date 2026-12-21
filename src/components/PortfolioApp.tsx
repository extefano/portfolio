'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Github,
  Globe,
  Linkedin,
  Lock,
  Mail,
  MapPin,
  Moon,
  Play,
  Sun,
} from 'lucide-react';
import { HERO_METRICS, LENS_COPY, PROFILE } from '@/data/profile';
import { PROJECTS } from '@/data/projects';
import type { FocusLens, Locale, ProjectRecord, TechCategory, ThemeMode } from '@/data/types';
import { filterProjects, normalizeLens } from '@/lib/format';
import { EngineeringMethodology } from './EngineeringMethodology';
import { ExperienceSection } from './ExperienceSection';
import { LiveLabModal } from './LiveLabModal';
import { WorkstationStage3D } from './WorkstationStage3D';

const LENSES: FocusLens[] = ['all', 'cloud', 'fintech', 'ai'];

const FLAGSHIP_IDS = new Set([
  'olist-aws-cloud',
  'analyxer-claude-code',
  'mcp-servers-utn',
  'paciscore',
  'muunar-escrow',
]);

const CATEGORY_TABS: Array<{ id: TechCategory; es: string; en: string }> = [
  { id: 'all', es: 'Todos', en: 'All' },
  { id: 'aws-cloud', es: 'AWS Cloud & Infra', en: 'AWS Cloud & Infra' },
  { id: 'nextjs-ts', es: 'Next.js & TypeScript', en: 'Next.js & TypeScript' },
  { id: 'claude-ai', es: 'Claude Code & MCP', en: 'Claude Code & MCP' },
  { id: 'product-web', es: 'Producto & Web Apps', en: 'Product & Web Apps' },
];

export function PortfolioApp() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialLens = normalizeLens(searchParams.get('focus'));
  const [lens, setLens] = useState<FocusLens>(initialLens);
  const [locale, setLocale] = useState<Locale>(searchParams.get('lang') === 'en' ? 'en' : 'es');
  const [theme, setTheme] = useState<ThemeMode>('light');
  const [category, setCategory] = useState<TechCategory>('all');
  const [query, setQuery] = useState('');
  const [activeProject, setActiveProject] = useState<ProjectRecord | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isInsideFrame, setIsInsideFrame] = useState(false);

  useEffect(() => {
    try {
      setIsInsideFrame(window.self !== window.top);
    } catch {
      setIsInsideFrame(true);
    }
  }, []);

  useEffect(() => {
    setLens(normalizeLens(searchParams.get('focus')));
  }, [searchParams]);

  useEffect(() => {
    const saved = document.documentElement.getAttribute('data-theme');
    if (saved === 'dark' || saved === 'light') {
      setTheme(saved);
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem('ez-theme', theme);
    } catch {
      // ignore storage restrictions
    }
  }, [theme]);

  const handleSelectLens = (nextLens: FocusLens) => {
    setLens(nextLens);
    const params = new URLSearchParams(searchParams.toString());
    if (nextLens === 'all') {
      params.delete('focus');
    } else {
      params.set('focus', nextLens);
    }
    const qs = params.toString();
    router.replace(qs ? `/?${qs}` : '/', { scroll: false });
  };

  const handleCopyFocusedUrl = async () => {
    const url = new URL(window.location.href);
    if (lens === 'all') {
      url.searchParams.delete('focus');
    } else {
      url.searchParams.set('focus', lens);
    }
    await navigator.clipboard.writeText(url.toString());
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 2200);
  };

  const handleCopyEmail = async () => {
    await navigator.clipboard.writeText(PROFILE.email);
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2200);
  };

  const visibleProjects = useMemo(
    () => filterProjects(PROJECTS, lens, category, query),
    [lens, category, query],
  );

  const flagshipProjects = useMemo(
    () => visibleProjects.filter((p) => FLAGSHIP_IDS.has(p.id)),
    [visibleProjects],
  );
  const otherProjects = useMemo(
    () => visibleProjects.filter((p) => !FLAGSHIP_IDS.has(p.id)),
    [visibleProjects],
  );

  const lensCopy = LENS_COPY[lens];
  const cvHref = `/cv?focus=${lens}&lang=${locale}`;

  if (isInsideFrame) {
    return (
      <main
        style={{
          minHeight: '100vh',
          display: 'grid',
          placeItems: 'center',
          padding: 24,
          background: 'var(--bg-canvas)',
        }}
      >
        <div className="surface-card" style={{ maxWidth: 460, padding: 28, textAlign: 'center', display: 'grid', gap: 12 }}>
          <p className="eyebrow" style={{ margin: 0 }}>
            {locale === 'es' ? 'Protección anti-recursión' : 'Anti-recursion guard'}
          </p>
          <h1 style={{ margin: 0, fontSize: '1.25rem' }}>
            {locale === 'es'
              ? 'El portafolio ya está abierto en la ventana principal'
              : 'The portfolio is already open in the main window'}
          </h1>
          <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
            {locale === 'es'
              ? 'Para evitar abrir una PC virtual dentro de otra PC virtual, cerrá esta pantalla completa o usá el botón inferior.'
              : 'To prevent nesting a virtual PC inside another virtual PC, exit fullscreen or open the portfolio at the top level.'}
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginTop: 6 }}>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => {
                try {
                  if (window.top) window.top.location.href = '/';
                } catch {
                  window.location.href = '/';
                }
              }}
            >
              <ExternalLink size={14} />
              {locale === 'es' ? 'Ir al portafolio principal' : 'Open main portfolio'}
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <div>
      {/* Sticky Header */}
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="brand-mark">
            <span className="brand-monogram">EZ</span>
            <span>{PROFILE.fullName}</span>
          </a>

          <nav className="nav-links" aria-label={locale === 'es' ? 'Navegación principal' : 'Main navigation'}>
            <a href="#studio-3d">{locale === 'es' ? 'Estudio 3D' : '3D Studio'}</a>
            <a href="#projects">{locale === 'es' ? 'Casos y Demos' : 'Cases & Demos'}</a>
            <a href="#methodology">{locale === 'es' ? 'CI/CD y Calidad' : 'CI/CD & Quality'}</a>
            <a href="#experience">{locale === 'es' ? 'Experiencia' : 'Experience'}</a>
            <a href="#contact">{locale === 'es' ? 'Contacto' : 'Contact'}</a>
          </nav>

          <div className="header-actions">
            <a href="/Estefano-Zappa-CV.pdf" download className="btn btn-secondary btn-sm">
              <Download size={14} />
              CV PDF
            </a>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setLocale((l) => (l === 'es' ? 'en' : 'es'))}
              aria-label={locale === 'es' ? 'Cambiar idioma a inglés' : 'Switch language to Spanish'}
            >
              <Globe size={14} />
              {locale.toUpperCase()}
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              aria-label={locale === 'es' ? 'Cambiar tema claro u oscuro' : 'Toggle light or dark theme'}
            >
              {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
            </button>
          </div>
        </div>
      </header>

      {/* Shareable Role Focus Lens Bar */}
      <div className="lens-bar-wrap">
        <div className="container lens-bar">
          <div
            className="lens-group"
            role="group"
            aria-label={locale === 'es' ? 'Filtrar por enfoque de rol' : 'Filter by role focus'}
          >
            <span className="lens-label">{locale === 'es' ? 'Enfoque:' : 'Focus:'}</span>
            {LENSES.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={lens === item}
                className={`lens-pill ${lens === item ? 'active' : ''}`}
                onClick={() => handleSelectLens(item)}
              >
                {LENS_COPY[item].label[locale]}
              </button>
            ))}
          </div>

          <button type="button" className="btn btn-ghost btn-sm" onClick={handleCopyFocusedUrl}>
            {copiedLink ? <Check size={13} /> : <Copy size={13} />}
            {copiedLink
              ? locale === 'es'
                ? 'Link copiado'
                : 'Link copied'
              : locale === 'es'
                ? 'Copiar link con este enfoque'
                : 'Copy focused link'}
          </button>
        </div>
      </div>

      <main id="top">
        {/* Hero */}
        <section className="hero-section">
          <div className="container hero-grid">
            <div>
              <p className="hero-kicker">{lensCopy.kicker[locale]}</p>
              <h1 className="hero-title">{lensCopy.headline[locale]}</h1>
              <p className="hero-lead">{lensCopy.lead[locale]}</p>

              <div className="hero-cta-row">
                <a href="/Estefano-Zappa-CV.pdf" download className="btn btn-primary">
                  <Download size={15} />
                  {locale === 'es' ? 'Descargar CV (PDF)' : 'Download CV (PDF)'}
                </a>
                <Link href={cvHref} className="btn btn-secondary">
                  <FileText size={15} />
                  {locale === 'es' ? 'Ver CV por rol' : 'Role-Tailored CV'}
                </Link>
                <a href="#contact" className="btn btn-secondary">
                  <Mail size={15} />
                  {locale === 'es' ? 'Contactar' : 'Contact'}
                </a>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 14 }}>
                <Link href="/demos/olist-aws" className="tag tag-blue">
                  Olist AWS (Lambda · S3 · OIDC/SSM) →
                </Link>
                <a href="https://github.com/extefano/AnalyXer" target="_blank" rel="noreferrer" className="tag">
                  AnalyXer (Claude Code Headless) →
                </a>
                <a href="https://github.com/extefano/MCP-Infostat" target="_blank" rel="noreferrer" className="tag">
                  MCP-Infostat & Jamovi (Python/Docker) →
                </a>
              </div>

              <div className="hero-meta-row">
                <span className="hero-meta-item">
                  <MapPin size={14} />
                  {PROFILE.location}
                </span>
                <span className="hero-meta-item">
                  <Globe size={14} />
                  {PROFILE.englishLevel}
                </span>
                <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" className="hero-meta-item">
                  <Github size={14} />
                  github.com/extefano
                </a>
                <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer" className="hero-meta-item">
                  <Linkedin size={14} />
                  in/estefanozappa
                </a>
              </div>
            </div>

            <aside
              className="hero-side-card"
              aria-label={locale === 'es' ? 'Resumen técnico verificable' : 'Verified engineering summary'}
            >
              <h2 className="hero-side-title">
                {locale === 'es' ? 'Señales verificables de ingeniería' : 'Verified Engineering Signals'}
              </h2>
              <div className="metric-list">
                {HERO_METRICS.map((metric) => (
                  <div key={metric.value} className="metric-box">
                    <div className="metric-value">{metric.value}</div>
                    <div className="metric-label">{metric.label[locale]}</div>
                  </div>
                ))}
              </div>
              <div className="stack-strip">
                {[
                  'AWS Lambda/S3/SSM',
                  'Docker & Linux',
                  'PostgreSQL / PostGIS',
                  'Next.js 15 / React 19',
                  'TypeScript (Strict)',
                  'GitHub Actions CI',
                  'Python & MCP',
                  'Claude Code & TDD',
                ].map((tech) => (
                  <span key={tech} className="tag">
                    {tech}
                  </span>
                ))}
              </div>
            </aside>
          </div>
        </section>

        {/* Interactive 3D Hardware Workstation Stage */}
        <WorkstationStage3D
          projects={visibleProjects}
          locale={locale}
          onExpandLiveLab={setActiveProject}
        />

        {/* Curated Catalog + Live Lab */}
        <section id="projects" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <p className="eyebrow">
                  {locale === 'es' ? 'Portafolio & Live Lab Interactivo' : 'Portfolio & Interactive Live Lab'}
                </p>
                <h2 className="section-title">
                  {locale === 'es'
                    ? 'Probá los proyectos directamente desde acá'
                    : 'Test and inspect projects right here'}
                </h2>
                <p className="section-subtitle">
                  {locale === 'es'
                    ? 'Ordenados automáticamente según el enfoque activo. Cada tarjeta abre su demo en vivo, app real o simulador interactivo sin depender de servidores dormidos.'
                    : 'Automatically ranked for the active role lens. Each card opens its live deployment, native app, or interactive simulator without cold-start blockers.'}
                </p>
              </div>
            </div>

            <div className="catalog-controls">
              <div
                className="filter-tabs"
                role="group"
                aria-label={locale === 'es' ? 'Filtrar proyectos por categoría' : 'Filter projects by category'}
              >
                {CATEGORY_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={category === tab.id}
                    className={`lens-pill ${category === tab.id ? 'active' : ''}`}
                    onClick={() => setCategory(tab.id)}
                  >
                    {tab[locale]}
                  </button>
                ))}
              </div>

              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  locale === 'es'
                    ? 'Buscar stack, AWS, Claude...'
                    : 'Search stack, AWS, Claude...'
                }
                className="search-input"
                aria-label={locale === 'es' ? 'Buscar proyectos' : 'Search projects'}
              />
            </div>

            {flagshipProjects.length > 0 && (
              <>
                <div style={{ marginBottom: 14 }}>
                  <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 700 }}>
                    {locale === 'es'
                      ? `Casos Principales (${flagshipProjects.length})`
                      : `Flagship Engineering Cases (${flagshipProjects.length})`}
                  </h3>
                  <p style={{ margin: '4px 0 0', fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                    {locale === 'es'
                      ? 'Problema → decisión técnica → resultado verificable en producción o código abierto.'
                      : 'Problem → technical decision → verifiable production or open-source outcome.'}
                  </p>
                </div>
                <div className="projects-grid">
                  {flagshipProjects.map((project) => (
                    <article key={project.id} className="project-card">
                      <div className="project-card-top">
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', marginBottom: 6 }}>
                            <span className="tag mono">{project.year}</span>
                            <span className="tag tag-emerald">
                              {locale === 'es' ? 'Caso Principal' : 'Flagship'}
                            </span>
                            {project.isPrivateRepo && (
                              <span className="tag tag-amber">
                                <Lock size={11} />
                                {locale === 'es' ? 'Código privado · Demo verificable' : 'Private code · Verifiable demo'}
                              </span>
                            )}
                          </div>
                          <h3 className="project-title">{locale === 'en' && project.titleEn ? project.titleEn : project.title}</h3>
                          <p className="project-subtitle">{project.subtitle[locale]}</p>
                        </div>
                      </div>

                      <p className="project-summary">{project.problemAndImpact[locale]}</p>

                      <div className="project-role-box">
                        <strong>{locale === 'es' ? 'Decisión y aporte: ' : 'Decision & role: '}</strong>
                        {project.myRole[locale]}
                      </div>

                      <div className="project-metrics">
                        {project.metrics.map((m) => (
                          <div key={m.label.es} className="project-metric-item">
                            <span className="project-metric-val">{m.value}</span>
                            <span className="project-metric-lbl">{m.label[locale]}</span>
                          </div>
                        ))}
                      </div>

                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                        {project.stack.map((tech) => (
                          <span key={tech} className="tag">
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="project-actions">
                        <button
                          type="button"
                          className="btn btn-primary btn-sm"
                          onClick={() => setActiveProject(project)}
                        >
                          <Play size={13} />
                          {locale === 'es' ? 'Abrir Live Lab' : 'Launch Live Lab'}
                        </button>

                        {project.demoMode.kind === 'internal-route' ? (
                          project.demoMode.route.endsWith('.html') ? (
                            <a href={project.demoMode.route} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
                              <ExternalLink size={13} />
                              {locale === 'es' ? 'App Completa' : 'Full App'}
                            </a>
                          ) : (
                            <Link href={project.demoMode.route} className="btn btn-secondary btn-sm">
                              <ExternalLink size={13} />
                              {locale === 'es' ? 'App Completa' : 'Full App'}
                            </Link>
                          )
                        ) : project.liveUrl ? (
                          <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
                            <ExternalLink size={13} />
                            Live
                          </a>
                        ) : null}

                        {project.repoUrl && (
                          <a href={project.repoUrl} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm">
                            <Github size={13} />
                            Repo
                          </a>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              </>
            )}

            {otherProjects.length > 0 && (
              <div style={{ marginTop: flagshipProjects.length > 0 ? 40 : 0 }}>
                <div style={{ marginBottom: 14 }}>
                  <h3 style={{ margin: 0, fontSize: '1.02rem', fontWeight: 700 }}>
                    {locale === 'es'
                      ? `Otros proyectos, utilidades y demos académicas (${otherProjects.length})`
                      : `Other projects, utilities & academic demos (${otherProjects.length})`}
                  </h3>
                  <p style={{ margin: '4px 0 0', fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                    {locale === 'es'
                      ? 'Herramientas operativas, scripts de infraestructura y aplicaciones web/universitarias complementarias.'
                      : 'Operational tools, infrastructure scripts, and complementary web/academic applications.'}
                  </p>
                </div>
                <div className="projects-grid">
                  {otherProjects.map((project) => (
                    <article key={project.id} className="project-card">
                      <div className="project-card-top">
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', marginBottom: 6 }}>
                            <span className="tag mono">{project.year}</span>
                            {project.isPrivateRepo && (
                              <span className="tag tag-amber">
                                <Lock size={11} />
                                {locale === 'es' ? 'Código privado · Demo verificable' : 'Private code · Verifiable demo'}
                              </span>
                            )}
                          </div>
                          <h3 className="project-title">{locale === 'en' && project.titleEn ? project.titleEn : project.title}</h3>
                          <p className="project-subtitle">{project.subtitle[locale]}</p>
                        </div>
                      </div>

                      <p className="project-summary">{project.problemAndImpact[locale]}</p>

                      <div className="project-role-box">
                        <strong>{locale === 'es' ? 'Mi aporte: ' : 'My role: '}</strong>
                        {project.myRole[locale]}
                      </div>

                      <div className="project-metrics">
                        {project.metrics.map((m) => (
                          <div key={m.label.es} className="project-metric-item">
                            <span className="project-metric-val">{m.value}</span>
                            <span className="project-metric-lbl">{m.label[locale]}</span>
                          </div>
                        ))}
                      </div>

                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                        {project.stack.map((tech) => (
                          <span key={tech} className="tag">
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="project-actions">
                        <button
                          type="button"
                          className="btn btn-primary btn-sm"
                          onClick={() => setActiveProject(project)}
                        >
                          <Play size={13} />
                          {locale === 'es' ? 'Abrir Live Lab' : 'Launch Live Lab'}
                        </button>

                        {project.demoMode.kind === 'internal-route' ? (
                          project.demoMode.route.endsWith('.html') ? (
                            <a href={project.demoMode.route} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
                              <ExternalLink size={13} />
                              {locale === 'es' ? 'App Completa' : 'Full App'}
                            </a>
                          ) : (
                            <Link href={project.demoMode.route} className="btn btn-secondary btn-sm">
                              <ExternalLink size={13} />
                              {locale === 'es' ? 'App Completa' : 'Full App'}
                            </Link>
                          )
                        ) : project.liveUrl ? (
                          <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
                            <ExternalLink size={13} />
                            Live
                          </a>
                        ) : null}

                        {project.repoUrl && (
                          <a href={project.repoUrl} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm">
                            <Github size={13} />
                            Repo
                          </a>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* CI/CD & Quality Methodology */}
        <EngineeringMethodology locale={locale} />

        {/* Experience & Education */}
        <ExperienceSection locale={locale} lens={lens} />

        {/* Direct Contact */}
        <section id="contact" className="section">
          <div className="container">
            <div className="surface-card" style={{ padding: '32px' }}>
              <p className="eyebrow">{locale === 'es' ? 'Disponibilidad inmediata · UTC-3' : 'Available Immediately · UTC-3'}</p>
              <h2 className="section-title" style={{ marginBottom: 10 }}>
                {locale === 'es'
                  ? '¿Buscás un perfil práctico en Frontend Next.js/TS, AWS Cloud o Backend/MCP?'
                  : 'Looking for hands-on Next.js/TS, AWS Cloud, or Backend/MCP engineering?'}
              </h2>
              <p className="section-subtitle" style={{ marginBottom: 22 }}>
                {locale === 'es'
                  ? 'Disponible para sumar horas dedicadas, revisar código con criterio y entregar soluciones confiables desde la primera semana.'
                  : 'Ready to ramp fast, review code with rigor, and ship reliable systems from week one.'}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <a href={`mailto:${PROFILE.email}`} className="btn btn-primary">
                  <Mail size={15} />
                  {PROFILE.email}
                </a>
                <button type="button" className="btn btn-secondary" onClick={handleCopyEmail}>
                  {copiedEmail ? <Check size={15} /> : <Copy size={15} />}
                  {copiedEmail ? (locale === 'es' ? 'Email copiado' : 'Email copied') : locale === 'es' ? 'Copiar email' : 'Copy email'}
                </button>
                <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer" className="btn btn-secondary">
                  <Linkedin size={15} />
                  LinkedIn
                </a>
                <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" className="btn btn-secondary">
                  <Github size={15} />
                  GitHub
                </a>
                <a href="/Estefano-Zappa-CV.pdf" download className="btn btn-secondary">
                  <Download size={15} />
                  {locale === 'es' ? 'Descargar CV (PDF)' : 'Download CV (PDF)'}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>
            © {new Date().getFullYear()} {PROFILE.fullName} · {PROFILE.location}
          </span>
          <span className="mono" style={{ fontSize: '0.78rem' }}>
            {locale === 'es' ? 'Constancia, método y organización.' : 'Consistency, method, and engineering clarity.'}
          </span>
        </div>
      </footer>

      <LiveLabModal project={activeProject} locale={locale} onClose={() => setActiveProject(null)} />
    </div>
  );
}
