import assert from 'node:assert/strict';
import test from 'node:test';
import { requireOwnerAdmin, signToken, verifyToken } from '../backend/src/middleware/auth.mjs';
import {
  checkRateLimit,
  fetchFromOTCFeed,
  validateCandlesPayload,
} from '../backend/src/services/otcfeed.mjs';

test('JWT signing and OWNER_ADMIN authorization enforcement', () => {
  const secret = 'test-secret-key';
  const studentToken = signToken({ email: 's@test.com', role: 'STUDENT' }, secret);
  const adminToken = signToken({ email: 'mahmoud@lider.com', role: 'OWNER_ADMIN' }, secret);

  assert.equal(verifyToken(studentToken, secret).role, 'STUDENT');
  assert.equal(requireOwnerAdmin(`Bearer ${studentToken}`, secret).authorized, false);
  assert.equal(requireOwnerAdmin(`Bearer ${adminToken}`, secret).authorized, true);
  assert.equal(requireOwnerAdmin('Bearer invalid.token.here', secret).authorized, false);
});

test('OTCFeed refuses Quotex Global and never fabricates candles when unconfigured', async () => {
  const qg = await fetchFromOTCFeed({
    symbol: 'EURUSD_QUOTEX_GLOBAL',
    timeframe: '15m',
    clientKey: 'test-qg',
  });
  assert.equal(qg.body.status, 'UNAVAILABLE');
  assert.equal(qg.body.candles.length, 0);

  const unconfigured = await fetchFromOTCFeed({
    symbol: 'EUR/USD',
    timeframe: '15m',
    clientKey: 'test-unconf',
  });
  assert.equal(unconfigured.statusCode, 503);
  assert.equal(unconfigured.body.status, 'UNAVAILABLE');
  assert.equal(unconfigured.body.candles.length, 0);
});

test('validateCandlesPayload rejects malformed data and accepts valid OHLCV', () => {
  assert.equal(validateCandlesPayload(null), false);
  assert.equal(validateCandlesPayload({ candles: [{ open: 'bad' }] }), false);
  assert.equal(
    validateCandlesPayload({
      candles: [{ timestamp: 1700000000000, open: 1.1, high: 1.12, low: 1.09, close: 1.11 }],
    }),
    true
  );
});

test('Rate limiter blocks after exceeding threshold', () => {
  const key = 'rate-test-client';
  let allowedCount = 0;
  for (let i = 0; i < 35; i++) {
    if (checkRateLimit(key)) allowedCount++;
  }
  assert.equal(allowedCount, 30);
});
