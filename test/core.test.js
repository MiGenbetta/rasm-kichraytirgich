import test from 'node:test';
import assert from 'node:assert';
import { fit, size, outName, toTarget } from '../public/core.js';

test('o‘lcham va nom', () => {
  assert.deepEqual(fit(4000, 3000, 1280), [1280, 960]);
  assert.deepEqual(fit(600, 400, 1280), [600, 400]);
  assert.equal(size(204800), '200 KB');
  assert.equal(outName('a.b.png', 'image/jpeg'), 'a.b-kichik.jpg');
});

test('chegaraga sig‘diradi', async () => {
  const encode = async (w, h, q) => ({ size: w * h * q });
  const r = await toTarget(encode, 2000, 1000, 300000);
  assert.ok(r.blob.size <= 300000 && r.w < 2000);
});
