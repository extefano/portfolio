import type { FocusLens, GastonVehicle, ProjectRecord, TechCategory } from '../data/types';

export function formatCurrency(amount: number, currency: 'ARS' | 'USD' | 'USDC'): string {
  if (currency === 'ARS') {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      maximumFractionDigits: 0,
    }).format(amount);
  }
  const formatted = new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 0,
  }).format(amount);
  return currency === 'USDC' ? `${formatted} USDC` : `US$ ${formatted}`;
}

export function formatKilometers(km: number): string {
  if (km === 0) return '0 km';
  return `${new Intl.NumberFormat('es-AR').format(km)} km`;
}

export function normalizeLens(raw?: string | null): FocusLens {
  if (raw === 'fintech' || raw === 'cloud' || raw === 'ai' || raw === 'all') {
    return raw;
  }
  return 'all';
}

export function sortProjectsByLens(projects: ProjectRecord[], lens: FocusLens): ProjectRecord[] {
  return [...projects].sort((a, b) => {
    if (lens === 'all') {
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      const avgA = (a.lensRelevance.fintech + a.lensRelevance.cloud + a.lensRelevance.ai) / 3;
      const avgB = (b.lensRelevance.fintech + b.lensRelevance.cloud + b.lensRelevance.ai) / 3;
      return avgB - avgA;
    }
    const diff = b.lensRelevance[lens] - a.lensRelevance[lens];
    if (diff !== 0) return diff;
    return Number(b.featured) - Number(a.featured);
  });
}

export function filterProjects(
  projects: ProjectRecord[],
  lens: FocusLens,
  category: TechCategory,
  query: string,
): ProjectRecord[] {
  const ordered = sortProjectsByLens(projects, lens);
  const q = query.trim().toLowerCase();

  return ordered.filter((project) => {
    const matchesCategory = category === 'all' || project.categories.includes(category);
    if (!matchesCategory) return false;
    if (!q) return true;

    const haystack = [
      project.title,
      project.subtitle.es,
      project.subtitle.en,
      project.problemAndImpact.es,
      project.problemAndImpact.en,
      ...project.stack,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(q);
  });
}

export interface GastonFilterParams {
  make: string;
  currency: 'ALL' | 'ARS' | 'USD';
  search: string;
  maxPrice?: number;
}

export function filterVehicles(
  vehicles: GastonVehicle[],
  params: GastonFilterParams,
): GastonVehicle[] {
  const q = params.search.trim().toLowerCase();
  return vehicles.filter((v) => {
    if (params.make !== 'ALL' && v.make !== params.make) return false;
    if (params.currency !== 'ALL' && v.currency !== params.currency) return false;
    if (params.maxPrice && params.maxPrice > 0 && v.price > params.maxPrice) return false;
    if (q) {
      const hay = `${v.make} ${v.model} ${v.version} ${v.year} ${v.fuel}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function calculateMonthlyInstallment(
  price: number,
  downPaymentPercent: number,
  months: number,
  annualRatePercent: number,
): { financedAmount: number; monthlyPayment: number; downPayment: number } {
  const safePercent = Math.min(Math.max(downPaymentPercent, 0), 90);
  const downPayment = Math.round(price * (safePercent / 100));
  const financedAmount = Math.max(price - downPayment, 0);
  if (financedAmount === 0 || months <= 0) {
    return { financedAmount: 0, monthlyPayment: 0, downPayment };
  }
  const monthlyRate = annualRatePercent / 100 / 12;
  if (monthlyRate === 0) {
    return { financedAmount, monthlyPayment: Math.round(financedAmount / months), downPayment };
  }
  const factor = Math.pow(1 + monthlyRate, months);
  const monthlyPayment = Math.round((financedAmount * monthlyRate * factor) / (factor - 1));
  return { financedAmount, monthlyPayment, downPayment };
}
