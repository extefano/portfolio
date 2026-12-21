# Cómo agregar un proyecto al Portafolio

Este repositorio separa los datos de la interfaz para que agregar o actualizar un proyecto solo requiera editar archivos de datos tipados.

## 1. Agregar al catálogo general (`src/data/projects.ts`)
Agregá un objeto `ProjectRecord` en el array `PROJECTS` con:
- `id` y `slug` únicos (kebab-case)
- `title` (ES) y `titleEn` (EN)
- `subtitle`, `problemAndImpact`, `myRole` y `architectureHighlights` en `es` y `en`
- `demoMode`: puede ser `{ kind: 'live-iframe', url }`, `{ kind: 'internal-route', route }`, o uno de los simuladores registrados en `src/components/ProjectDemo.tsx`
- `isPrivateRepo: true` si el código no es público (la UI mostrará automáticamente "Código privado · Demo verificable")

## 2. Promover a Caso Guiado (`/projects/[slug]`)
Si querés que el proyecto aparezca entre los casos destacados (con página dedicada de lectura de 2 minutos):
1. Agregá su `ProjectCase` completo en `src/data/projectCases.ts` (`context`, `problem`, `solution`, `decisions`, `challenges`, `results` con fuente, `learnings`, `stackByArea` y `tryIt`).
2. Incluí su `slug` en `FLAGSHIP_IDS` (`src/components/PortfolioApp.tsx`) y en `public/sitemap.xml`.
3. `next build` generará automáticamente `/projects/<slug>/index.html` vía `generateStaticParams()`.

## 3. Verificación obligatoria (CI)
Antes de commitear, ejecutá los mismos gates que corren en `.github/workflows/ci.yml`:
```bash
npm run typecheck
npm run lint
npm test
npm run build
```
