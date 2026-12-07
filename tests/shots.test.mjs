import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateShots } from '../src/lib/shots-validate.mjs';

const ok = { name: 'goals-1', route: '/custom-objectives', waitFor: 'h1' };
test('accepts a valid entry', () => assert.deepEqual(validateShots([ok]), []));
test('rejects bad name', () => assert.match(validateShots([{ ...ok, name: 'Goals_1' }]).join(), /name/));
test('rejects duplicate name', () => assert.match(validateShots([ok, ok]).join(), /duplicate/));
test('rejects route without slash', () => assert.match(validateShots([{ ...ok, route: 'home' }]).join(), /route/));
test('rejects missing waitFor', () => assert.match(validateShots([{ ...ok, waitFor: '' }]).join(), /waitFor/));
