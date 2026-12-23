'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  Check,
  ChevronDown,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Github,
  Globe,
  Linkedin,
  Lock,
  Mail,
  Moon,
  Play,
  RotateCcw,
  Sun,
} from 'lucide-react';
import { LENS_COPY, PROFILE } from '@/data/profile';
import { PROJECTS } from '@/data/projects';
import type { FocusLens, Locale, ProjectRecord, TechCategory, ThemeMode } from '@/data/types';
import { filterProjects, normalizeLens } from '@/lib/format';
import { computeArriveDelayMs } from '@/lib/motion';
import { AmbientWarpCanvas } from './AmbientWarpCanvas';
import { EngineeringMethodology } from './EngineeringMethodology';
import { ExperienceSection } from './ExperienceSection';
import { HeroArchitectureDemo } from './HeroArchitectureDemo';
import { LiveLabModal } from './LiveLabModal';
import { ProfileCardSection } from './ProfileCardSection';
import { ProjectCardDiagram, getProjectAccentKind } from './ProjectCardDiagram';
import { SpringMetric } from './SpringMetric';
import { WorkstationStage3D } from './WorkstationStage3D';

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

const LENSES: FocusLens[] = ['all', 'cloud', 'fintech', 'ai'];

export function PortfolioApp() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const themeHydratedRef = useRef(false);
  const localeHydratedRef = useRef(false);
  const otherDetailsRef = useRef<HTMLDetailsElement | null>(null);
  const otherBodyRef = useRef<HTMLDivElement | null>(null);
  const detailsAnimRef = useRef<Animation | null>(null);

  const [lens, setLens] = useState<FocusLens>(normalizeLens(searchParams.get('focus')));
  const [copiedLink, setCopiedLink] = useState(false);
  const [copyLinkError, setCopyLinkError] = useState(false);
  const [locale, setLocale] = useState<Locale>(searchParams.get('lang') === 'en' ? 'en' : 'es');
  const [theme, setTheme] = useState<ThemeMode>('light');
  const [category, setCategory] = useState<TechCategory>('all');
  const [query, setQuery] = useState('');
  const [activeProject, setActiveProject] = useState<ProjectRecord | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copyEmailError, setCopyEmailError] = useState(false);
  const [otherOpen, setOtherOpen] = useState(false);
  const [isInsideFrame, setIsInsideFrame] = useState(false);

  useEffect(() => {
    try {
      setIsInsideFrame(window.self !== window.top);
    } catch {
      setIsInsideFrame(true);
    }
  }, []);

  // Hidrata el tema sin pisar localStorage ni causar flash de tema claro en mount
  useEffect(() => {
    const saved = document.documentElement.getAttribute('data-theme');
    if (saved === 'dark' || saved === 'light') {
      setTheme(saved);
    }
    themeHydratedRef.current = true;
  }, []);

  useEffect(() => {
    if (!themeHydratedRef.current) return;
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem('ez-theme', theme);
    } catch {
      // ignore storage restrictions
    }
  }, [theme]);

  // Hidrata y persiste idioma ES/EN y sincroniza <html lang>
  useEffect(() => {
    const paramLang = searchParams.get('lang');
    if (paramLang === 'en' || paramLang === 'es') {
      setLocale(paramLang);
    } else {
      try {
        const storedLang = window.localStorage.getItem('ez-locale');
        if (storedLang === 'en' || storedLang === 'es') {
          setLocale(storedLang);
        }
      } catch {
        // ignore storage restrictions
      }
    }
    localeHydratedRef.current = true;
  }, [searchParams]);

  useEffect(() => {
    document.documentElement.lang = locale;
    if (!localeHydratedRef.current) return;
    try {
      window.localStorage.setItem('ez-locale', locale);
    } catch {
      // ignore storage restrictions
    }
  }, [locale]);

  useEffect(() => {
    setLens(normalizeLens(searchParams.get('focus')));
  }, [searchParams]);

  // Entrance cascade estilo arrive.rs (ytm-rs): revela inmediatamente lo visible o al filtrar
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const items = Array.from(document.querySelectorAll<HTMLElement>('[data-arrive]'));
    if (items.length === 0) return;

    const filterActive = category !== 'all' || query.trim().length > 0 || lens !== 'all';
    if (reduced || filterActive || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-in'));
      return;
    }

    const vh = window.innerHeight || 900;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '120px 0px 120px 0px', threshold: 0 },
    );

    items.forEach((el) => {
      if (el.classList.contains('is-in')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < vh + 120) {
        el.classList.add('is-in');
      } else {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [lens, category, query]);

  const handleToggleLocale = () => {
    const nextLocale: Locale = locale === 'es' ? 'en' : 'es';
    setLocale(nextLocale);
    const params = new URLSearchParams(searchParams.toString());
    if (nextLocale === 'es') {
      params.delete('lang');
    } else {
      params.set('lang', 'en');
    }
    const qs = params.toString();
    router.replace(qs ? `/?${qs}` : '/', { scroll: false });
  };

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
    try {
      const url = new URL(window.location.href);
      if (lens === 'all') {
        url.searchParams.delete('focus');
      } else {
        url.searchParams.set('focus', lens);
      }
      if (locale === 'en') {
        url.searchParams.set('lang', 'en');
      } else {
        url.searchParams.delete('lang');
      }
      await navigator.clipboard.writeText(url.toString());
      setCopyLinkError(false);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      setCopyLinkError(true);
      window.setTimeout(() => setCopyLinkError(false), 2600);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopyEmailError(false);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopyEmailError(true);
      window.setTimeout(() => setCopyEmailError(false), 2600);
    }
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

  const shouldForceOtherOpen = flagshipProjects.length === 0 || Boolean(query.trim());

  // Abre automáticamente la tabla cuando una búsqueda o filtro solo devuelve "Otros proyectos"
  useEffect(() => {
    if (!shouldForceOtherOpen) return;
    setOtherOpen(true);
    if (otherDetailsRef.current) {
      otherDetailsRef.current.open = true;
    }
  }, [shouldForceOtherOpen]);

  // Acordeón suave bidireccional con Web Animations API (mantiene details.open hasta onfinish al cerrar)
  const handleToggleOtherProjects = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    const details = otherDetailsRef.current;
    const body = otherBodyRef.current;
    if (!details || !body) return;

    const nextOpen = !otherOpen;
    const fromHeight = details.open ? body.getBoundingClientRect().height : 0;
    detailsAnimRef.current?.cancel();

    setOtherOpen(nextOpen);
    if (nextOpen) {
      details.open = true;
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof body.animate !== 'function') {
      details.open = nextOpen;
      return;
    }

    const targetHeight = nextOpen ? body.scrollHeight : 0;
    const anim = body.animate(
      [
        { height: `${fromHeight}px`, opacity: nextOpen ? 0.65 : 1 },
        { height: `${targetHeight}px`, opacity: nextOpen ? 1 : 0.35 },
      ],
      { duration: 340, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
    );
    detailsAnimRef.current = anim;
    anim.onfinish = () => {
      detailsAnimRef.current = null;
      if (!nextOpen && details) {
        details.open = false;
      }
    };
  };

  const isOtherExpanded = otherOpen;

  const lensCopy = LENS_COPY[lens];
  const cvHref = `/cv?focus=${lens}&lang=${locale}`;
  const projectHrefSuffix = `?focus=${lens}&lang=${locale}`;

  if (isInsideFrame) {
    return (
      <main
        style={{
          minHeight: '100dvh',
          display: 'grid',
          placeItems: 'center',
          padding: 24,
          background: 'var(--bg-canvas)',
        }}
      >
        <div
          className="surface-card"
          style={{ maxWidth: 460, padding: 28, textAlign: 'center', display: 'grid', gap: 12 }}
        >
          <p className="eyebrow" style={{ margin: 0, justifyContent: 'center' }}>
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
      {/* Floating Glassmorphic Pill Header */}
      <header className="site-header-float">
        <div className="site-header-pill">
          <a href="#top" className="brand-mark">
            <span className="brand-monogram">EZ</span>
            <span>{PROFILE.fullName}</span>
          </a>

          <nav
            className="nav-links"
            aria-label={locale === 'es' ? 'Navegación principal' : 'Main navigation'}
          >
            <a href="#about">{locale === 'es' ? 'Sobre mí' : 'About'}</a>
            <a href="#experience">{locale === 'es' ? 'Trayectoria' : 'Experience'}</a>
            <a href="#studio-3d">{locale === 'es' ? 'Estudio 3D' : '3D Studio'}</a>
            <a href="#projects">{locale === 'es' ? 'Casos y Demos' : 'Cases & Demos'}</a>
            <a href="#methodology">{locale === 'es' ? 'CI/CD y Calidad' : 'CI/CD & Quality'}</a>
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
              onClick={handleToggleLocale}
              aria-label={
                locale === 'es' ? 'Idioma actual español. Cambiar a inglés' : 'Current language English. Switch to Spanish'
              }
              title={locale === 'es' ? 'Switch to EN' : 'Cambiar a ES'}
            >
              <Globe size={14} />
              {locale === 'es' ? 'ES → EN' : 'EN → ES'}
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              aria-label={
                locale === 'es' ? 'Cambiar tema claro u oscuro' : 'Toggle light or dark theme'
              }
            >
              {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
            </button>
          </div>
        </div>
      </header>

      {/* Compact Shareable Role Focus Lens Strip */}
      <div className="container lens-bar-wrap">
        <div className="lens-bar">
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
              : copyLinkError
                ? locale === 'es'
                  ? 'No se pudo copiar'
                  : 'Copy failed'
                : locale === 'es'
                  ? 'Copiar link con este enfoque'
                  : 'Copy focused link'}
          </button>
        </div>
      </div>

      <main id="top">
        {/* Hero with Live Architecture Showcase */}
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
            </div>

            <HeroArchitectureDemo locale={locale} lens={lens} />
          </div>
        </section>

        {/* Simplified Glassmorphic Profile Card ("Sobre mí" — 3 Key Facts + Top Case CTA) */}
        <ProfileCardSection locale={locale} lens={lens} />

        {/* Experience & Education ("Trayectoria" arriba junto a Sobre mí) */}
        <ExperienceSection locale={locale} lens={lens} />

        {/* Interactive 3D Hardware Workstation Stage */}
        <WorkstationStage3D
          projects={flagshipProjects.length > 0 ? flagshipProjects : visibleProjects.slice(0, 5)}
          locale={locale}
          theme={theme}
          onExpandLiveLab={setActiveProject}
        />

        {/* Curated Catalog + Live Lab */}
        <section id="projects" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <p className="eyebrow">
                  {locale === 'es'
                    ? 'Casos de Ingeniería & Live Lab'
                    : 'Engineering Cases & Live Lab'}
                </p>
                <h2 className="section-title">
                  {locale === 'es'
                    ? 'Casos principales con ficha guiada'
                    : 'Flagship cases with guided walkthroughs'}
                </h2>
                <p className="section-subtitle">
                  {locale === 'es'
                    ? 'Cada caso principal incluye resumen en 30 s, guía para probar en 60 s, decisiones técnicas, retos y resultados con fuente.'
                    : 'Each flagship case includes a 30s summary, 60s try-it guide, technical decisions, challenges, and sourced results.'}
                </p>
              </div>
            </div>

            <div className="catalog-controls">
              <div
                className="filter-tabs"
                role="group"
                aria-label={
                  locale === 'es' ? 'Filtrar proyectos por categoría' : 'Filter projects by category'
                }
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

            <p className="sr-only" aria-live="polite">
              {locale === 'es'
                ? `${visibleProjects.length} proyectos visibles`
                : `${visibleProjects.length} visible projects`}
            </p>

            {visibleProjects.length === 0 && (
              <div className="surface-card empty-search-state" role="status">
                <p style={{ margin: 0, fontWeight: 600, fontSize: '0.98rem' }}>
                  {locale === 'es'
                    ? 'No encontramos proyectos con esos filtros.'
                    : 'No projects match those filters.'}
                </p>
                <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
                  {locale === 'es'
                    ? 'Probá limpiar la búsqueda o cambiar la categoría/enfoque.'
                    : 'Try clearing the search query or switching category/focus.'}
                </p>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    setQuery('');
                    setCategory('all');
                    if (lens !== 'all') handleSelectLens('all');
                  }}
                >
                  <RotateCcw size={13} />
                  {locale === 'es' ? 'Limpiar filtros' : 'Reset filters'}
                </button>
              </div>
            )}

            {flagshipProjects.length > 0 && (
              <>
                <div style={{ marginBottom: 16 }}>
                  <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 700 }}>
                    {locale === 'es'
                      ? `Casos Principales (${flagshipProjects.length})`
                      : `Flagship Engineering Cases (${flagshipProjects.length})`}
                  </h3>
                  <p style={{ margin: '4px 0 0', fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                    {locale === 'es'
                      ? 'Resumen claro sin jerga técnica. Hacé clic en cualquier tarjeta para abrir el caso completo (2 min de lectura).'
                      : 'Plain-language summaries upfront. Click anywhere on a card to read the full guided case (2 min read).'}
                  </p>
                </div>

                <div className="projects-grid">
                  {flagshipProjects.map((project, idx) => {
                    const accentKind = getProjectAccentKind(project);
                    const categoryTagClass =
                      accentKind === 'cloud'
                        ? 'tag-teal'
                        : accentKind === 'fintech'
                          ? 'tag-watermelon'
                          : 'tag-emerald';
                    const categoryLabel =
                      accentKind === 'cloud'
                        ? locale === 'es'
                          ? 'Cloud & Datos'
                          : 'Cloud & Data'
                        : accentKind === 'fintech'
                          ? locale === 'es'
                            ? 'Producto & Fintech'
                            : 'Product & Fintech'
                          : locale === 'es'
                            ? 'IA & Automatización'
                            : 'AI & Automation';
                    const displayTitle =
                      locale === 'en' && project.titleEn ? project.titleEn : project.title;

                    return (
                      <article
                        key={project.id}
                        className="project-card rise"
                        data-accent={accentKind}
                        data-glow="true"
                        data-arrive=""
                        style={{
                          ['--arrive-delay' as string]: `${computeArriveDelayMs(idx, 60, 6)}ms`,
                        }}
                      >
                        <ProjectCardDiagram project={project} locale={locale} />

                        <div className="project-card-body">
                          <div className="project-card-top">
                            <div style={{ minWidth: 0 }}>
                              <div
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: 6,
                                  flexWrap: 'wrap',
                                  marginBottom: 8,
                                }}
                              >
                                <span className="tag mono tabular">{project.year}</span>
                                <span className={`tag ${categoryTagClass}`}>{categoryLabel}</span>
                                {project.isPrivateRepo ? (
                                  <span className="tag tag-watermelon">
                                    <Lock size={11} />
                                    {locale === 'es' ? 'Código privado' : 'Private code'}
                                  </span>
                                ) : (
                                  project.repoUrl && (
                                    <span className="tag">
                                      {locale === 'es' ? 'Código abierto' : 'Open source'}
                                    </span>
                                  )
                                )}
                              </div>
                              <h3 className="project-title">
                                <Link
                                  href={`/projects/${project.slug}${projectHrefSuffix}`}
                                  className="project-card-stretch-link"
                                  data-cursor="pill"
                                  data-cursor-label={locale === 'es' ? 'Leer caso' : 'Read case'}
                                >
                                  {displayTitle}
                                </Link>
                              </h3>
                            </div>
                          </div>

                          <p className="project-summary">
                            {(project.plainSummary ?? project.problemAndImpact)[locale]}
                          </p>

                          <div className="project-card-footer-stack">
                            <div className="project-role-box">
                              <strong style={{ color: 'var(--ink-primary)' }}>
                                {locale === 'es' ? 'Mi aporte: ' : 'My role: '}
                              </strong>
                              {(project.plainRole ?? project.myRole)[locale]}
                            </div>

                            <div className="project-metrics">
                              {project.metrics.map((m) => (
                                <div key={m.label.es} className="project-metric-item">
                                  <SpringMetric value={m.value} className="project-metric-val tabular" />
                                  <span className="project-metric-lbl">{m.label[locale]}</span>
                                </div>
                              ))}
                            </div>

                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                              {project.stack.slice(0, 3).map((tech) => (
                                <span key={tech} className="tag" style={{ fontSize: '0.7rem' }}>
                                  {tech}
                                </span>
                              ))}
                              {project.stack.length > 3 && (
                                <span className="tag mono tabular" style={{ fontSize: '0.69rem' }}>
                                  +{project.stack.length - 3}
                                </span>
                              )}
                            </div>

                            <div className="project-actions">
                              <Link
                                href={`/projects/${project.slug}${projectHrefSuffix}`}
                                className="btn btn-primary btn-sm"
                                data-cursor="pill"
                                data-cursor-label={locale === 'es' ? 'Leer caso' : 'Read case'}
                              >
                                <FileText size={13} />
                                {locale === 'es' ? 'Leer caso guiado' : 'Read guided case'}
                              </Link>

                              <button
                                type="button"
                                className="btn btn-secondary btn-sm"
                                data-cursor="pill"
                                data-cursor-label={locale === 'es' ? 'Ver demo' : 'View demo'}
                                onClick={() => setActiveProject(project)}
                              >
                                <Play size={13} />
                                Live Lab
                              </button>

                              {project.repoUrl && (
                                <a
                                  href={project.repoUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="btn btn-ghost btn-sm"
                                  data-cursor="pill"
                                  data-cursor-label={locale === 'es' ? 'Abrir' : 'Open'}
                                >
                                  <Github size={13} />
                                  Repo
                                </a>
                              )}
                            </div>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </>
            )}

            {otherProjects.length > 0 && (
              <details
                ref={otherDetailsRef}
                className="surface-card other-projects-details"
                style={{ marginTop: flagshipProjects.length > 0 ? 32 : 0 }}
              >
                <summary
                  className="other-projects-summary"
                  onClick={handleToggleOtherProjects}
                >
                  <span>
                    {locale === 'es'
                      ? `Otros proyectos, utilidades operativas y demos académicas (${otherProjects.length})`
                      : `Other projects, operational tools & academic demos (${otherProjects.length})`}
                  </span>
                  <span className="tag tag-emerald other-projects-toggle-tag">
                    {isOtherExpanded
                      ? locale === 'es'
                        ? 'Ocultar tabla'
                        : 'Hide table'
                      : locale === 'es'
                        ? 'Ver tabla completa'
                        : 'Show full table'}
                    <ChevronDown size={13} className={`details-chevron ${isOtherExpanded ? 'is-open' : ''}`} />
                  </span>
                </summary>

                <div ref={otherBodyRef} className="other-projects-body">
                  <p
                    style={{
                      margin: '10px 0 14px',
                      fontSize: '0.84rem',
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    {locale === 'es'
                      ? 'Incluye herramientas de infraestructura sanitizadas, proyectos universitarios en equipo y utilidades web. Hacé clic en "Demo" para probarlos.'
                      : 'Includes sanitized infrastructure tools, team university projects, and web utilities. Click "Demo" to inspect.'}
                  </p>

                  <div style={{ overflowX: 'auto' }}>
                    <table
                      style={{
                        width: '100%',
                        borderCollapse: 'collapse',
                        fontSize: '0.84rem',
                        minWidth: 620,
                      }}
                    >
                      <thead>
                        <tr
                          style={{
                            borderBottom: '1px solid var(--border-strong)',
                            textAlign: 'left',
                            color: 'var(--ink-muted)',
                          }}
                        >
                          <th style={{ padding: '10px 8px' }}>
                            {locale === 'es' ? 'Proyecto' : 'Project'}
                          </th>
                          <th style={{ padding: '10px 8px' }}>{locale === 'es' ? 'Año' : 'Year'}</th>
                          <th style={{ padding: '10px 8px' }}>Stack</th>
                          <th style={{ padding: '10px 8px', textAlign: 'right' }}>
                            {locale === 'es' ? 'Acciones' : 'Actions'}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {otherProjects.map((project) => (
                          <tr
                            key={project.id}
                            style={{ borderBottom: '1px solid var(--border-subtle)' }}
                          >
                            <td style={{ padding: '12px 8px' }}>
                              <div style={{ fontWeight: 600 }}>
                                {locale === 'en' && project.titleEn ? project.titleEn : project.title}
                              </div>
                              <div
                                style={{
                                  fontSize: '0.78rem',
                                  color: 'var(--ink-secondary)',
                                  marginTop: 2,
                                }}
                              >
                                {project.subtitle[locale]}
                              </div>
                            </td>
                            <td
                              className="mono tabular"
                              style={{
                                padding: '12px 8px',
                                whiteSpace: 'nowrap',
                                color: 'var(--ink-muted)',
                              }}
                            >
                              {project.year}
                            </td>
                            <td style={{ padding: '12px 8px' }}>
                              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                                {project.stack.slice(0, 3).map((tech) => (
                                  <span key={tech} className="tag" style={{ fontSize: '0.72rem' }}>
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            </td>
                            <td
                              style={{ padding: '12px 8px', textAlign: 'right', whiteSpace: 'nowrap' }}
                            >
                              <div style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}>
                                <button
                                  type="button"
                                  className="btn btn-secondary btn-sm"
                                  data-cursor="pill"
                                  data-cursor-label={locale === 'es' ? 'Ver demo' : 'View demo'}
                                  onClick={() => setActiveProject(project)}
                                >
                                  <Play size={12} />
                                  Demo
                                </button>
                                {project.repoUrl && (
                                  <a
                                    href={project.repoUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="btn btn-ghost btn-sm"
                                  >
                                    <Github size={12} />
                                    Repo
                                  </a>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </details>
            )}
          </div>
        </section>

        {/* CI/CD & Quality Methodology */}
        <EngineeringMethodology locale={locale} />

        {/* Highlighted Forest-Emerald Contact Closing Block with Kawarp shader & Border Beam */}
        <section id="contact" className="section" style={{ borderBottom: 'none' }}>
          <div className="container">
            <div className="contact-highlight-card border-beam-host rise" data-arrive="" data-cursor-theme="dark">
              <AmbientWarpCanvas />
              <span className="border-beam" aria-hidden="true" />
              <div className="contact-highlight-inner">
                <p className="contact-eyebrow">
                  <span className="live-pulse-dot" aria-hidden="true" />
                  {locale === 'es'
                    ? 'Disponibilidad inmediata · UTC-3'
                    : 'Available Immediately · UTC-3'}
                </p>
                <h2 className="contact-title">
                  {locale === 'es'
                    ? '¿Buscás un perfil práctico en Frontend Next.js/TS, AWS Cloud o Backend/MCP?'
                    : 'Looking for hands-on Next.js/TS, AWS Cloud, or Backend/MCP engineering?'}
                </h2>
                <p className="contact-subtitle">
                  {locale === 'es'
                    ? 'Disponible para sumar horas dedicadas, revisar código con criterio y entregar soluciones confiables desde la primera semana.'
                    : 'Ready to ramp fast, review code with rigor, and ship reliable systems from week one.'}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  <a href={`mailto:${PROFILE.email}`} className="btn btn-contact-primary">
                    <Mail size={15} />
                    {locale === 'es' ? 'Escribir por email' : 'Send an email'}
                  </a>
                  <button type="button" className="btn btn-contact-glass" onClick={handleCopyEmail}>
                    {copiedEmail ? <Check size={15} /> : <Copy size={15} />}
                    {copiedEmail
                      ? locale === 'es'
                        ? 'Email copiado'
                        : 'Email copied'
                      : copyEmailError
                        ? locale === 'es'
                          ? 'No se pudo copiar'
                          : 'Copy failed'
                        : PROFILE.email}
                  </button>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-contact-glass"
                  >
                    <Linkedin size={15} />
                    LinkedIn
                  </a>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-contact-glass"
                  >
                    <Github size={15} />
                    GitHub
                  </a>
                  <a
                    href="/Estefano-Zappa-CV.pdf"
                    download
                    className="btn btn-contact-glass"
                  >
                    <Download size={15} />
                    {locale === 'es' ? 'Descargar CV (PDF)' : 'Download CV (PDF)'}
                  </a>
                </div>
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
            {locale === 'es'
              ? 'Constancia, método y organización.'
              : 'Consistency, method, and engineering clarity.'}
          </span>
        </div>
      </footer>

      <LiveLabModal
        project={activeProject}
        locale={locale}
        onClose={() => setActiveProject(null)}
      />
    </div>
  );
}
