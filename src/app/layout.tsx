import type { Metadata } from 'next';
import '@/styles/tokens.css';
import '@/styles/globals.css';
import '@/styles/studio3d.css';

export const metadata: Metadata = {
  title: 'Estéfano Zappa — AI-Native Frontend (Next.js/TS) & AWS Cloud Engineer',
  description:
    'Portafolio profesional y Live Lab interactivo de Estéfano Zappa: Next.js, TypeScript estricto, Claude Code, SDD/MCP y arquitectura Cloud AWS.',
  openGraph: {
    title: 'Estéfano Zappa — Frontend Next.js/TS, Claude Code & AWS Cloud',
    description:
      '17 proyectos reales verificables con Live Lab interactivo, arquitectura AWS Medallion, workflows con Claude Code y CV dinámico.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" data-theme="light" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
