// Match the destination, never a user-supplied label or a substring of the URL.
const logos = new Map([
  ['github.com', 'github_light'],
  ['chatgpt.com', 'openai'],
  ['chat.openai.com', 'openai'],
  ['youtube.com', 'youtube'],
  ['music.youtube.com', 'youtube-music'],
  ['youtu.be', 'youtube'],
  ['mail.google.com', 'gmail'],
  ['gmail.com', 'gmail'],
  ['drive.google.com', 'drive'],
  ['open.spotify.com', 'spotify'],
  ['spotify.com', 'spotify'],
]);

export function brandLogo(href: string) {
  try {
    const url = new URL(href);
    if (url.protocol !== 'https:' || url.username || url.password || url.port) return null;
    const file = logos.get(url.hostname.replace(/^www\./, ''));
    return file ? '/logos/' + file + '.svg' : null;
  } catch { return null; }
}

// LiquidDrag needs a local image URL for its WebGL texture.
export function shortcutImage(href: string, icon: import('./shortcuts').Shortcut['icon']) {
  return brandLogo(href) ?? '/icons/' + icon + '.svg';
}

// Share one lookup per site. Never include paths, query strings or fragments.
export function faviconPage(href: string): string | null {
  if (brandLogo(href)) return null;
  try {
    const url = new URL(href);
    if (url.protocol !== 'https:' || url.username || url.password) return null;
    return url.origin + '/';
  } catch {
    return null;
  }
}
