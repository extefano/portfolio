'use client';

import Link from 'next/link';
import { ArrowRight, Briefcase, Clock, Code2, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '@/data/profile';
import type { FocusLens, Locale } from '@/data/types';

interface ProfileCardSectionProps {
  locale: Locale;
  lens: FocusLens;
}

const TOP_CASE_BY_LENS: Record<
  FocusLens,
  {
    slug: string;
    label: Record<Locale, string>;
  }
> = {
  all: {
    slug: 'olist-aws-cloud',
    label: {
      es: 'Ver mejor caso: Olist AWS Cloud',
      en: 'Read top case: Olist AWS Cloud',
    },
  },
  cloud: {
    slug: 'olist-aws-cloud',
    label: {
      es: 'Ver mejor caso: Olist AWS Cloud',
      en: 'Read top case: Olist AWS Cloud',
    },
  },
  fintech: {
    slug: 'muunar-escrow',
    label: {
      es: 'Ver mejor caso: Muunar Escrow USDC',
      en: 'Read top case: Muunar USDC Escrow',
    },
  },
  ai: {
    slug: 'analyxer-claude-code',
    label: {
      es: 'Ver mejor caso: AnalyXer Claude Code',
      en: 'Read top case: AnalyXer Claude Code',
    },
  },
};

export function ProfileCardSection({ locale, lens }: ProfileCardSectionProps) {
  const topCase = TOP_CASE_BY_LENS[lens];

  return (
    <section
      id="about"
      className="about-section"
      aria-label={locale === 'es' ? 'Sobre mí y resumen de perfil' : 'About me and profile summary'}
    >
      <div className="container">
        <div className="profile-card-clean">
          <div className="profile-card-header">
            <div className="profile-identity">
              <span className="profile-avatar" aria-hidden="true">
                EZ
              </span>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                  <h2 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 750, letterSpacing: '-0.02em' }}>
                    {PROFILE.fullName}
                  </h2>
                  <span className="tag tag-watermelon">
                    {locale === 'es' ? 'Sobre mí · Resumen clave' : 'About me · Key snapshot'}
                  </span>
                </div>
                <div
                  style={{
                    marginTop: 4,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    flexWrap: 'wrap',
                    fontSize: '0.82rem',
                    color: 'var(--ink-muted)',
                  }}
                >
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
                  >
                    <Github size={13} />
                    github.com/extefano
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
                  >
                    <Linkedin size={13} />
                    in/estefanozappa
                  </a>
                </div>
              </div>
            </div>

            <Link href={`/projects/${topCase.slug}`} className="btn btn-primary">
              {topCase.label[locale]}
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="profile-facts-grid">
            <div className="profile-fact-item">
              <span className="profile-fact-label">
                <Briefcase size={13} style={{ color: 'var(--accent-emerald)' }} />
                {locale === 'es' ? 'Rol actual' : 'Current Role'}
              </span>
              <div className="profile-fact-value">
                {locale === 'es'
                  ? 'Full-Stack Next.js/TS & AWS Cloud'
                  : 'Full-Stack Next.js/TS & AWS Cloud'}
              </div>
              <div className="profile-fact-sub">
                {locale === 'es'
                  ? 'Personal de Sistemas (Catastro Corrientes) · Ing. en Sistemas UTN (avanzado)'
                  : 'Systems Specialist (Catastro Corrientes) · Senior Systems Eng. Student (UTN)'}
              </div>
            </div>

            <div className="profile-fact-item">
              <span className="profile-fact-label">
                <Code2 size={13} style={{ color: 'var(--accent-emerald)' }} />
                {locale === 'es' ? 'Stack principal' : 'Core Stack'}
              </span>
              <div className="profile-fact-value">
                Next.js · TypeScript Estricto · AWS
              </div>
              <div className="profile-fact-sub">
                {locale === 'es'
                  ? 'Lambda, S3, OIDC/SSM, PostgreSQL/PostGIS, Docker, Claude Code y MCP'
                  : 'Lambda, S3, OIDC/SSM, PostgreSQL/PostGIS, Docker, Claude Code & MCP'}
              </div>
            </div>

            <div className="profile-fact-item">
              <span className="profile-fact-label">
                <Clock size={13} style={{ color: 'var(--accent-emerald)' }} />
                {locale === 'es' ? 'Disponibilidad y horario' : 'Availability & Timezone'}
              </span>
              <div className="profile-fact-value tabular">
                {locale === 'es'
                  ? 'Disponibilidad inmediata · UTC-3'
                  : 'Available immediately · UTC-3'}
              </div>
              <div className="profile-fact-sub">
                {locale === 'es'
                  ? 'Argentina (overlap horario US Eastern) · Inglés B2 técnico'
                  : 'Argentina (full US Eastern overlap) · B2 Working English'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
