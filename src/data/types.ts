export type FocusLens = 'all' | 'fintech' | 'cloud' | 'ai';
export type Locale = 'es' | 'en';
export type ThemeMode = 'dark' | 'light';

export type LocalizedText = Record<Locale, string>;

export type DemoMode =
  | { kind: 'internal-route'; route: string }
  | { kind: 'live-iframe'; url: string; fallbackNote?: LocalizedText }
  | { kind: 'aws-olist-sim'; liveUrl: string }
  | { kind: 'ups-telemetry-sim' }
  | { kind: 'consultora-sim' }
  | { kind: 'analyxer-pr-sim' }
  | { kind: 'mcp-inspector-sim' }
  | { kind: 'net-scanner-sim' }
  | { kind: 'sdd-harness-sim' };

export type TechCategory =
  | 'all'
  | 'nextjs-ts'
  | 'claude-ai'
  | 'aws-cloud'
  | 'product-web';

export interface ProjectMetric {
  label: LocalizedText;
  value: string;
}

export interface ProjectPreview {
  light: string;
  dark?: string;
}

export interface ProjectRecord {
  id: string;
  slug: string;
  title: string;
  titleEn?: string;
  year: string;
  featured: boolean;
  categories: Exclude<TechCategory, 'all'>[];
  subtitle: LocalizedText;
  plainSummary?: LocalizedText;
  plainRole?: LocalizedText;
  problemAndImpact: LocalizedText;
  myRole: LocalizedText;
  architectureHighlights: Record<Locale, string[]>;
  stack: string[];
  lensRelevance: Record<Exclude<FocusLens, 'all'>, number>;
  liveUrl?: string;
  repoUrl?: string;
  secondaryRepoUrl?: string;
  videoUrl?: string;
  isPrivateRepo?: boolean;
  demoMode: DemoMode;
  preview: ProjectPreview;
  metrics: ProjectMetric[];
}

export interface ExperienceItem {
  id: string;
  role: LocalizedText;
  organization: string;
  location: string;
  period: LocalizedText;
  focusTags: Exclude<FocusLens, 'all'>[];
  bullets: Record<Locale, string[]>;
}

export interface EducationItem {
  institution: string;
  degree: LocalizedText;
  period: LocalizedText;
  details: LocalizedText;
}

export interface LinkedInPreview {
  url: string;
  vanity: string;
  handle: string;
  fullName: string;
  headline: LocalizedText;
  location: LocalizedText;
  currentRole: LocalizedText;
  education: LocalizedText;
  availability: LocalizedText;
  bannerSrc: string | null;
  avatarSrc: string | null;
  bannerLabel: LocalizedText;
  highlights: Record<Locale, string[]>;
}

export interface QualityGate {
  id: string;
  name: string;
  scope?: LocalizedText;
  badge?: 'PASS' | 'VERIFIED';
  command: string;
  purpose: LocalizedText;
}

export interface GastonVehicle {
  id: string;
  make: string;
  model: string;
  version: string;
  year: number;
  price: number;
  currency: 'USD' | 'ARS';
  kilometers: number;
  fuel: string;
  transmission: string;
  image: string;
  images: string[];
  featured: boolean;
  status: 'Nuevo Ingreso' | 'Destacado' | 'Reservado' | null;
  description?: string;
}
