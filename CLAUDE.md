# CLAUDE.md — Portafolio & Live Lab de Estéfano Zappa

Archivo canónico de contexto e invariantes de ingeniería para **Claude Code** y agentes de desarrollo.

## Propósito
Portafolio profesional interactivo y **Live Lab** de Estéfano Zappa (`@extefano`), diseñado en **Next.js 15 (App Router) + React 19 + TypeScript estricto + Vanilla CSS Design System**, con soporte bilingüe (`ES` / `EN`), lentes dinámicos por rol (`?focus=fintech | cloud | ai | all`) y generador de CV imprimible (`/cv`).

## Invariantes de Ingeniería (Obligatorios)
1. **TypeScript estricto:** `strict: true` y `noUncheckedIndexedAccess: true`. Prohibido usar `any` explícito o implícito. Todos los tipos de dominio viven en `src/data/types.ts`.
2. **Precisión Fintech en UI:** Todo monto monetario (ARS, USD, USDC), métrica, porcentaje o latencia debe usar `font-variant-numeric: tabular-nums` y formateadores puros en `src/lib/format.ts`.
3. **Privacidad y Sanitización:** Jamás incluir DNI, credenciales, IPs privadas reales ni nombres internos de infraestructura en datos ni simuladores (el simulador `Bot-UPS SRT 10000` usa exclusivamente telemetría sintética educativa).
4. **Arquitectura de Componentes Custom:** Separación clara entre datos puros (`src/data/`), utilidades deterministas testeadas (`src/lib/`), componentes de presentación (`src/components/`) y simuladores interactivos (`src/components/demos/`).
5. **Portabilidad Cloud:** El servidor `server.js` escucha `process.env.PORT || 8080` (`0.0.0.0` en contenedor / `127.0.0.1` en local) y `amplify.yml` mantiene compatibilidad directa con AWS Amplify Hosting.

## Quality Gates
Antes de cualquier commit o despliegue deben pasar en verde:
```bash
npm run typecheck
npm run lint
npm test
npm run build
node --check server.js
```

## Flujo de Ramas y Despliegue
- Todos los cambios verificados se commitean y pushean directamente a `main` (`origin/main`), sin crear ramas intermedias salvo pedido explícito.
- No hay auto-deploy a Cloud Run en GitHub Actions: después de pushear cambios que afecten la app publicada, redesplegar el servicio `estefano-portfolio` (`zeta-webbing-f8p5g`, región `us-west2`, Starter Tier) con el `out/` recién generado y verificar que no haya claves/secretos en el bundle.

