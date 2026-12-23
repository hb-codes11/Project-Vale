import { Settings2 } from 'lucide-react';

const views = ['Home', 'Browse', 'Tasks', 'Notes', 'Settings'] as const;
export type View = typeof views[number];

export function Navigation({ view, select }: { view: View; select: (view: View) => void }) {
  return (
    <header className="rail">
      <div className="identity" translate="no">
        <img src="/icons/vale.svg" width="36" height="36" alt="Vale" />
        <strong aria-hidden="true">Vale</strong>
      </div>
      <nav aria-label="Vale views">
        {views.map(label => (
          <button key={label} title={label} aria-label={label} aria-pressed={view === label} onClick={() => select(label)}>
            {label === 'Settings' ? <Settings2 size={20} aria-hidden="true" /> : label}
          </button>
        ))}
      </nav>
    </header>
  );
}
