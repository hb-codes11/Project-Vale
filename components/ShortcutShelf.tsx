import { brandLogo } from '../lib/brands';
import { ShortcutEditor } from './ShortcutEditor';
import { ArrowUpRight, AudioLines, Code2, HardDrive, Mail, Play, Sparkles } from 'lucide-react';
import { type KeyboardEvent, useLayoutEffect, useRef, useState } from 'react';
import { type Shortcut, nextShortcutIndex, safeShortcutUrl, swapTiles } from '../lib/shortcuts';

const icons = {
  code: Code2,
  sparkles: Sparkles,
  play: Play,
  mail: Mail,
  drive: HardDrive,
  music: AudioLines,
};

export function ShortcutShelf({ hints, shortcuts, commit }: {
  hints: boolean;
  shortcuts: readonly Shortcut[];
  commit: (items: readonly Shortcut[]) => void;
}) {
  const grid = useRef<HTMLDivElement>(null);

  const [message, setMessage] = useState('');
  const focusAfterMove = useRef<number | null>(null);

  // Wait until React has put the moved link in its new grid position.
  useLayoutEffect(() => {
    const index = focusAfterMove.current;
    if (index === null) return;
    grid.current?.querySelectorAll<HTMLAnchorElement>('a[href]')[index]?.focus();
    focusAfterMove.current = null;
  }, [shortcuts]);

  function handleArrows(event: KeyboardEvent<HTMLDivElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const direction = event.key;
    if (!['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(direction)) return;
    const container = grid.current;
    if (!container || !(event.target instanceof HTMLElement)) return;

    const links = Array.from(container.querySelectorAll<HTMLAnchorElement>('a[href]'));
    const current = event.target.closest('a');
    const index = links.findIndex(link => link === current);
    if (index < 0) return;

    // CSS controls the number of columns at each breakpoint. Read its computed
    // value so navigation follows the visual grid on every screen size.
    const columns = getComputedStyle(container).gridTemplateColumns.split(/\s+/).length;
    const next = nextShortcutIndex(index, links.length, columns, direction);
    event.preventDefault();
    if (event.shiftKey && direction.startsWith('Arrow')) {
      const moved = swapTiles(shortcuts, index, next);
      if (moved === shortcuts) return;
      focusAfterMove.current = next;
      commit(moved);
      setMessage(moved[next]?.name + ' moved to position ' + (next + 1));
      return;
    }
    links[next]?.focus();
  }

  return (
    <section className="shelf" aria-labelledby="shelf-title">
      <div className="shelf-heading">
        <h2 id="shelf-title">Your shortcuts</h2>
        {hints && <span className="key-hint">Arrows to navigate · <kbd>Shift</kbd> + arrows to swap</span>}
        <ShortcutEditor items={shortcuts} save={commit} />
      </div>
      <p role="status" className="sr-only">{message}</p>
      <nav aria-label="Favorite websites">
        <div className="tile-grid" ref={grid} onKeyDown={handleArrows}>
          {shortcuts.map(shortcut => {
            const href = safeShortcutUrl(shortcut.url);
            if (!href) return null;
            const logo = brandLogo(href);
            const Icon = icons[shortcut.icon];

            return (
              <a
                key={shortcut.id}
                href={href}
                rel="noreferrer"
                className="shortcut-tile"
                data-theme={shortcut.theme}
                aria-label={shortcut.name}
              >
                <div className="tile-art">
                  {logo
                    ? <img className="brand-logo" src={logo} alt="" />
                    : <Icon size={44} strokeWidth={1.8} aria-hidden="true" />}
                  <ArrowUpRight className="tile-arrow" size={15} aria-hidden="true" />
                </div>
                <span className="tile-label">{shortcut.name}</span>
              </a>
            );
          })}
        </div>
      </nav>
    </section>
  );
}
