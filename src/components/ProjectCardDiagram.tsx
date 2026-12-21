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
  const strokeLine = 'var(--diagram-line)';
  const solidInk = '#ffffff';

  if (project.id === 'olist-aws-cloud') {
    return (
      <div className="project-arch-banner" aria-hidden="true">
        <svg viewBox="0 0 320 96" width="100%" height="96">
          <line x1="64" y1="48" x2="96" y2="48" stroke={strokeLine} strokeWidth="1.5" strokeDasharray="3 3" />
          <path d="M 150 48 L 174 24 M 150 48 L 174 48 M 150 48 L 174 72" stroke={strokeLine} strokeWidth="1.4" fill="none" />
          <path d="M 224 24 L 246 48 M 224 48 L 246 48 M 224 72 L 246 48" stroke={strokeLine} strokeWidth="1.4" fill="none" />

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
          <line x1="66" y1="48" x2="94" y2="48" stroke={strokeLine} strokeWidth="1.5" />
          <path d="M 148 48 C 164 48, 164 26, 178 26 M 148 48 C 164 48, 164 70, 178 70" stroke={strokeLine} strokeWidth="1.4" fill="none" />
          <path d="M 234 26 C 246 26, 246 48, 256 48 M 234 70 C 246 70, 246 48, 256 48" stroke={strokeLine} strokeWidth="1.4" fill="none" />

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
          <line x1="66" y1="48" x2="100" y2="48" stroke={strokeLine} strokeWidth="1.5" strokeDasharray="3 3" />
          <line x1="164" y1="48" x2="196" y2="30" stroke={strokeLine} strokeWidth="1.4" />
          <line x1="164" y1="48" x2="196" y2="66" stroke={strokeLine} strokeWidth="1.4" />
          <line x1="252" y1="30" x2="270" y2="48" stroke={strokeLine} strokeWidth="1.4" />
          <line x1="252" y1="66" x2="270" y2="48" stroke={strokeLine} strokeWidth="1.4" />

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
          <path d="M 52 30 C 52 14, 248 14, 272 24" fill="none" stroke={strokeLine} strokeWidth="1.3" strokeDasharray="3 3" />
          <text x="164" y="17" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fontWeight="700" fill={inkAccent}>
            PWA + APK Android
          </text>

          <line x1="66" y1="54" x2="96" y2="54" stroke={strokeLine} strokeWidth="1.5" />
          <line x1="160" y1="54" x2="188" y2="54" stroke={strokeLine} strokeWidth="1.5" />
          <line x1="244" y1="54" x2="264" y2="54" stroke={strokeLine} strokeWidth="1.5" />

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
        <line x1="68" y1="48" x2="96" y2="48" stroke={strokeLine} strokeWidth="1.5" />
        <line x1="162" y1="48" x2="190" y2="48" stroke={strokeLine} strokeWidth="1.5" />
        <line x1="248" y1="48" x2="266" y2="32" stroke={strokeLine} strokeWidth="1.4" />
        <line x1="248" y1="48" x2="266" y2="64" stroke={strokeLine} strokeWidth="1.4" />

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
