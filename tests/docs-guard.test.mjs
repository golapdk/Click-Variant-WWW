import { test } from 'node:test';
import assert from 'node:assert/strict';
import { assertLocalDb, assertLocalUrl } from '../scripts/docs-screenshots/guard.mjs';

test('refuses non-local DB host', () => { assert.throws(() => assertLocalDb('db.prod.example')); assert.throws(() => assertLocalDb('')); assert.throws(() => assertLocalDb(undefined)); });
test('allows 127.0.0.1', () => { assert.doesNotThrow(() => assertLocalDb('127.0.0.1')); assert.doesNotThrow(() => assertLocalDb('localhost')); });
test('refuses non-localhost base URL', () => { assert.throws(() => assertLocalUrl('https://app.pulsecro.com')); assert.throws(() => assertLocalUrl('http://localhost.evil.com')); });
test('allows http://127.0.0.1:4201', () => { assert.doesNotThrow(() => assertLocalUrl('http://127.0.0.1:4201')); assert.doesNotThrow(() => assertLocalUrl('http://localhost:3999/api')); });
