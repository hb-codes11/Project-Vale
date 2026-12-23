import { House, ListChecks, NotebookPen, GalleryHorizontalEnd, Settings2, Globe } from 'lucide-react';
import type { Shortcut } from '../lib/shortcuts';
import { brandLogo } from '../lib/brands';

const views = [
  ['Home', House], ['Browse', GalleryHorizontalEnd], ['Tasks', ListChecks],
  ['Notes', NotebookPen], ['Settings', Settings2],
] as const;
export type View = typeof views[number][0];

type Props = {
  view: View;
  select: (view: View) => void;
  name: string | null;
  items: readonly Shortcut[];
};

export function Sidebar({ view, select, name, items }: Props) {
  return (
    <header className="rail">
      <div className="identity">
        <img src="/icons/48.png" width="32" height="32" alt="Vale" />
        <strong>{name || 'vale.'}</strong>
      </div>
      <nav aria-label="Vale views">
        {views.map(([label, Icon]) => (
          <button key={label} title={label} aria-label={label} aria-pressed={view === label} onClick={() => select(label)}>
            <Icon size={18} /><span>{label}</span>
          </button>
        ))}
      </nav>
      {items.length > 0 && <nav className="favorites" aria-label="Quick launch">
        {items.map(item => {
          const logo = brandLogo(item.url);
          return <a key={item.id} href={item.url} rel="noreferrer" title={item.name}>
            <i>{logo ? <img src={logo} alt="" /> : <Globe size={17} />}</i>
            <span>{item.name}</span>
          </a>;
        })}
      </nav>}
    </header>
  );
}
