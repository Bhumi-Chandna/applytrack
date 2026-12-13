import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import app from '../src/app.js';

// These requests are rejected before reaching the database, so MongoDB is not needed
let server, url;
before(() => {
  server = app.listen(0);
  url = `http://localhost:${server.address().port}/api/applications`;
});
after(() => server.close());

const send = (method, path, body) =>
  fetch(url + path, { method, headers: { 'Content-Type': 'application/json' }, body });

test('rejects a missing company and role', async () => {
  const res = await send('POST', '', '{}');
  assert.equal(res.status, 400);
  assert.match((await res.json()).error, /Company is required/);
});

test('rejects an invalid status', async () => {
  const res = await send('POST', '', JSON.stringify({
    company: 'Example',
    role: 'Engineer',
    status: 'Invalid',
  }));
  assert.equal(res.status, 400);
});

test('rejects an invalid link', async () => {
  const res = await send('POST', '', JSON.stringify({
    company: 'Example',
    role: 'Engineer',
    link: 'not-a-url',
  }));
  assert.equal(res.status, 400);
});

test('rejects broken JSON', async () => {
  assert.equal((await send('POST', '', '{bad')).status, 400);
});

test('rejects an invalid id', async () => {
  assert.equal((await send('DELETE', '/abc')).status, 400);
});
