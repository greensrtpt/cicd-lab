const test = require('node:test');
const assert = require('node:assert/strict');
const { findClashes } = require('../src/findClashes');

const a = { room: '301', day: 'Mon', start: 540, end: 600 };
const b = { room: '301', day: 'Mon', start: 570, end: 630 };
const c = { room: '301', day: 'Mon', start: 600, end: 660 };

test('No sessions returns an empty list', () => {
  assert.deepEqual(findClashes([]), []);
});

test('Overlapping sessions return exactly one pair', () => {
  assert.deepEqual(findClashes([a, b]), [[a, b]]);
});

test('Back-to-back sessions do not clash', () => {
  assert.deepEqual(findClashes([a, c]), []);
});

test('Each clashing pair appears only once', () => {
  assert.deepEqual(findClashes([a, b, c]), [
    [a, b],
    [b, c]
  ]);
});
