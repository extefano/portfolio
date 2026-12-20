# Estéfano Zappa — Portafolio Profesional & Live Lab

Portafolio interactivo construido en **Next.js 15 (App Router) + React 19 + TypeScript estricto + Sistema de Diseño propio en Vanilla CSS**, diseñado para demostrar ingeniería Frontend de precisión, workflows con **Claude Code / SDD / MCP** y arquitectura **AWS Cloud**.

## Características principales

- **Lentes de enfoque compartibles por URL:** `?focus=fintech` (Next.js, TypeScript, Escrow USDC, Claude Code), `?focus=cloud` (AWS Lambda/S3/SSM/OIDC, DataCenter), `?focus=ai` (Claude Code Headless, MCP Servers, SDD/TDD) y vista completa.
- **Bilingüe instantáneo (`ES` / `EN`) y tema Oscuro / Claro** con tipografía tabular (`tabular-nums`) para métricas y montos.
- **Live Lab integrado (17 proyectos curados):**
  - App real **Gaston Automotores** portada nativamente en `/demos/gaston-automotores` (catálogo ARS/USD, filtros y calculadora de cuotas).
  - Visor interactivo Desktop / Mobile (`390px`) para despliegues live (*Muunar*, *Paciscore*, *Valet*, *Estudio DSI*, *MARQ 360*, *Portal Académico*, *Noche Universidades*, *ArmaGruposNKC*, *Taller RTO*).
  - Simuladores interactivos propios 24/7: **Olist AWS Medallion + Amazon Bedrock**, **Bot-UPS SRT 10000** (telemetría gráfica sanitizada), **Consultora Pro**, **AnalyXer (Claude Code Headless PR Review)**, **MCP Inspector** y **Net-Scanner**.
- **CV Dinámico Imprimible (`/cv`):** Se adapta automáticamente al enfoque activo (`?focus=fintech` o `?focus=cloud`) listo para exportar a PDF en A4.
- **Ingeniería con Agentes:** Incluye [`CLAUDE.md`](./CLAUDE.md) y [`AGENTS.md`](./AGENTS.md) con invariantes y quality gates.

## Quality Gates & Desarrollo Local

```bash
npm install
npm run typecheck
npm test
npm run build
npm start
```

## Despliegue en AWS Amplify

El repositorio incluye [`amplify.yml`](./amplify.yml) preconfigurado. Solo conectá `extefano/portfolio` en AWS Amplify Hosting y el pipeline ejecutará `npm ci → npm run typecheck → npm test → npm run build` automáticamente en cada push a `main`.
