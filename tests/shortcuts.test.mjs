import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalizeWebsite, nextShortcutIndex, safeShortcutUrl, shortcuts, restoreOrder, swapTiles } from '../lib/shortcuts.ts';
import { parseClockFont } from '../lib/appearance.ts';

test('every default shortcut has a unique id and a valid HTTPS destination', () => {
  assert.equal(new Set(shortcuts.map(x => x.id)).size, shortcuts.length);
  for (const shortcut of shortcuts) assert.equal(safeShortcutUrl(shortcut.url), shortcut.url);
});

test('disallow active schemes, insecure protocols, embedded credentials and malformed values', () => {
  for (const url of [
    'javascript:alert(1)', 'http://example.com', 'data:text/html,test',
    'file:///tmp/test', 'https://user:password@example.com', 'not a URL',
    'https://example.com/\n',
  ]) assert.equal(safeShortcutUrl(url), null);
});

test('validate local clock font values and fall back safely', () => {
  for (const font of ['system', 'avenir', 'serif', 'mono']) assert.equal(parseClockFont(font), font);
  for (const invalid of [null, '', 'other', {}, 1]) assert.equal(parseClockFont(invalid), 'system');
});

test('TV-style keyboard navigation follows grid rows and stops at edges', () => {
  assert.equal(nextShortcutIndex(0, 6, 3, 'ArrowRight'), 1);
  assert.equal(nextShortcutIndex(2, 6, 3, 'ArrowRight'), 2);
  assert.equal(nextShortcutIndex(3, 6, 3, 'ArrowLeft'), 3);
  assert.equal(nextShortcutIndex(1, 6, 3, 'ArrowDown'), 4);
  assert.equal(nextShortcutIndex(4, 6, 3, 'ArrowDown'), 4);
  assert.equal(nextShortcutIndex(4, 6, 3, 'ArrowUp'), 1);
  assert.equal(nextShortcutIndex(0, 6, 3, 'End'), 5);
  assert.equal(nextShortcutIndex(5, 6, 3, 'Home'), 0);
});

test('swap keeps defaults intact and restores the saved ID order', () => {
  const moved = swapTiles(shortcuts, 0, 3);
  assert.equal(moved[3], shortcuts[0]);
  assert.equal(moved[0], shortcuts[3]);
  assert.equal(swapTiles(shortcuts, 0, -1), shortcuts);
  assert.equal(swapTiles(shortcuts, 0, 0), shortcuts);
  assert.deepEqual(restoreOrder(JSON.stringify(moved.map(item => item.id))), moved);
});

test('invalid, duplicate or foreign IDs restore the full default shelf', () => {
  const rest = shortcuts.slice(1).map(item => item.id);
  for (const first of [rest[0], 'unknown', { url: 'https://example.com' }]) {
    assert.equal(restoreOrder(JSON.stringify([first, ...rest])), shortcuts);
  }
  for (const raw of [null, 'broken', '{}', '[]']) assert.equal(restoreOrder(raw), shortcuts);
});

import { parseShelf } from '../lib/shortcuts.ts';

test('custom shortcuts support an empty shelf and reject invalid records', () => {
  assert.deepEqual(parseShelf('[]'), []);
  assert.deepEqual(parseShelf(JSON.stringify(shortcuts)), shortcuts);
  for (const invalid of [{ url: 'javascript:alert(1)' }, { icon: 'unknown' }, { theme: 'gray' }, { name: ' ' }])
    assert.equal(parseShelf(JSON.stringify([{ ...shortcuts[0], ...invalid }])), null);
  assert.equal(parseShelf(JSON.stringify([shortcuts[0], shortcuts[0]])), null);
});

import { brandLogo } from '../lib/brands.ts';
import { existsSync } from 'node:fs';

test('each default site resolves to its own bundled brand asset', () => {
  const files = shortcuts.map(item => brandLogo(item.url));
  assert.equal(new Set(files).size, 6);
  for (const file of files) {
    assert.ok(file && existsSync(new URL('../public' + file, import.meta.url)));
  }
});

test('logo selection follows the HTTPS hostname only', () => {
  assert.equal(brandLogo('https://www.github.com/team'), '/logos/github_light.svg');
  for (const url of ['https://github.com.example.org', 'https://example.org/github.com',
    'http://github.com', 'https://github.com@other.com', 'invalid'])
    assert.equal(brandLogo(url), null);
});

import { shortcutImage } from '../lib/brands.ts';
import { iconNames } from '../lib/shortcuts.ts';

test('all custom shortcuts have a packaged image for the shelf, rail and carousel', () => {
  for (const icon of iconNames) {
    const src = shortcutImage('https://example.com/', icon);
    assert.equal(src, '/icons/' + icon + '.svg');
    assert.ok(existsSync(new URL('../public' + src, import.meta.url)));
    assert.equal(shortcutImage('https://github.com/', icon), '/logos/github_light.svg');
  }
});

import { searchShortcuts } from '../lib/shortcuts.ts';

test('local shortcut search matches names and domains, preserving dock order', () => {
  assert.deepEqual(searchShortcuts(shortcuts, ' GIT '), [shortcuts[0]]);
  assert.deepEqual(searchShortcuts(shortcuts, 'google.com'), shortcuts.slice(3, 5));
  assert.deepEqual(searchShortcuts(shortcuts, '  '), shortcuts);
  assert.deepEqual(searchShortcuts(shortcuts, 'missing'), []);
});

test('YouTube Music has a distinct local mark', () => {
  const src = brandLogo('https://music.youtube.com/');
  assert.equal(src, '/logos/youtube-music.svg');
  assert.notEqual(src, brandLogo('https://youtube.com/'));
  assert.ok(existsSync(new URL('../public' + src, import.meta.url)));
});

test('the editor accepts bare domains and keeps paths, ports and full HTTPS links', () => {
  assert.equal(normalizeWebsite(' Claude.AI '), 'https://claude.ai/');
  assert.equal(normalizeWebsite('music.youtube.com:8443/watch?v=42#song'), 'https://music.youtube.com:8443/watch?v=42#song');
  assert.equal(normalizeWebsite('https://example.com/a'), 'https://example.com/a');
  assert.equal(safeShortcutUrl('claude.ai'), null);
});

test('the editor does not guess domains or rewrite other protocols', () => {
  for (const input of ['', 'claude', 'not a.domain', '//example.com', 'http://example.com',
    'javascript:alert(1)', 'data:text/plain,a.b', 'file:///example.com', 'user@example.com',
    'https://user:pass@example.com', 'a..b', 'example.com/' + 'a'.repeat(2040)]) {
    assert.equal(normalizeWebsite(input), null, input);
  }
});

import { faviconPage } from '../lib/brands.ts';

test('favicon lookups use only the site origin and skip packaged or unsafe links', () => {
  assert.equal(faviconPage('https://claude.ai/chat/private?token=secret#page'), 'https://claude.ai/');
  assert.equal(faviconPage('https://docs.example.org:8443/a'), 'https://docs.example.org:8443/');
  for (const url of ['https://github.com/repo', 'http://example.com', 'https://user@example.com', 'bad']) {
    assert.equal(faviconPage(url), null);
  }
});
