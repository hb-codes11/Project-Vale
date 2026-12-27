import assert from 'node:assert/strict';
import fs from 'node:fs';
const path = new URL('../.output/chrome-mv3/manifest.json', import.meta.url);
const manifest = JSON.parse(fs.readFileSync(path, 'utf8'));
assert.equal(manifest.manifest_version, 3);
assert.equal(manifest.chrome_url_overrides?.newtab, 'newtab.html');
assert.deepEqual(manifest.permissions, ['favicon', 'search']);
assert.equal(manifest.host_permissions?.length ?? 0, 0);
assert.equal(manifest.optional_permissions?.length ?? 0, 0);
assert.equal(manifest.optional_host_permissions?.length ?? 0, 0);
assert.equal(manifest.content_scripts?.length ?? 0, 0);
assert.equal(manifest.background, undefined);
assert.match(manifest.content_security_policy.extension_pages, /connect-src 'none'/);
assert.match(manifest.content_security_policy.extension_pages, /img-src 'self';/);
assert.match(manifest.content_security_policy.extension_pages, /script-src 'self'/);
console.log('Manifest V3, new-tab override, favicon and search permissions, and offline CSP verified.');

const page = new URL('newtab.html', path);
const clockFont = fs.readFileSync(new URL('fonts/outfit-latin-700.woff2', page));
assert.equal(clockFont.toString('ascii', 0, 4), 'wOF2');
assert.ok(fs.existsSync(new URL('fonts/OFL.txt', page)));
assert.equal(fs.readFileSync(new URL('fonts/bodoni-moda-latin-400.woff2', page)).toString('ascii', 0, 4), 'wOF2');
assert.ok(fs.existsSync(new URL('fonts/bodoni-OFL.txt', page)));
const html = fs.readFileSync(page, 'utf8');
assert.doesNotMatch(html, /localhost|127\.0\.0\.1|@vite\/client/i);
assert.match(html, /<script[^>]+src=/);
assert.match(html, /class="recovery"/);
for (const [, asset] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
  const file = new URL(asset.replace(/^\//, ''), page);
  assert.ok(file.href.startsWith(new URL('.', page).href), 'Unexpected external asset ' + asset);
  assert.ok(fs.statSync(file).size > 0, 'Missing asset ' + asset);
}
console.log('Offline page and local asset references verified.');
