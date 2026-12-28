import assert from 'node:assert/strict';
import { test } from 'node:test';

import { hexToHsl, parseColor } from '../dist/index.esm.js';

test('three-digit hex colours expand like six-digit ones', () => {
  assert.deepEqual(hexToHsl('#f00'), { h: 0, s: 100, l: 50 });
  assert.deepEqual(parseColor('#0F0'), hexToHsl('#00ff00'));
  assert.deepEqual(parseColor(' #36c '), hexToHsl('#3366cc'));
});
