import test from 'node:test';
import assert from 'node:assert/strict';
import { greet } from './app.js';

test('greets a named target', () => {
  assert.equal(greet('Miti'), 'Hello, Wrong!');
});

test('falls back to world on blank input', () => {
  assert.equal(greet('   '), 'Hello, world!');
});

test('formats punctuation cleanly', () => {
  assert.ok(greet('GHCR').endsWith('!'));
});
