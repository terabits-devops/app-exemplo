const test = require('node:test');
const assert = require('node:assert');
const { createServer } = require('../server');

test('GET /health responde 200 com status ok', async () => {
  const server = createServer();
  await new Promise((resolve) => server.listen(0, resolve));
  const { port } = server.address();

  const res = await fetch(`http://127.0.0.1:${port}/health`);
  const body = await res.json();

  assert.strictEqual(res.status, 200);
  assert.strictEqual(body.status, 'ok');

  server.close();
});
