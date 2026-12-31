import {test} from 'node:test';
import assert from 'node:assert/strict';
import {advanceTurn} from '../../src/public/portraitMotion.js';

for (const hz of [30, 60, 120]) {
  test('a full turn visits all poses in order at ' + hz + ' Hz in either direction', () => {
    for (const target of [1, 0]) {
      const dt = 1000 / hz;
      let progress = 1 - target;
      const frames = new Set([Math.round(progress * 16)]);
      for (let frame = 1; frame * dt <= 900; frame++) {
        progress = advanceTurn(progress, target, dt, frame * dt);
        frames.add(Math.round(progress * 16));
      }
      assert.equal(progress, target);
      assert.deepEqual([...frames], Array.from({length:17}, (_, i) => target ? i : 16 - i));
    }
  });
}

test('a stalled renderer catches up on the first frame after the deadline', () => {
  const first = advanceTurn(0, 13 / 16, 300, 300);
  assert.ok(first > 0.4 && first < 13 / 16);
  assert.equal(advanceTurn(first, 13 / 16, 520, 820), 13 / 16);
  assert.equal(advanceTurn(1, 0, 5000, 5000), 0);
});
