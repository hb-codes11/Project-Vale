import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { brandLogo } from '../lib/brands';
import type { Shortcut } from '../lib/shortcuts';
import LiquidDrag from './LiquidDrag.jsx';

const colors = {
  ink: '#dae3f0', mint: '#bfeee3', red: '#ffded9',
  blue: '#dbe8ff', cream: '#fff0cc', green: '#153b30',
};

export default function Browse({ items }: { items: readonly Shortcut[] }) {
  const [index, setIndex] = useState(0);
  const active = items[index];
  if (!active) return <p>Add a shortcut on Home to start browsing.</p>;

  const slides = items.map(item => ({
    title: item.name,
    image: brandLogo(item.url) ?? '/icons/128.png',
    background: colors[item.theme],
    color: item.theme === 'green' ? '#ffffff' : '#122338',
  }));

  return (
    <section className="browse" aria-label="Browse shortcuts">
      <div className="lens">
        <LiquidDrag items={slides} ariaLabel="Shortcut carousel" maxDpr={1.5}
          titleSize={0.58} imageSize={0.72} onIndexChange={setIndex} />
      </div>
      <div className="launch">
        <span>{index + 1} / {items.length}</span>
        <a href={active.url} rel="noreferrer">Open {active.name} <ArrowUpRight size={18} /></a>
        <span>Drag or use ← →</span>
      </div>
    </section>
  );
}
