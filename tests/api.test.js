import assert from 'node:assert/strict';
import { test, before, after } from 'node:test';
import { spawn } from 'node:child_process';
import { setTimeout as delay } from 'node:timers/promises';
// use global fetch available in Node 18+

let server;
let port = 3100 + Math.floor(Math.random() * 2000);

before(async () => {
  server = spawn('node', ['src/server.js'], { env: { ...process.env, PORT: String(port) }, stdio: 'inherit' });
  await delay(800);
});

after(async () => {
  if (server) server.kill();
});

test('health endpoint works', async () => {
  const res = await fetch(`http://localhost:${port}/api/health`);
  assert.equal(res.status, 200);
});

test('generate returns ideas', async () => {
  const res = await fetch(`http://localhost:${port}/api/generate`, {
    method: 'POST',
    body: JSON.stringify({ prompt: 'ranking tweets', count: 7 }),
    headers: { 'content-type': 'application/json' }
  });
  assert.equal(res.status, 200);
  const json = await res.json();
  assert.ok(Array.isArray(json.ideas));
  assert.ok(json.ideas.length > 0);
});
