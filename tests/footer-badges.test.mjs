import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const footer = readFileSync(new URL('../src/components/Footer.astro', import.meta.url), 'utf8');

test('footer links the PeerPush listing with its badge', () => {
  assert.match(footer, /href="https:\/\/peerpush\.com\/p\/pulsecro"/);
  assert.match(footer, /src="https:\/\/peerpush\.com\/p\/pulsecro\/badge\.png"/);
  assert.match(footer, /alt="PulseCRO on PeerPush"/);
});

test('SaaSHub badge points at the real listing slug', () => {
  assert.match(footer, /saashub\.com\/pulse-cro\?/);
  assert.doesNotMatch(footer, /saashub\.com\/pulsecro\?/);
});
