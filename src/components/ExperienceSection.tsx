'use client';

import { EDUCATION, EXPERIENCES } from '@/data/profile';
import type { FocusLens, Locale } from '@/data/types';

interface ExperienceSectionProps {
  locale: Locale;
  lens: FocusLens;
}

export function ExperienceSection({ locale, lens }: ExperienceSectionProps) {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="eyebrow">{locale === 'es' ? 'Trayectoria real' : 'Verified Experience'}</p>
            <h2 className="section-title">
              {locale === 'es'
                ? 'Infraestructura, Investigación IA & Entrega Cloud'
                : 'Infrastructure, AI Research & Cloud Delivery'}
            </h2>
          </div>
        </div>

        <div className="timeline">
          {EXPERIENCES.map((item) => {
            const highlighted = lens !== 'all' && item.focusTags.includes(lens);
            return (
              <article
                key={item.id}
                className="timeline-item"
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

        <div style={{ marginTop: 28, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 16 }}>
          {EDUCATION.map((edu) => (
            <article key={edu.institution} className="surface-card">
              <div className="mono" style={{ fontSize: '0.75rem', color: 'var(--accent-amber-ink)' }}>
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
    </section>
  );
}
