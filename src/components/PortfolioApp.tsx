'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  Check,
  Copy,
  ExternalLink,
  FileText,
  Github,
  Globe,
  Linkedin,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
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

const LENSES: FocusLens[] = ['all', 'fintech', 'cloud', 'ai'];

const CATEGORY_TABS: Array<{ id: TechCategory; es: string; en: string }> = [
  { id: 'all', es: 'Todos (17)', en: 'All (17)' },
  { id: 'nextjs-ts', es: 'Next.js & TypeScript', en: 'Next.js & TypeScript' },
  { id: 'claude-ai', es: 'Claude Code & MCP', en: 'Claude Code & MCP' },
  { id: 'aws-cloud', es: 'AWS Cloud & Infra', en: 'AWS Cloud & Infra' },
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

  useEffect(() => {
    setLens(normalizeLens(searchParams.get('focus')));
  }, [searchParams]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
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

  const lensCopy = LENS_COPY[lens];
  const whatsappUrl = `https://wa.me/${PROFILE.whatsappNumber}?text=${encodeURIComponent(
    locale === 'es'
      ? 'Hola Estéfano, vi tu portafolio y me gustaría conversar sobre una oportunidad.'
      : 'Hi Estéfano, I reviewed your portfolio and would like to connect about an opportunity.',
  )}`;

  const cvHref = `/cv?focus=${lens}&lang=${locale}`;

  return (
    <div>
      {/* Sticky Header */}
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="brand-mark">
            <span className="brand-monogram">EZ</span>
            <span>{PROFILE.fullName}</span>
          </a>

          <nav className="nav-links" aria-label="Main navigation">
            <a href="#studio-3d">{locale === 'es' ? 'Estudio 3D' : '3D Studio'}</a>
            <a href="#projects">{locale === 'es' ? 'Catálogo' : 'Catalog'}</a>
            <a href="#methodology">{locale === 'es' ? 'Claude Code & Calidad' : 'Claude Code & Quality'}</a>
            <a href="#experience">{locale === 'es' ? 'Experiencia' : 'Experience'}</a>
            <a href="#contact">{locale === 'es' ? 'Contacto' : 'Contact'}</a>
          </nav>

          <div className="header-actions">
            <Link href={cvHref} className="btn btn-secondary btn-sm">
              <FileText size={14} />
              CV PDF
            </Link>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setLocale((l) => (l === 'es' ? 'en' : 'es'))}
              aria-label="Toggle language"
            >
              <Globe size={14} />
              {locale.toUpperCase()}
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              aria-label="Toggle color theme"
            >
              {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
            </button>
          </div>
        </div>
      </header>

      {/* Shareable Role Focus Lens Bar */}
      <div className="lens-bar-wrap">
        <div className="container lens-bar">
          <div className="lens-group" role="tablist" aria-label="Role focus lens">
            <span className="lens-label">{locale === 'es' ? 'Enfoque:' : 'Focus:'}</span>
            {LENSES.map((item) => (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={lens === item}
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
                <a href="#studio-3d" className="btn btn-primary">
                  <Play size={15} />
                  {locale === 'es' ? 'Explorar PCs 3D (17 proyectos)' : 'Explore 3D PCs (17 projects)'}
                </a>
                <Link href={cvHref} className="btn btn-secondary">
                  <FileText size={15} />
                  {locale === 'es' ? 'CV adaptado a este rol' : 'Role-Tailored CV'}
                </Link>
                <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn btn-secondary">
                  <MessageCircle size={15} />
                  WhatsApp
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

            <aside className="hero-side-card" aria-label="Verified engineering highlights">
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
                  'Next.js 15/16',
                  'TypeScript (Strict)',
                  'React 19',
                  'Claude Code & SDD',
                  'MCP Servers',
                  'AWS Lambda/S3/SSM',
                  'Supabase RLS',
                  'Docker',
                  'PostgreSQL',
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
              <div className="filter-tabs" role="group" aria-label="Category filter">
                {CATEGORY_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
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
                    ? 'Buscar por tecnología, AWS, Claude, Next.js...'
                    : 'Search stack, AWS, Claude, Next.js...'
                }
                className="search-input"
                aria-label="Search projects"
              />
            </div>

            <div className="projects-grid">
              {visibleProjects.map((project) => (
                <article key={project.id} className="project-card">
                  <div className="project-card-top">
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', marginBottom: 6 }}>
                        <span className="tag mono">{project.year}</span>
                        {project.featured && (
                          <span className="tag tag-emerald">
                            {locale === 'es' ? 'Destacado' : 'Featured'}
                          </span>
                        )}
                        {project.isPrivateRepo && (
                          <span className="tag tag-amber">
                            <Lock size={11} />
                            {locale === 'es' ? 'Privado' : 'Private'}
                          </span>
                        )}
                      </div>
                      <h3 className="project-title">{project.title}</h3>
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
        </section>

        {/* Claude Code & Fintech Quality Methodology */}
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
                  ? '¿Buscás alguien que empuje fuerte en Frontend Next.js/TS, Claude Code o Cloud?'
                  : 'Looking for high-ownership Next.js/TS, Claude Code, or Cloud engineering?'}
              </h2>
              <p className="section-subtitle" style={{ marginBottom: 22 }}>
                {locale === 'es'
                  ? 'Disponible para sumar horas dedicadas, aprender rápido, auditar código con criterio y entregar features confiables desde la primera semana.'
                  : 'Ready to ramp fast, review AI-assisted code with rigor, and ship reliable features from week one.'}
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
                <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn btn-secondary">
                  <MessageCircle size={15} />
                  {PROFILE.whatsappDisplay}
                </a>
                <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer" className="btn btn-secondary">
                  <Linkedin size={15} />
                  LinkedIn
                </a>
                <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" className="btn btn-secondary">
                  <Github size={15} />
                  GitHub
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
