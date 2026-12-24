import { ShortcutSearch } from './ShortcutSearch';
import { useContext, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { ShortcutImages } from '../hooks/useShortcutImages';
import type { Shortcut } from '../lib/shortcuts';
import { ShortcutMark } from './ShortcutMark';
import LiquidDrag from './LiquidDrag.jsx';

const colors = {
  ink: '#e0e6ee', mint: '#ccede2', red: '#ffebe7',
  blue: '#e3edff', cream: '#fff4da', green: '#d1efdc',
};

export default function Browse({ items }: { items: readonly Shortcut[] }) {
  const shortcutImage = useContext(ShortcutImages);
  const [index, setIndex] = useState(0);
  const active = items[index];
  const strip = useRef<HTMLDivElement>(null);
  useEffect(() => {
    strip.current?.children[index]?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }, [index]);

  if (!active) return <p>Add a shortcut on Home to start browsing.</p>;
  const slides = items.map(item => {
    const image = shortcutImage(item.url, item.icon);
    return {
      title: item.name,
      image,
      imageScale: image.endsWith('/openai.svg') ? 1.45 : 1,
      background: image.endsWith('/spotify.svg') ? '#092217' : colors[item.theme],
      color: '#122338',
    };
  });
  const multiple = items.length > 1;
  function move(step: number) {
    setIndex(current => (current + step + items.length) % items.length);
  }

  return (
    <section className="browse" aria-label="Browse shortcuts" onKeyDown={event => {
      if ((event.target as HTMLElement).closest('.finder')) return;
      if (event.altKey || event.metaKey || event.ctrlKey) return;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        const next = (index + (event.key === 'ArrowLeft' ? -1 : 1) + items.length) % items.length;
        setIndex(next);
        if (strip.current?.contains(event.target as Node)) {
          strip.current.querySelectorAll('button')[next]?.focus();
        }
      }
    }}>
      <ShortcutSearch items={items} />
      <div className="browse-stage">
        {multiple && <button aria-label="Previous shortcut" onClick={() => move(-1)}><ChevronLeft /></button>}
        <div className="browse-icon">
          <LiquidDrag items={slides} ariaLabel="Drag to change shortcut" maxDpr={2}
            selectedIndex={index} keyboard={false} showArrows={false}
            duration={0.42} distortion={0.48} dispersion={0.2} shine={0.4}
            titleSize={0} imageSize={1.18} onIndexChange={setIndex} />
        </div>
        {multiple && <button aria-label="Next shortcut" onClick={() => move(1)}><ChevronRight /></button>}
      </div>
      <a className="browse-link" href={active.url} rel="noreferrer" aria-label={'Open ' + active.name}>
        <span key={active.id}>{active.name} <ArrowUpRight aria-hidden="true" /></span>
        <small>{new URL(active.url).hostname.replace(/^www\./, '')}</small>
      </a>
      {multiple && <div className="browse-strip" ref={strip} role="group" aria-label="Select shortcut">
        {items.map((item, i) => (
          <button key={item.id} title={item.name} aria-label={item.name} aria-pressed={index === i}
            onClick={() => setIndex(i)}>
            <ShortcutMark item={item} />
          </button>
        ))}
      </div>}
    </section>
  );
}
