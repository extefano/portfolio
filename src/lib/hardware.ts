import type { Locale, ProjectRecord } from '@/data/types';

export type HardwareChassis =
  | 'studio-display'
  | 'macbook-pro'
  | 'rack-console'
  | 'pro-terminal'
  | 'ipad-pro';

export interface HardwareMeta {
  chassis: HardwareChassis;
  modelName: string;
  tagline: Record<Locale, string>;
}

const STUDIO_IDS = new Set(['muunar-escrow', 'paciscore', 'valet-parking']);
const RACK_IDS = new Set(['olist-aws-cloud', 'bot-ups-datacenter', 'net-scanner-firmware']);
const PRO_TERMINAL_IDS = new Set(['analyxer-claude-code', 'liga-correntina-sdd', 'mcp-servers-utn']);
const IPAD_IDS = new Set(['consultora-pro']);

export function getProjectHardware(project: ProjectRecord): HardwareMeta {
  if (STUDIO_IDS.has(project.id)) {
    return {
      chassis: 'studio-display',
      modelName: 'Apple Studio Display 5K',
      tagline: { es: 'Estación Fintech & Full-Stack', en: 'Fintech & Full-Stack Display' },
    };
  }
  if (RACK_IDS.has(project.id)) {
    return {
      chassis: 'rack-console',
      modelName: 'DataCenter Rack 4U KVM',
      tagline: { es: 'Consola Cloud AWS & Infra', en: 'AWS Cloud & Infra Console' },
    };
  }
  if (PRO_TERMINAL_IDS.has(project.id)) {
    return {
      chassis: 'pro-terminal',
      modelName: 'Pro Display XDR · AI Station',
      tagline: { es: 'Estación Claude Code & MCP', en: 'Claude Code & MCP Workstation' },
    };
  }
  if (IPAD_IDS.has(project.id)) {
    return {
      chassis: 'ipad-pro',
      modelName: 'iPad Pro 13" M4',
      tagline: { es: 'Gestión Comercial Móvil', en: 'Mobile Business Suite' },
    };
  }
  return {
    chassis: 'macbook-pro',
    modelName: 'MacBook Pro 16" Space Black',
    tagline: { es: 'Demo Web & Producto', en: 'Web & Product Demo' },
  };
}
