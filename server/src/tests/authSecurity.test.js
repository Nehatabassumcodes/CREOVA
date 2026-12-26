import test from 'node:test';
import assert from 'node:assert/strict';
import jwt from 'jsonwebtoken';
import { verifyCsrf } from '../middleware/csrfMiddleware.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const createMockNext = () => {
  let captured = null;
  const next = (err) => {
    captured = err || null;
  };
  return { next, getError: () => captured };
};

test('verifyCsrf rejects POST without matching header/cookie token', () => {
  const req = { method: 'POST', cookies: { creova_csrf: 'abc' }, headers: {} };
  const { next, getError } = createMockNext();
  verifyCsrf(req, {}, next);
  assert.equal(getError()?.statusCode, 403);
});

test('verifyCsrf allows POST with matching header/cookie token', () => {
  const req = {
    method: 'POST',
    cookies: { creova_csrf: 'token123' },
    headers: { 'x-csrf-token': 'token123' },
  };
  const { next, getError } = createMockNext();
  verifyCsrf(req, {}, next);
  assert.equal(getError(), null);
});

test('requireAuth rejects unauthenticated request with 401', async () => {
  const req = { cookies: {} };
  const { next, getError } = createMockNext();
  await requireAuth(req, {}, next);
  assert.equal(getError()?.statusCode, 401);
});

test('requireAuth rejects malformed JWT with 401', async () => {
  const req = { cookies: { creova_token: 'not-a-jwt' } };
  const { next, getError } = createMockNext();
  await requireAuth(req, {}, next);
  assert.equal(getError()?.statusCode, 401);
});

test('jwt signing and verification smoke check', () => {
  const token = jwt.sign({ sub: 'u1', tv: 0 }, 'test-secret', { expiresIn: '1h' });
  const decoded = jwt.verify(token, 'test-secret');
  assert.equal(decoded.sub, 'u1');
});
