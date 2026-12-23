// Repair an existing local Vale dev installation without changing its Chrome ID.
// A clean checkout only needs the production directory.
import { existsSync, readFileSync, cpSync, mkdtempSync, renameSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
const output = fileURLToPath(new URL('../.output/', import.meta.url));
const old = join(output, 'chrome-mv3-dev');
const prod = join(output, 'chrome-mv3');
const oldManifest = join(old, 'manifest.json');
if (existsSync(oldManifest)) {
  const manifest = JSON.parse(readFileSync(oldManifest, 'utf8'));
  if (manifest.name !== 'Vale — Private New Tab' || manifest.chrome_url_overrides?.newtab !== 'newtab.html') {
    throw new Error('Unexpected extension in legacy folder. Skipping replacement.');
  }
  const tmp = mkdtempSync(join(output, 'vale-update-'));
  cpSync(prod, join(tmp, 'ready'), { recursive: true });
  renameSync(old, join(tmp, 'previous'));
  try { renameSync(join(tmp, 'ready'), old); }
  catch (error) { renameSync(join(tmp, 'previous'), old); throw error; }
  console.log('Updated legacy Vale folder with the checked offline build.');
}
