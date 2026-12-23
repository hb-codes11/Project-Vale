import { ShortcutMark } from './ShortcutMark';
import { ShortcutEditor } from './ShortcutEditor';
import { ShortcutSearch } from './ShortcutSearch';
import { type KeyboardEvent, useLayoutEffect, useRef, useState } from 'react';
import { type Shortcut, nextShortcutIndex, safeShortcutUrl, swapTiles } from '../lib/shortcuts';

export function ShortcutShelf({ hints, shortcuts, commit }: {
  hints: boolean;
  shortcuts: readonly Shortcut[];
  commit: (items: readonly Shortcut[]) => void;
}) {
  const grid = useRef<HTMLDivElement>(null);

  const [message, setMessage] = useState('');
  const focusAfterMove = useRef<number | null>(null);

  const positions = useRef(new Map<HTMLAnchorElement, DOMRect>());

  // Wait until React has put the moved link in its new grid position.
  useLayoutEffect(() => {
    const index = focusAfterMove.current;
    if (index === null) return;
    grid.current?.querySelectorAll<HTMLAnchorElement>('a[href]')[index]?.focus();
    // Read both new positions before starting either animation.
    const shifts = Array.from(positions.current, ([link, before]) => {
      link.getAnimations().forEach(animation => animation.cancel());
      const after = link.getBoundingClientRect();
      return { link, x: before.left - after.left, y: before.top - after.top };
    });
    positions.current.clear();
    for (const { link, x, y } of shifts) {
      link.animate([{ transform: `translate(${x}px, ${y}px)` }, { transform: 'none' }],
        { duration: 245, easing: 'cubic-bezier(.2,.8,.3,1)' });
    }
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
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        for (const link of [links[index], links[next]]) {
          if (link) positions.current.set(link, link.getBoundingClientRect());
        }
      }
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
        <h2 id="shelf-title" className="sr-only">Your shortcuts</h2>
        <ShortcutSearch items={shortcuts} />
        {hints && <span className="key-hint">Arrows to navigate · <kbd>Shift</kbd> + arrows to swap</span>}
        <ShortcutEditor items={shortcuts} save={commit} />
      </div>
      <p role="status" className="sr-only">{message}</p>
      <nav aria-label="Favorite websites">
        <div className="tile-grid" ref={grid} onKeyDown={handleArrows}>
          {shortcuts.map(shortcut => {
            const href = safeShortcutUrl(shortcut.url);
            if (!href) return null;

            return (
              <a
                key={shortcut.id}
                href={href}
                rel="noreferrer"
                className="shortcut-tile"
                data-theme={shortcut.theme}
                title={shortcut.name}
                aria-label={shortcut.name}
              >
                <div className="tile-art">
                  <ShortcutMark item={shortcut} />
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
