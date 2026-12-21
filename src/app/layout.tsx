import type { Metadata } from 'next';
import localFont from 'next/font/local';
import '@/styles/tokens.css';
import '@/styles/globals.css';
import '@/styles/studio3d.css';
import '@/styles/cursor.css';
import { CustomCursorSystem } from '@/components/CustomCursorSystem';

const inter = localFont({
  src: './fonts/inter-latin.woff2',
  weight: '400 700',
  display: 'swap',
  variable: '--font-inter',
});

const jetbrainsMono = localFont({
  src: './fonts/jetbrains-mono-latin.woff2',
  weight: '400 700',
  display: 'swap',
  variable: '--font-jetbrains-mono',
});

const SITE_URL = 'https://estefano-zappa.cloud.run';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Estéfano Zappa | Next.js / TypeScript & AWS Cloud',
  description:
    'Portafolio de Estéfano Zappa: Frontend Next.js/TypeScript, arquitectura Cloud AWS (Lambda, S3, OIDC/SSM, Docker), servidores MCP y CV PDF.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Estéfano Zappa | Next.js / TypeScript & AWS Cloud',
    description:
      'Casos verificables en AWS Medallion (Olist), Claude Code Headless (AnalyXer), servidores MCP y aplicaciones Next.js/TypeScript.',
    url: SITE_URL,
    siteName: 'Estéfano Zappa | Portfolio',
    locale: 'es_AR',
    alternateLocale: ['en_US'],
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Estéfano Zappa | Next.js / TypeScript & AWS Cloud Infrastructure',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Estéfano Zappa | Next.js / TypeScript & AWS Cloud',
    description:
      'Casos verificables en AWS Medallion, Claude Code Headless, servidores MCP y aplicaciones Next.js/TypeScript.',
    images: ['/og-image.png'],
  },
};

const PERSON_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Estéfano Zappa',
  alternateName: 'extefano',
  jobTitle: 'Personal de Sistemas · Desarrollador Next.js/TypeScript & AWS Cloud',
  url: SITE_URL,
  email: 'mailto:zappaestefano1@gmail.com',
  sameAs: ['https://github.com/extefano', 'https://www.linkedin.com/in/estefanozappa/'],
  knowsAbout: [
    'Next.js',
    'TypeScript',
    'React',
    'AWS Lambda',
    'Amazon S3',
    'Docker',
    'PostgreSQL',
    'PostGIS',
    'GitHub Actions CI/CD',
    'Model Context Protocol (MCP)',
    'Claude Code',
  ],
};

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('ez-theme');if(t==='dark'||t==='light'){document.documentElement.setAttribute('data-theme',t);}else if(window.matchMedia('(prefers-color-scheme: dark)').matches){document.documentElement.setAttribute('data-theme','dark');}var l=localStorage.getItem('ez-locale');if(l==='en'||l==='es'){document.documentElement.lang=l;}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      data-theme="light"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
      </head>
      <body>
        <a href="#top" className="skip-link">
          Saltar al contenido principal
        </a>
        <CustomCursorSystem />
        {children}
      </body>
    </html>
  );
}
