import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseName, parseTasks, localDay, todaysTasks } from '../lib/personal.ts';

test('first visit, skip and saved name stay distinct', () => {
  assert.equal(parseName(null), null);
  assert.equal(parseName(''), '');
  assert.equal(parseName('  Harsh '), 'Harsh');
  assert.equal(parseName({}), null);
});

test('local midnight hides completed tasks and keeps unfinished tasks', () => {
  const day = localDay(new Date(2026, 11, 31, 23, 59));
  const next = localDay(new Date(2027, 0, 1));
  const open = { id: '1', text: 'Learn WXT', completed: null };
  const done = { id: '2', text: 'Build', completed: day };
  const tasks = parseTasks([open, done, open, null, {}]);
  assert.deepEqual(todaysTasks(tasks, day), [open, done]);
  assert.deepEqual(todaysTasks(tasks, next), [open]);
});
