import { parseShelf, restoreOrder, shortcuts, type Shortcut } from './shortcuts';

const key = 'vale:shortcuts:v2';
const legacy = 'vale:shortcut-order:v1';

export function readOrder() {
  try {
    const raw = localStorage.getItem(key);
    return (raw && parseShelf(raw)) || restoreOrder(localStorage.getItem(legacy));
  }
  catch { return shortcuts; }
}

export function saveOrder(items: readonly Shortcut[]) {
  try {
    localStorage.setItem(key, JSON.stringify(items));
    return true;
  } catch {
    return false;
  }
}

export function watchOrder(refresh: () => void) {
  function onStorage(event: StorageEvent) {
    if (event.key === key || event.key === null) refresh();
  }
  window.addEventListener('storage', onStorage);
  return () => window.removeEventListener('storage', onStorage);
}
