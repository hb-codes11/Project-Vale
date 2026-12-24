import { createContext, useEffect, useState } from 'react';
import { faviconPage, shortcutImage } from '../lib/brands';
import type { Shortcut } from '../lib/shortcuts';

export const ShortcutImages = createContext(shortcutImage);

function iconSource(page: string) {
  const url = new URL('/_favicon/', location.origin);
  url.searchParams.set('pageUrl', page);
  url.searchParams.set('size', '64');
  url.searchParams.set('fallbackToHost', '1');
  return url.href;
}

// Chrome can return a successful image of its generic globe for an unknown site.
async function thumbnail(src: string) {
  const image = new Image();
  image.src = src;
  await image.decode();
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 16;
  canvas.getContext('2d')!.drawImage(image, 0, 0, 16, 16);
  return canvas.toDataURL();
}

export function useShortcutImages(items: readonly Shortcut[]) {
  const [icons, setIcons] = useState(new Map<string, string>());
  useEffect(() => {
    if (location.protocol !== 'chrome-extension:') return;
    const pages = new Set(items.map(item => faviconPage(item.url)).filter(page => page !== null));
    if (!pages.size) {
      setIcons(new Map());
      return;
    }

    let cancelled = false;
    async function load() {
      const placeholder = await thumbnail(iconSource('https://missing.invalid/')).catch(() => null);
      const found = new Map<string, string>();
      await Promise.all(Array.from(pages, async page => {
        const src = iconSource(page);
        const pixels = await thumbnail(src).catch(() => null);
        if (pixels && pixels !== placeholder) found.set(page, src);
      }));
      if (!cancelled) setIcons(found);
    }
    void load();
    return () => { cancelled = true; };
  }, [items]);

  return (href: string, icon: Shortcut['icon']) => {
    const page = faviconPage(href);
    return (page && icons.get(page)) || shortcutImage(href, icon);
  };
}
