export type Shortcut = {
  id: string;
  name: string;
  url: string;
  icon: 'code' | 'sparkles' | 'play' | 'mail' | 'drive' | 'music';
  theme: 'ink' | 'mint' | 'red' | 'blue' | 'cream' | 'green';
};

export const shortcuts: readonly Shortcut[] = [
  { id: 'github', name: 'GitHub', url: 'https://github.com/', icon: 'code', theme: 'ink' },
  { id: 'chatgpt', name: 'ChatGPT', url: 'https://chatgpt.com/', icon: 'sparkles', theme: 'mint' },
  { id: 'youtube', name: 'YouTube', url: 'https://www.youtube.com/', icon: 'play', theme: 'red' },
  { id: 'gmail', name: 'Gmail', url: 'https://mail.google.com/', icon: 'mail', theme: 'blue' },
  { id: 'drive', name: 'Google Drive', url: 'https://drive.google.com/', icon: 'drive', theme: 'cream' },
  { id: 'spotify', name: 'Spotify', url: 'https://open.spotify.com/', icon: 'music', theme: 'green' },
];

// An allowlist keeps dangerous schemes out when shortcuts are edited.
export function safeShortcutUrl(raw: string): string | null {
  if (raw.length > 2048 || /[\u0000-\u001f\u007f]/.test(raw)) return null;
  try {
    const url = new URL(raw);
    if (url.protocol !== 'https:' || url.username || url.password) return null;
    return url.href.length <= 2048 ? url.href : null;
  } catch {
    return null;
  }
}

// Only the editor accepts shorthand. Stored destinations must already be HTTPS.
export function normalizeWebsite(input: string): string | null {
  const value = input.trim();
  if (/^https:\/\//i.test(value)) return safeShortcutUrl(value);
  const host = value.split(/[/?#]/, 1)[0] ?? '';
  if (!/^[^\s:@\\.]+(?:\.[^\s:@\\.]+)+(?::\d+)?$/.test(host)) return null;
  return safeShortcutUrl('https://' + value);
}

export function nextShortcutIndex(index: number, count: number, columns: number, key: string): number {
  if (count <= 0 || index < 0 || index >= count) return index;
  const width = Math.max(1, columns);
  const row = Math.floor(index / width);
  switch (key) {
    case 'Home': return 0;
    case 'End': return count - 1;
    case 'ArrowRight':
      return index + 1 < count && Math.floor((index + 1) / width) === row ? index + 1 : index;
    case 'ArrowLeft':
      return index > 0 && Math.floor((index - 1) / width) === row ? index - 1 : index;
    case 'ArrowDown':
      return index + width < count ? index + width : index;
    case 'ArrowUp':
      return index >= width ? index - width : index;
    default: return index;
  }
}

export function restoreOrder(raw: string | null): readonly Shortcut[] {
  if (!raw) return shortcuts;
  try {
    const ids: unknown = JSON.parse(raw);
    if (!Array.isArray(ids) || ids.length !== shortcuts.length) return shortcuts;
    const remaining = new Map(shortcuts.map(item => [item.id, item]));
    const ordered: Shortcut[] = [];
    for (const id of ids) {
      const item = remaining.get(id);
      if (!item) return shortcuts;
      remaining.delete(id);
      ordered.push(item);
    }
    return ordered;
  } catch {
    return shortcuts;
  }
}

export function swapTiles(items: readonly Shortcut[], from: number, to: number) {
  const source = items[from];
  const target = items[to];
  if (!source || !target || from === to) return items;
  const next = [...items];
  next[from] = target;
  next[to] = source;
  return next;
}

export const iconNames = ['code', 'sparkles', 'play', 'mail', 'drive', 'music'] as const;
export const themes = ['ink', 'mint', 'red', 'blue', 'cream', 'green'] as const;

export function parseShelf(raw: string): Shortcut[] | null {
  try {
    const data = JSON.parse(raw);
    if (!Array.isArray(data)) return null;
    const ids = new Set<string>();
    const items: Shortcut[] = [];
    for (const item of data) {
      if (!item || typeof item.id !== 'string' || !item.id || ids.has(item.id) ||
          typeof item.name !== 'string' || !item.name.trim() || item.name.length > 32 ||
          typeof item.url !== 'string' || !safeShortcutUrl(item.url) ||
          !iconNames.includes(item.icon) || !themes.includes(item.theme)) return null;
      ids.add(item.id);
      items.push(item);
    }
    return items;
  } catch { return null; }
}

export function searchShortcuts(items: readonly Shortcut[], query: string) {
  const term = query.trim().toLowerCase();
  if (!term) return items;
  return items.filter(item => item.name.toLowerCase().includes(term) ||
    new URL(item.url).hostname.includes(term));
}
