import type { Locale, ProjectRecord } from '@/data/types';

export type CardAccentKind = 'cloud' | 'ai' | 'fintech';

export function getProjectAccentKind(project: ProjectRecord): CardAccentKind {
  if (project.id === 'olist-aws-cloud' || project.categories[0] === 'aws-cloud') {
    return 'cloud';
  }
  if (
    project.id === 'analyxer-claude-code' ||
    project.id === 'mcp-servers-utn' ||
    project.categories[0] === 'claude-ai'
  ) {
    return 'ai';
  }
  return 'fintech';
}

interface ProjectCardDiagramProps {
  project: ProjectRecord;
  locale?: Locale;
}

/**
 * Diagramas de arquitectura adaptativos a tema claro/oscuro mediante CSS tokens
 * (sin cajas blancas fijas en dark mode) y etiquetas localizadas ES/EN.
 */
export function ProjectCardDiagram({ project, locale = 'es' }: ProjectCardDiagramProps) {
  const accent = getProjectAccentKind(project);

  const strokeMain =
    accent === 'cloud'
      ? 'var(--accent-teal)'
      : accent === 'ai'
        ? 'var(--accent-emerald)'
        : 'var(--accent-watermelon-vivid)';
  const inkAccent =
    accent === 'cloud'
      ? 'var(--accent-teal-ink)'
      : accent === 'ai'
        ? 'var(--accent-emerald-ink)'
        : 'var(--diagram-badge-ink-fintech)';
  const fillBadge =
    accent === 'cloud'
      ? 'var(--diagram-badge-cloud)'
      : accent === 'ai'
        ? 'var(--diagram-badge-ai)'
        : 'var(--diagram-badge-fintech)';
  const nodeBg = 'var(--diagram-node-bg)';
  const nodeBorder = 'var(--diagram-node-border)';
  const ink = 'var(--diagram-ink)';
  const inkMuted = 'var(--diagram-ink-muted)';
  const solidInk = '#ffffff';

  const beamColor =
    accent === 'cloud' ? '#0f766e' : accent === 'ai' ? '#10b981' : '#e14968';

  if (project.id === 'olist-aws-cloud') {
    return (
      <div className="project-arch-banner" aria-hidden="true">
        <svg viewBox="0 0 320 96" width="100%" height="96">
          <path d="M 64 48 L 96 48" className="arch-beam-track" />
          <path d="M 150 48 L 174 24" className="arch-beam-track" />
          <path d="M 150 48 L 174 48" className="arch-beam-track" />
          <path d="M 150 48 L 174 72" className="arch-beam-track" />
          <path d="M 224 24 L 246 48" className="arch-beam-track" />
          <path d="M 224 48 L 246 48" className="arch-beam-track" />
          <path d="M 224 72 L 246 48" className="arch-beam-track" />

          <path d="M 64 48 L 96 48" pathLength="1000" stroke={beamColor} className="arch-beam-pulse" style={{ ['--beam-color' as string]: beamColor, ['--beam-dur' as string]: '2.4s', ['--beam-delay' as string]: '0s' }} />
          <path d="M 150 48 L 174 24" pathLength="1000" stroke={beamColor} className="arch-beam-pulse" style={{ ['--beam-color' as string]: beamColor, ['--beam-dur' as string]: '2.6s', ['--beam-delay' as string]: '0.35s' }} />
          <path d="M 150 48 L 174 48" pathLength="1000" stroke={beamColor} className="arch-beam-pulse" style={{ ['--beam-color' as string]: beamColor, ['--beam-dur' as string]: '2.6s', ['--beam-delay' as string]: '0.6s' }} />
          <path d="M 150 48 L 174 72" pathLength="1000" stroke={beamColor} className="arch-beam-pulse" style={{ ['--beam-color' as string]: beamColor, ['--beam-dur' as string]: '2.6s', ['--beam-delay' as string]: '0.85s' }} />
          <path d="M 224 24 L 246 48" pathLength="1000" stroke={beamColor} className="arch-beam-pulse" style={{ ['--beam-color' as string]: beamColor, ['--beam-dur' as string]: '2.6s', ['--beam-delay' as string]: '1.1s' }} />
          <path d="M 224 48 L 246 48" pathLength="1000" stroke={beamColor} className="arch-beam-pulse" style={{ ['--beam-color' as string]: beamColor, ['--beam-dur' as string]: '2.6s', ['--beam-delay' as string]: '1.35s' }} />
          <path d="M 224 72 L 246 48" pathLength="1000" stroke={beamColor} className="arch-beam-pulse" style={{ ['--beam-color' as string]: beamColor, ['--beam-dur' as string]: '2.6s', ['--beam-delay' as string]: '1.6s' }} />

          <rect x="10" y="31" width="54" height="34" rx="8" fill={nodeBg} stroke={nodeBorder} />
          <text x="37" y="46" textAnchor="middle" fontSize="8.8" fontWeight="700" fill={ink}>Supabase</text>
          <text x="37" y="57" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill={inkMuted}>1.55M</text>

          <rect x="96" y="28" width="54" height="40" rx="9" fill={fillBadge} stroke={strokeMain} strokeWidth="1.4" />
          <text x="123" y="45" textAnchor="middle" fontSize="8.8" fontWeight="700" fill={inkAccent}>AWS</text>
          <text x="123" y="57" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill={ink}>Lambda</text>

          <rect x="174" y="12" width="50" height="22" rx="6" fill={nodeBg} stroke={strokeMain} strokeWidth="1.2" />
          <text x="199" y="26" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fontWeight="700" fill={inkAccent}>Bronze</text>

          <rect x="174" y="37" width="50" height="22" rx="6" fill={nodeBg} stroke={strokeMain} strokeWidth="1.2" />
          <text x="199" y="51" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fontWeight="700" fill={inkAccent}>Silver</text>

          <rect x="174" y="62" width="50" height="22" rx="6" fill="#0f766e" />
          <text x="199" y="76" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fontWeight="700" fill={solidInk}>S3 Gold</text>

          <rect x="246" y="26" width="64" height="44" rx="9" fill={nodeBg} stroke={nodeBorder} />
          <text x="278" y="45" textAnchor="middle" fontSize="8.6" fontWeight="700" fill={ink}>PG16 DW</text>
          <text x="278" y="58" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill={inkAccent}>+ Bedrock</text>
        </svg>
      </div>
    );
  }

  if (project.id === 'analyxer-claude-code') {
    return (
      <div className="project-arch-banner" aria-hidden="true">
        <svg viewBox="0 0 320 96" width="100%" height="96">
          <path d="M 66 48 L 94 48" className="arch-beam-track" />
          <path d="M 148 48 C 164 48, 164 26, 178 26" className="arch-beam-track" />
          <path d="M 148 48 C 164 48, 164 70, 178 70" className="arch-beam-track" />
          <path d="M 234 26 C 246 26, 246 48, 256 48" className="arch-beam-track" />
          <path d="M 234 70 C 246 70, 246 48, 256 48" className="arch-beam-track" />

          <path d="M 66 48 L 94 48" pathLength="1000" stroke={beamColor} className="arch-beam-pulse" style={{ ['--beam-color' as string]: beamColor, ['--beam-dur' as string]: '2.4s', ['--beam-delay' as string]: '0s' }} />
          <path d="M 148 48 C 164 48, 164 26, 178 26" pathLength="1000" stroke={beamColor} className="arch-beam-pulse" style={{ ['--beam-color' as string]: beamColor, ['--beam-dur' as string]: '2.6s', ['--beam-delay' as string]: '0.45s' }} />
          <path d="M 148 48 C 164 48, 164 70, 178 70" pathLength="1000" stroke={beamColor} className="arch-beam-pulse" style={{ ['--beam-color' as string]: beamColor, ['--beam-dur' as string]: '2.6s', ['--beam-delay' as string]: '0.75s' }} />
          <path d="M 234 26 C 246 26, 246 48, 256 48" pathLength="1000" stroke={beamColor} className="arch-beam-pulse" style={{ ['--beam-color' as string]: beamColor, ['--beam-dur' as string]: '2.6s', ['--beam-delay' as string]: '1.15s' }} />
          <path d="M 234 70 C 246 70, 246 48, 256 48" pathLength="1000" stroke={beamColor} className="arch-beam-pulse" style={{ ['--beam-color' as string]: beamColor, ['--beam-dur' as string]: '2.6s', ['--beam-delay' as string]: '1.45s' }} />

          <rect x="10" y="30" width="56" height="36" rx="8" fill={nodeBg} stroke={nodeBorder} />
          <text x="38" y="46" textAnchor="middle" fontSize="8.6" fontWeight="700" fill={ink}>GitHub PR</text>
          <text x="38" y="57" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill={inkMuted}>HMAC-256</text>

          <rect x="94" y="29" width="54" height="38" rx="9" fill={nodeBg} stroke={strokeMain} strokeWidth="1.4" />
          <text x="121" y="46" textAnchor="middle" fontSize="8.6" fontWeight="700" fill={ink}>Docker</text>
          <text x="121" y="57" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill={inkAccent}>Sandbox</text>

          <rect x="178" y="13" width="56" height="26" rx="7" fill={nodeBg} stroke={nodeBorder} />
          <text x="206" y="29" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fontWeight="600" fill={ink}>Linters</text>

          <rect x="178" y="57" width="56" height="26" rx="7" fill={fillBadge} stroke={strokeMain} strokeWidth="1.3" />
          <text x="206" y="73" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fontWeight="700" fill={inkAccent}>Claude -p</text>

          <rect x="256" y="30" width="54" height="36" rx="8" fill="#047857" />
          <text x="283" y="46" textAnchor="middle" fontSize="8.4" fontWeight="700" fill={solidInk}>
            {locale === 'es' ? 'Revisión' : 'Review'}
          </text>
          <text x="283" y="57" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="#ecfdf5">
            {locale === 'es' ? 'máx $0.50' : '$0.50 cap'}
          </text>
        </svg>
      </div>
    );
  }

  if (project.id === 'mcp-servers-utn') {
    return (
      <div className="project-arch-banner" aria-hidden="true">
        <svg viewBox="0 0 320 96" width="100%" height="96">
          <path d="M 66 48 L 100 48" className="arch-beam-track" />
          <path d="M 164 48 L 196 30" className="arch-beam-track" />
          <path d="M 164 48 L 196 66" className="arch-beam-track" />
          <path d="M 252 30 L 270 48" className="arch-beam-track" />
          <path d="M 252 66 L 270 48" className="arch-beam-track" />

          <path d="M 66 48 L 100 48" pathLength="1000" stroke={beamColor} className="arch-beam-pulse" style={{ ['--beam-color' as string]: beamColor, ['--beam-dur' as string]: '2.5s', ['--beam-delay' as string]: '0.2s' }} />
          <path d="M 164 48 L 196 30" pathLength="1000" stroke={beamColor} className="arch-beam-pulse" style={{ ['--beam-color' as string]: beamColor, ['--beam-dur' as string]: '2.6s', ['--beam-delay' as string]: '0.65s' }} />
          <path d="M 164 48 L 196 66" pathLength="1000" stroke={beamColor} className="arch-beam-pulse" style={{ ['--beam-color' as string]: beamColor, ['--beam-dur' as string]: '2.6s', ['--beam-delay' as string]: '0.95s' }} />
          <path d="M 252 30 L 270 48" pathLength="1000" stroke={beamColor} className="arch-beam-pulse" style={{ ['--beam-color' as string]: beamColor, ['--beam-dur' as string]: '2.6s', ['--beam-delay' as string]: '1.35s' }} />
          <path d="M 252 66 L 270 48" pathLength="1000" stroke={beamColor} className="arch-beam-pulse" style={{ ['--beam-color' as string]: beamColor, ['--beam-dur' as string]: '2.6s', ['--beam-delay' as string]: '1.65s' }} />

          <rect x="10" y="30" width="56" height="36" rx="8" fill={nodeBg} stroke={nodeBorder} />
          <text x="38" y="46" textAnchor="middle" fontSize="8.6" fontWeight="700" fill={ink}>
            {locale === 'es' ? 'Claude IA' : 'Claude AI'}
          </text>
          <text x="38" y="57" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill={inkMuted}>
            {locale === 'es' ? 'Cliente' : 'Client'}
          </text>

          <rect x="100" y="28" width="64" height="40" rx="9" fill={fillBadge} stroke={strokeMain} strokeWidth="1.4" />
          <text x="132" y="45" textAnchor="middle" fontSize="8.8" fontWeight="700" fill={inkAccent}>MCP stdio</text>
          <text x="132" y="57" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill={ink}>JSON-RPC</text>

          <rect x="196" y="16" width="56" height="26" rx="7" fill={nodeBg} stroke={nodeBorder} />
          <text x="224" y="32" textAnchor="middle" fontSize="8" fontWeight="700" fill={ink}>InfoStat</text>

          <rect x="196" y="54" width="56" height="26" rx="7" fill={nodeBg} stroke={strokeMain} strokeWidth="1.2" />
          <text x="224" y="70" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fontWeight="700" fill={inkAccent}>Docker + R</text>

          <rect x="270" y="31" width="40" height="34" rx="8" fill={nodeBg} stroke={nodeBorder} />
          <text x="290" y="46" textAnchor="middle" fontSize="7.8" fontWeight="700" fill={ink}>ANOVA</text>
          <text x="290" y="57" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill={inkAccent}>JSON</text>
        </svg>
      </div>
    );
  }

  if (project.id === 'paciscore') {
    return (
      <div className="project-arch-banner" aria-hidden="true">
        <svg viewBox="0 0 320 96" width="100%" height="96">
          <path d="M 52 30 C 52 14, 248 14, 272 24" className="arch-beam-track" />
          <path d="M 66 54 L 96 54" className="arch-beam-track" />
          <path d="M 160 54 L 188 54" className="arch-beam-track" />
          <path d="M 244 54 L 264 54" className="arch-beam-track" />

          <path d="M 52 30 C 52 14, 248 14, 272 24" pathLength="1000" stroke={beamColor} className="arch-beam-pulse arch-beam-pulse--return" style={{ ['--beam-color' as string]: beamColor, ['--beam-dur' as string]: '4.0s', ['--beam-delay' as string]: '0.5s' }} />
          <path d="M 66 54 L 96 54" pathLength="1000" stroke={beamColor} className="arch-beam-pulse" style={{ ['--beam-color' as string]: beamColor, ['--beam-dur' as string]: '2.4s', ['--beam-delay' as string]: '0s' }} />
          <path d="M 160 54 L 188 54" pathLength="1000" stroke={beamColor} className="arch-beam-pulse" style={{ ['--beam-color' as string]: beamColor, ['--beam-dur' as string]: '2.4s', ['--beam-delay' as string]: '0.55s' }} />
          <path d="M 244 54 L 264 54" pathLength="1000" stroke={beamColor} className="arch-beam-pulse" style={{ ['--beam-color' as string]: beamColor, ['--beam-dur' as string]: '2.4s', ['--beam-delay' as string]: '1.1s' }} />

          <text x="164" y="17" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fontWeight="700" fill={inkAccent}>
            PWA + APK Android
          </text>

          <rect x="12" y="36" width="54" height="36" rx="8" fill={nodeBg} stroke={nodeBorder} />
          <text x="39" y="52" textAnchor="middle" fontSize="8.4" fontWeight="700" fill={ink}>
            {locale === 'es' ? 'Cliente' : 'Client'}
          </text>
          <text x="39" y="63" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill={inkMuted}>HeroUI v3</text>

          <rect x="96" y="35" width="64" height="38" rx="9" fill={fillBadge} stroke={strokeMain} strokeWidth="1.4" />
          <text x="128" y="52" textAnchor="middle" fontSize="8.6" fontWeight="700" fill={inkAccent}>Next.js 16</text>
          <text x="128" y="63" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill={ink}>Zero any</text>

          <rect x="188" y="36" width="56" height="36" rx="8" fill={nodeBg} stroke={nodeBorder} />
          <text x="216" y="52" textAnchor="middle" fontSize="8.4" fontWeight="700" fill={ink}>Prisma 7</text>
          <text x="216" y="63" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill={inkMuted}>Postgres</text>

          <rect x="264" y="36" width="46" height="36" rx="8" fill="#c93857" />
          <text x="287" y="52" textAnchor="middle" fontSize="8.2" fontWeight="700" fill={solidInk}>8 Gates</text>
          <text x="287" y="63" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="#fff1f4">&lt;60s</text>
        </svg>
      </div>
    );
  }

  // Muunar Escrow USDC & fallback
  return (
    <div className="project-arch-banner" aria-hidden="true">
      <svg viewBox="0 0 320 96" width="100%" height="96">
        <path d="M 68 48 L 96 48" className="arch-beam-track" />
        <path d="M 162 48 L 190 48" className="arch-beam-track" />
        <path d="M 248 48 L 266 32" className="arch-beam-track" />
        <path d="M 248 48 L 266 64" className="arch-beam-track" />

        <path d="M 68 48 L 96 48" pathLength="1000" stroke={beamColor} className="arch-beam-pulse" style={{ ['--beam-color' as string]: beamColor, ['--beam-dur' as string]: '2.5s', ['--beam-delay' as string]: '0.1s' }} />
        <path d="M 162 48 L 190 48" pathLength="1000" stroke={beamColor} className="arch-beam-pulse" style={{ ['--beam-color' as string]: beamColor, ['--beam-dur' as string]: '2.5s', ['--beam-delay' as string]: '0.65s' }} />
        <path d="M 248 48 L 266 32" pathLength="1000" stroke={beamColor} className="arch-beam-pulse" style={{ ['--beam-color' as string]: beamColor, ['--beam-dur' as string]: '2.5s', ['--beam-delay' as string]: '1.2s' }} />
        <path d="M 248 48 L 266 64" pathLength="1000" stroke={beamColor} className="arch-beam-pulse" style={{ ['--beam-color' as string]: beamColor, ['--beam-dur' as string]: '2.5s', ['--beam-delay' as string]: '1.5s' }} />

        <rect x="12" y="30" width="56" height="36" rx="8" fill={nodeBg} stroke={nodeBorder} />
        <text x="40" y="46" textAnchor="middle" fontSize="8.4" fontWeight="700" fill={ink}>
          {locale === 'es' ? 'Lote EUDR' : 'EUDR Lot'}
        </text>
        <text x="40" y="57" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill={inkMuted}>Next.js 16</text>

        <rect x="96" y="29" width="66" height="38" rx="9" fill={nodeBg} stroke={nodeBorder} />
        <text x="129" y="46" textAnchor="middle" fontSize="8.4" fontWeight="700" fill={ink}>Supabase</text>
        <text x="129" y="57" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill={inkAccent}>100% RLS</text>

        <rect x="190" y="29" width="58" height="38" rx="9" fill={fillBadge} stroke={strokeMain} strokeWidth="1.4" />
        <text x="219" y="46" textAnchor="middle" fontSize="8.6" fontWeight="700" fill={inkAccent}>Escrow</text>
        <text x="219" y="57" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill={ink}>USDC</text>

        <rect x="266" y="16" width="44" height="24" rx="6" fill={nodeBg} stroke={strokeMain} strokeWidth="1.2" />
        <text x="288" y="31" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fontWeight="700" fill={ink}>Stellar</text>

        <rect x="266" y="54" width="44" height="24" rx="6" fill="#c93857" />
        <text x="288" y="69" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fontWeight="700" fill={solidInk}>Hedera</text>
      </svg>
    </div>
  );
}
