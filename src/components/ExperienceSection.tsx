'use client';

import { ArrowUpRight, Briefcase, GraduationCap, Linkedin, MapPin } from 'lucide-react';
import { EDUCATION, EXPERIENCES, LINKEDIN_PREVIEW } from '@/data/profile';
import type { FocusLens, Locale } from '@/data/types';

interface ExperienceSectionProps {
  locale: Locale;
  lens: FocusLens;
}

export function ExperienceSection({ locale, lens }: ExperienceSectionProps) {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="experience-layout">
          {/* Columna izquierda: Sobre mí + Preview de LinkedIn */}
          <aside className="experience-sidebar">
            <div className="experience-intro">
              <p className="eyebrow eyebrow-watermelon">
                {locale === 'es' ? 'Sobre mí · Trayectoria' : 'About · Track Record'}
              </p>
              <h2 className="section-title">
                {locale === 'es'
                  ? 'De infraestructura crítica a producto web y cloud en producción'
                  : 'From critical infrastructure to production web & cloud software'}
              </h2>
              <p className="experience-copy">
                {locale === 'es'
                  ? 'Trabajo en el cruce entre ingeniería de software, cloud y operación real. Con base en Argentina (UTC-3, overlap con US Eastern) e inglés B2, colaboro con equipos locales e internacionales priorizando ownership end-to-end, código tipado y entregas medibles.'
                  : 'I operate at the intersection of software engineering, cloud architecture, and real-world operations. Based in Argentina (UTC-3, US Eastern overlap) with B2 English, I partner with local and distributed teams focused on end-to-end ownership, strict typing, and measurable delivery.'}
              </p>
              <div className="experience-market-pills">
                <span className="tag tag-teal">
                  {locale === 'es' ? 'Remoto AR / LATAM / Global' : 'Remote LATAM / Global'}
                </span>
                <span className="tag">
                  {locale === 'es' ? 'Overlap US Eastern · UTC-3' : 'US Eastern Overlap · UTC-3'}
                </span>
                <span className="tag">
                  {locale === 'es' ? 'Inglés B2 · Working proficiency' : 'B2 English · Working proficiency'}
                </span>
              </div>
            </div>

            <article
              className="linkedin-card"
              data-cursor="spotlight"
              aria-label={locale === 'es' ? 'Vista previa de LinkedIn' : 'LinkedIn profile preview'}
            >
              <div className="linkedin-card-banner">
                {LINKEDIN_PREVIEW.bannerSrc ? (
                  <img
                    src={LINKEDIN_PREVIEW.bannerSrc}
                    alt={locale === 'es' ? 'Banner de perfil de LinkedIn' : 'LinkedIn profile banner'}
                    width={420}
                    height={112}
                    className="linkedin-card-banner-img"
                  />
                ) : (
                  <div className="linkedin-card-banner-fallback" aria-hidden="true">
                    <div className="linkedin-banner-grid" />
                    <span className="linkedin-banner-kicker mono">{LINKEDIN_PREVIEW.bannerLabel[locale]}</span>
                  </div>
                )}
                <span className="linkedin-badge">
                  <Linkedin size={12} />
                  LinkedIn
                </span>
              </div>

              <div className="linkedin-card-body">
                <div className="linkedin-card-avatar-row">
                  <div className="linkedin-card-avatar">
                    {LINKEDIN_PREVIEW.avatarSrc ? (
                      <img
                        src={LINKEDIN_PREVIEW.avatarSrc}
                        alt={LINKEDIN_PREVIEW.fullName}
                        width={72}
                        height={72}
                        className="linkedin-card-avatar-img"
                      />
                    ) : (
                      <span aria-hidden="true">EZ</span>
                    )}
                  </div>
                  <span className="linkedin-status-pill">{LINKEDIN_PREVIEW.availability[locale]}</span>
                </div>

                <div className="linkedin-card-identity">
                  <h3>{LINKEDIN_PREVIEW.fullName}</h3>
                  <p className="linkedin-card-headline">{LINKEDIN_PREVIEW.headline[locale]}</p>
                </div>

                <div className="linkedin-card-meta">
                  <span>
                    <MapPin size={13} />
                    {LINKEDIN_PREVIEW.location[locale]}
                  </span>
                  <span>
                    <Briefcase size={13} />
                    {LINKEDIN_PREVIEW.currentRole[locale]}
                  </span>
                  <span>
                    <GraduationCap size={13} />
                    {LINKEDIN_PREVIEW.education[locale]}
                  </span>
                </div>

                <div className="linkedin-card-tags">
                  {LINKEDIN_PREVIEW.highlights[locale].map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="linkedin-card-footer">
                  <span className="mono linkedin-card-handle">{LINKEDIN_PREVIEW.handle}</span>
                  <a
                    href={LINKEDIN_PREVIEW.url}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary btn-sm"
                    data-cursor="pill"
                    data-cursor-label={locale === 'es' ? 'Abrir' : 'Open'}
                  >
                    {locale === 'es' ? 'Ver perfil' : 'View profile'}
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </article>
          </aside>

          {/* Columna derecha: Timeline + Formación */}
          <div className="experience-content">
            <div className="timeline">
              {EXPERIENCES.map((item) => {
                const highlighted = lens !== 'all' && item.focusTags.includes(lens);
                return (
                  <article
                    key={item.id}
                    className="timeline-item"
                    data-cursor="spotlight"
                    style={
                      highlighted
                        ? { borderColor: 'var(--accent-emerald)', background: 'var(--bg-surface-elevated)' }
                        : undefined
                    }
                  >
                    <div>
                      <div className="timeline-period">{item.period[locale]}</div>
                      <div className="timeline-org">{item.organization}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', marginTop: 2 }}>
                        {item.location}
                      </div>
                    </div>
                    <div>
                      <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 700 }}>{item.role[locale]}</h3>
                      <ul className="timeline-bullets">
                        {item.bullets[locale].map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="experience-education-grid">
              {EDUCATION.map((edu) => (
                <article key={edu.institution} className="surface-card" data-cursor="spotlight">
                  <div className="mono" style={{ fontSize: '0.75rem', color: 'var(--accent-watermelon-ink)' }}>
                    {edu.period[locale]}
                  </div>
                  <h3 style={{ marginTop: 6 }}>{edu.degree[locale]}</h3>
                  <div style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--ink-primary)', marginBottom: 6 }}>
                    {edu.institution}
                  </div>
                  <p>{edu.details[locale]}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
