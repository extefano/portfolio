import assert from 'node:assert/strict';
import test from 'node:test';
import { PROFILE } from '../src/data/profile';
import { PROJECTS } from '../src/data/projects';
import { GASTON_VEHICLES } from '../src/data/gastonVehicles';
import {
  calculateMonthlyInstallment,
  filterProjects,
  filterVehicles,
  formatCurrency,
  normalizeLens,
  sortProjectsByLens,
} from '../src/lib/format';

test('curated catalog contains all 17 verified projects with ES and EN copy', () => {
  assert.equal(PROJECTS.length, 17);
  for (const project of PROJECTS) {
    assert.ok(project.title.length > 3);
    assert.ok(project.titleEn && project.titleEn.length > 3, `Missing titleEn on ${project.id}`);
    assert.ok(project.subtitle.es.length > 10);
    assert.ok(project.subtitle.en.length > 10);
    assert.ok(project.myRole.es.length > 10);
    assert.ok(project.myRole.en.length > 10);
    assert.ok(project.stack.length >= 3);
  }
});

test('privacy and curation guard: no DNI, WhatsApp phone, or excluded personal/basic repos leak into data', () => {
  const serialized = JSON.stringify({ PROFILE, PROJECTS }).toLowerCase();
  const forbidden = [
    '4464053',
    '5493794140223',
    '414-0223',
    '99.9%',
    'aylen',
    'fortinet4',
    'nkc2025',
    'nkc2026',
    'sig_apuntes',
    'sistema-de-registro',
    'vaquera.vercel.app',
    'mioficio-tau.vercel.app',
    'taller-rto.onrender.com',
  ];
  for (const token of forbidden) {
    assert.equal(serialized.includes(token), false, `Forbidden token leaked: ${token}`);
  }
});

test('lens sorting ranks Fintech, Cloud, and AI projects appropriately', () => {
  const fintechTop = sortProjectsByLens(PROJECTS, 'fintech').slice(0, 3).map((p) => p.id);
  assert.deepEqual(fintechTop, ['muunar-escrow', 'paciscore', 'valet-parking']);

  const cloudTop = sortProjectsByLens(PROJECTS, 'cloud').slice(0, 2).map((p) => p.id);
  assert.deepEqual(cloudTop, ['olist-aws-cloud', 'bot-ups-datacenter']);

  const aiTop = sortProjectsByLens(PROJECTS, 'ai').slice(0, 2).map((p) => p.id);
  assert.deepEqual(aiTop, ['analyxer-claude-code', 'mcp-servers-utn']);
});

test('normalizeLens and filterProjects behave deterministically', () => {
  assert.equal(normalizeLens('fintech'), 'fintech');
  assert.equal(normalizeLens('unknown'), 'all');

  const bedrockMatches = filterProjects(PROJECTS, 'all', 'aws-cloud', 'bedrock');
  assert.equal(bedrockMatches.length, 1);
  assert.equal(bedrockMatches[0]?.id, 'olist-aws-cloud');
});

test('Gaston Automotores filters and financing calculator work accurately', () => {
  assert.equal(GASTON_VEHICLES.length, 13);
  const toyotasUsd = filterVehicles(GASTON_VEHICLES, { make: 'Toyota', currency: 'USD', search: '' });
  assert.ok(toyotasUsd.length >= 3);
  assert.ok(toyotasUsd.every((v) => v.make === 'Toyota' && v.currency === 'USD'));

  const quote = calculateMonthlyInstallment(50000, 40, 24, 12);
  assert.equal(quote.downPayment, 20000);
  assert.equal(quote.financedAmount, 30000);
  assert.ok(quote.monthlyPayment > 1300 && quote.monthlyPayment < 1500);
  assert.equal(formatCurrency(24500, 'USD'), 'US$ 24,500');
});

test('3D workstation stage maps all 17 projects across 5 distinct hardware chassis', async () => {
  const { getProjectHardware } = await import('../src/lib/hardware');
  const chassisSet = new Set(PROJECTS.map((p) => getProjectHardware(p).chassis));
  assert.deepEqual(
    Array.from(chassisSet).sort(),
    ['ipad-pro', 'macbook-pro', 'pro-terminal', 'rack-console', 'studio-display'],
  );
});

