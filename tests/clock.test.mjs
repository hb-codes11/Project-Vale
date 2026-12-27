import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatClock, greeting } from '../lib/clock.ts';

test('greetings follow the local hour, including boundaries', () => {
  assert.equal(greeting(0), 'Good morning');
  assert.equal(greeting(11), 'Good morning');
  assert.equal(greeting(12), 'Good afternoon');
  assert.equal(greeting(17), 'Good afternoon');
  assert.equal(greeting(18), 'Good evening');
  assert.equal(greeting(23), 'Good evening');
});

test('midnight and noon use 12-hour clock periods', () => {
  assert.equal(formatClock(new Date(2026, 11, 22, 0, 5), 'en-US').time, '12:05');
  assert.equal(formatClock(new Date(2026, 11, 22, 0, 5), 'en-US').period, 'AM');
  assert.equal(formatClock(new Date(2026, 11, 22, 12, 5), 'en-US').period, 'PM');
});

test('date and minute formatting use local time', () => {
  const result = formatClock(new Date(2026, 11, 22, 21, 3), 'en-US');
  assert.equal(result.time, '09:03');
  assert.equal(result.period, 'PM');
  assert.equal(result.date, 'Tuesday, December 22');
});

import { defaults, parseDashboard } from '../lib/dashboard.ts';

test('24-hour mode uses zero at midnight and omits the period', () => {
  const midnight = formatClock(new Date(2026, 0, 1, 0, 5), 'en-US', true);
  assert.equal(midnight.time, '00:05');
  assert.equal(midnight.period, '');
  assert.equal(formatClock(new Date(2026, 0, 1, 13, 42), 'en-US', true).time, '13:42');
});

test('dashboard settings accept only boolean values', () => {
  assert.deepEqual(parseDashboard('broken'), defaults);
  assert.deepEqual(parseDashboard('{"compact":"false","hints":0}'), defaults);
  assert.deepEqual(parseDashboard('{"greeting":false}'), { ...defaults, greeting: false });
});

import { themes, nextTheme } from '../lib/dashboard.ts';

test('theme preferences default to Summit and preserve saved scenes', () => {
  assert.deepEqual(themes.map(t => t.id), ['summit', 'ascii', 'dusk', 'forest', 'cafe']);
  assert.equal(parseDashboard(null).theme, 'summit');
  for (const theme of ['twilight', 'aurora', 'bloom', 'orbit', 'ink']) {
    assert.deepEqual(parseDashboard(JSON.stringify({ theme, hints: false })), { ...defaults, theme: 'summit', hints: false });
  }
  for (const { id } of themes) {
    assert.equal(parseDashboard(JSON.stringify({ theme: id })).theme, id);
  }
  for (const raw of ['{"compact":true}', '{"compact":true,"theme":"invalid"}']) {
    assert.deepEqual(parseDashboard(raw), { ...defaults, compact: true });
  }
});

test('theme switch visits each scene and wraps around', () => {
  let id = defaults.theme;
  for (const theme of themes) {
    assert.equal(id, theme.id);
    id = nextTheme(id);
  }
  assert.equal(id, defaults.theme);
});

test('clock styles preserve Anteric and default older or invalid preferences to Cinemate', () => {
  assert.equal(parseDashboard('{"clockStyle":"Anteric"}').clockStyle, 'Anteric');
  assert.equal(parseDashboard('{"theme":"forest"}').clockStyle, 'Cinemate');
  assert.equal(parseDashboard('{"clockStyle":"mono"}').clockStyle, 'Cinemate');
});
