import assert from 'node:assert/strict';
import test from 'node:test';
import {
  computeArriveDelayMs,
  computeGlowAngle,
  formatMetricValue,
  parseMetricNumber,
  stepSpring,
} from '../src/lib/motion';

test('stepSpring converges monotonically toward target and clamps large dt', () => {
  let state = { value: 0, velocity: 0 };
  for (let i = 0; i < 120; i++) {
    state = stepSpring(state, { stiffness: 110, damping: 20, target: 100 }, 0.016);
  }
  assert.ok(Math.abs(state.value - 100) < 0.5, `Expected ~100, got ${state.value}`);
  const jumped = stepSpring({ value: 0, velocity: 0 }, { stiffness: 100, damping: 20, target: 100 }, 5);
  assert.ok(jumped.value < 20, 'Large dt must be clamped to avoid spring explosions');
});

test('computeGlowAngle interpolates shortest wrap-around path across +/-180deg', () => {
  const rect = { left: 100, top: 100, width: 200, height: 100 };
  // Pointer directly above center (200, 100) -> 0 deg
  const up = computeGlowAngle(0, 200, 100, rect, 1);
  assert.equal(Math.round(up), 0);
  // Pointer directly to the right -> 90 deg
  const right = computeGlowAngle(0, 300, 150, rect, 1);
  assert.equal(Math.round(right), 90);
});

test('computeArriveDelayMs caps stagger sequence to prevent sluggish long lists', () => {
  assert.equal(computeArriveDelayMs(0, 60, 6), 0);
  assert.equal(computeArriveDelayMs(3, 60, 6), 180);
  assert.equal(computeArriveDelayMs(20, 60, 6), 360);
  assert.equal(computeArriveDelayMs(-2, 60, 6), 0);
});

test('parseMetricNumber and formatMetricValue preserve decimals, prefixes and suffixes', () => {
  const m1 = parseMetricNumber('1.55M+');
  assert.deepEqual(m1, { prefix: '', target: 1.55, decimals: 2, suffix: 'M+' });
  assert.equal(formatMetricValue(m1, 1.55), '1.55M+');

  const m2 = parseMetricNumber('8 en <60s');
  assert.deepEqual(m2, { prefix: '', target: 8, decimals: 0, suffix: ' en <60s' });
  assert.equal(formatMetricValue(m2, 7.6), '8 en <60s');

  const m3 = parseMetricNumber('$0.50 USD');
  assert.deepEqual(m3, { prefix: '$', target: 0.5, decimals: 2, suffix: ' USD' });
  assert.equal(formatMetricValue(m3, 0.5), '$0.50 USD');

  assert.equal(parseMetricNumber('Bedrock Nova 2'), null);
  assert.equal(parseMetricNumber('Zero any'), null);
  assert.equal(parseMetricNumber('24/7'), null);
});