test('data integrity: unique IDs, valid URLs, and required SEO/CV public assets exist', async () => {
  const fs = await import('node:fs');
  const path = await import('node:path');

  const ids = PROJECTS.map((p) => p.id);
  assert.equal(new Set(ids).size, ids.length, 'Project IDs must be unique');

  for (const p of PROJECTS) {
    if (p.repoUrl) {
      assert.ok(p.repoUrl.startsWith('https://github.com/'), `Invalid repoUrl on ${p.id}`);
    }
    if (p.liveUrl) {
      assert.ok(
        p.liveUrl.startsWith('https://') || p.liveUrl.startsWith('/demos/'),
        `Invalid liveUrl on ${p.id}: ${p.liveUrl}`,
      );
    }
  }

  const publicDir = path.join(process.cwd(), 'public');
  for (const file of ['Estefano-Zappa-CV.pdf', 'og-image.png', 'robots.txt', 'sitemap.xml']) {
    assert.ok(fs.existsSync(path.join(publicDir, file)), `Missing public asset: ${file}`);
  }

  for (const p of PROJECTS) {
    assert.ok(p.preview.light.startsWith('/previews/'), `Invalid preview.light on ${p.id}`);
    assert.ok(
      fs.existsSync(path.join(publicDir, p.preview.light.replace(/^\//, ''))),
      `Missing preview.light asset on ${p.id}: ${p.preview.light}`,
    );
    if (p.preview.dark) {
      assert.ok(p.preview.dark.startsWith('/previews/'), `Invalid preview.dark on ${p.id}`);
      assert.ok(
        fs.existsSync(path.join(publicDir, p.preview.dark.replace(/^\//, ''))),
        `Missing preview.dark asset on ${p.id}: ${p.preview.dark}`,
      );
    }
  }
});

test('all 5 flagship guided ProjectCases reference valid projects with sourced results and tryIt guides', async () => {
  const { PROJECT_CASES } = await import('../src/data/projectCases');
  assert.equal(PROJECT_CASES.length, 5);
  const projectIds = new Set(PROJECTS.map((p) => p.id));

  for (const c of PROJECT_CASES) {
    assert.ok(projectIds.has(c.projectId), `Unknown projectId in ProjectCase: ${c.projectId}`);
    assert.ok(c.decisions.length >= 1, `Missing decisions on ${c.slug}`);
    assert.ok(c.challenges.length >= 1, `Missing challenges on ${c.slug}`);
    assert.ok(c.results.length >= 2, `Missing sourced results on ${c.slug}`);
    assert.ok(c.tryIt.length >= 3, `Missing 3 tryIt steps on ${c.slug}`);
    for (const r of c.results) {
      assert.ok(r.source.es.length > 5 && r.source.en.length > 5, `Result missing source on ${c.slug}`);
    }
  }
});

test('custom cursor helpers resolve all 4 minimalist states and compute bounded magnetic/tilt motion', async () => {
  const {
    computeCardTilt,
    computeMagneticOffset,
    formatReticleCoords,
    resolveCursorFromAttributes,
  } = await import('../src/lib/cursor');

  // 1) Default & interactive magnetic ring
  assert.deepEqual(resolveCursorFromAttributes({ isInteractive: true }), {
    variant: 'ring',
    label: '',
    isInteractive: true,
    isMagnetic: true,
  });

  // 2) Precision reticle + formatted coordinates
  assert.deepEqual(resolveCursorFromAttributes({ explicitVariant: 'reticle' }), {
    variant: 'reticle',
    label: '',
    isInteractive: false,
    isMagnetic: false,
  });
  assert.equal(formatReticleCoords(341.7, 180.2), '[ X: 342, Y: 180 ]');

  // 3) Contextual pill badge
  assert.deepEqual(
    resolveCursorFromAttributes({ explicitVariant: 'pill', explicitLabel: 'Ver demo' }),
    {
      variant: 'pill',
      label: 'Ver demo',
      isInteractive: true,
      isMagnetic: false,
    },
  );

  // 4) Glassmorphic spotlight on cards
  assert.deepEqual(resolveCursorFromAttributes({ isCard: true }), {
    variant: 'spotlight',
    label: '',
    isInteractive: false,
    isMagnetic: false,
  });

  // Safety: native inputs and iframes hide custom cursor
  assert.equal(resolveCursorFromAttributes({ isNativeInput: true, explicitVariant: 'pill' }).variant, 'hidden');
  assert.equal(resolveCursorFromAttributes({ isIframe: true, explicitVariant: 'reticle' }).variant, 'hidden');

  // Bounded magnetic pull
  const mag = computeMagneticOffset(150, 50, { left: 100, top: 40, width: 100, height: 40 }, 0.25, 6);
  assert.equal(mag.x, 0);
  assert.ok(mag.y < 0 && mag.y >= -6);

  // Bounded 3D card tilt + radial spotlight percentages
  const tilt = computeCardTilt(200, 100, { left: 100, top: 100, width: 200, height: 100 }, 2);
  assert.equal(tilt.mxPct, 50);
  assert.equal(tilt.myPct, 0);
  assert.equal(tilt.rx, 2);
  assert.equal(tilt.ry, 0);
});

test('CI/CD terminal console exposes 8 verified quality gates and flagship cards map across 3 category accents', async () => {
  const { QUALITY_GATES } = await import('../src/data/profile');
  const { getProjectAccentKind } = await import('../src/components/ProjectCardDiagram');

  assert.equal(QUALITY_GATES.length, 8);
  for (const gate of QUALITY_GATES) {
    assert.ok(gate.name.length > 3);
    assert.ok(gate.command.length > 3);
    assert.ok(gate.purpose.es.length > 10 && gate.purpose.en.length > 10);
    assert.ok(gate.scope && gate.scope.es.length > 3 && gate.scope.en.length > 3);
  }

  const accents = new Set(PROJECTS.map((p) => getProjectAccentKind(p)));
  assert.deepEqual(Array.from(accents).sort(), ['ai', 'cloud', 'fintech']);

  const flagshipIds = [
    'olist-aws-cloud',
    'analyxer-claude-code',
    'mcp-servers-utn',
    'paciscore',
    'muunar-escrow',
  ];
  for (const id of flagshipIds) {
    const project = PROJECTS.find((p) => p.id === id);
    assert.ok(project, `Missing flagship project ${id}`);
    assert.ok(project.plainSummary?.es && project.plainSummary.es.length > 30);
    assert.ok(project.plainSummary?.en && project.plainSummary.en.length > 30);
    assert.ok(project.plainRole?.es && project.plainRole.es.length > 20);
    assert.ok(project.plainRole?.en && project.plainRole.en.length > 20);
  }
});
