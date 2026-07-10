const { test } = require('node:test');
const assert = require('node:assert');
const { checkUrl } = require('./index.js');

// A stand-in for fetch so tests run offline and instantly.
function fakeFetch(status) {
  return async () => ({ status });
}

test('healthy when the status matches what we expect', async () => {
  const result = await checkUrl('http://x', 200, 1000, fakeFetch(200));
  assert.strictEqual(result.ok, true);
  assert.strictEqual(result.status, 200);
});

test('unhealthy when the status is different', async () => {
  const result = await checkUrl('http://x', 200, 1000, fakeFetch(500));
  assert.strictEqual(result.ok, false);
  assert.strictEqual(result.status, 500);
});

test('reports how long the request took', async () => {
  const result = await checkUrl('http://x', 200, 1000, fakeFetch(200));
  assert.ok(result.durationMs >= 0);
});
