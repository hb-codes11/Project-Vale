import { useEffect, useRef, useState } from 'react';
import { iconNames, themes, normalizeWebsite, type Shortcut } from '../lib/shortcuts';

type Props = {
  items: readonly Shortcut[];
  save: (items: readonly Shortcut[]) => void;
};

export function ShortcutEditor({ items, save }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [session, restart] = useState(0);
  const [id, select] = useState('');
  const [error, setError] = useState('');
  const current = items.find(item => item.id === id);

  useEffect(() => {
    if (id && !current) dialog.current?.close();
  }, [id, current]);

  function open(next: string) {
    restart(value => value + 1);
    select(next);
    setError('');
    dialog.current?.showModal();
  }

  return (
    <div className="editor">
      {items.length > 0 && <button onClick={() => open(items[0]!.id)}>Edit</button>}
      <button onClick={() => open('')}>+ Add shortcut</button>
      <dialog ref={dialog} aria-labelledby="shortcut-title">
        <h2 id="shortcut-title">{current ? 'Edit shortcut' : 'Add shortcut'}</h2>
        {current && <label>Shortcut
          <select value={id} onChange={event => { select(event.target.value); setError(''); }}>
            {items.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
          </select>
        </label>}
        <form key={session + ':' + id} onSubmit={event => {
          event.preventDefault();
          const fields = new FormData(event.currentTarget);
          const name = String(fields.get('label')).trim();
          const url = normalizeWebsite(String(fields.get('url')));
          const icon = iconNames.find(value => value === fields.get('icon'));
          const theme = themes.find(value => value === fields.get('theme'));
          if (!name || !url || !icon || !theme) {
            setError('Enter a name and a domain like claude.ai or an HTTPS link without login details.');
            return;
          }
          const next = { id: current?.id ?? crypto.randomUUID(), name, url, icon, theme };
          save(current ? items.map(item => item.id === id ? next : item) : [...items, next]);
          dialog.current?.close();
        }}>
          <label>Name<input name="label" autoComplete="off" required maxLength={32} defaultValue={current?.name} /></label>
          <label>Website<input name="url" type="text" inputMode="url" autoCapitalize="none" aria-describedby="website-help" autoComplete="off" spellCheck={false} required maxLength={2048}
            placeholder="claude.ai" defaultValue={current?.url} /></label>
          <p id="website-help" className="logo-note">Type a domain and Vale adds https:// automatically.</p>
          <div className="choices">
            <label>Fallback icon<select name="icon" defaultValue={current?.icon}>
              {iconNames.map(icon => <option key={icon}>{icon}</option>)}
            </select></label>
            <label>Color<select name="theme" defaultValue={current?.theme}>
              {themes.map(theme => <option key={theme}>{theme}</option>)}
            </select></label>
          </div>
          <p className="logo-note">Vale uses the site icon when available. If it’s missing, visit the site once and open a new tab.</p>
          {error && <p role="alert">{error}</p>}
          <div className="actions">
            {current && <button type="button" onClick={() => {
              if (window.confirm('Remove ' + current.name + '?')) {
                save(items.filter(item => item.id !== id));
                dialog.current?.close();
              }
            }}>Remove</button>}
            <button type="button" onClick={() => dialog.current?.close()}>Cancel</button>
            <button type="submit">Save</button>
          </div>
        </form>
      </dialog>
    </div>
  );
}
