import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Estéfano Zappa | Portfolio & Live Lab',
    short_name: 'EZ Portfolio',
    description:
      'Portafolio profesional de Estéfano Zappa: Next.js/TypeScript, AWS Cloud, Claude Code y servidores MCP.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f8f7f4',
    theme_color: '#047857',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
