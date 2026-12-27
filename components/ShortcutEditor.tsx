import { useEffect, useRef, useState } from 'react';
import { Check, X } from 'lucide-react';
import { iconNames, themes, normalizeWebsite, type Shortcut } from '../lib/shortcuts';
import { ShortcutMark } from './ShortcutMark';
import './ShortcutEditor.css';

type Props = {
  items: readonly Shortcut[];
  save: (items: readonly Shortcut[]) => void;
};

const empty: Shortcut = { id: '', name: '', url: '', icon: 'code', theme: 'ink' };

function Appearance({ draft, update }: { draft: Shortcut; update: (next: Shortcut) => void }) {
  return (
    <>
      <fieldset aria-describedby="icon-help">
        <legend>Fallback icon</legend>
        <div className="picker-row">
          {iconNames.map(icon => (
            <label key={icon} title={icon}>
              <input type="radio" name="icon" value={icon} aria-label={icon}
                checked={icon === draft.icon} onChange={() => update({ ...draft, icon })} />
              <img src={'/icons/' + icon + '.svg'} alt="" />
            </label>
          ))}
        </div>
        <p id="icon-help">Used when Chrome has no site icon.</p>
      </fieldset>
      <fieldset>
        <legend>Color</legend>
        <div className="picker-row swatches">
          {themes.map(theme => (
            <label key={theme} title={theme} data-theme={theme}>
              <input type="radio" name="theme" value={theme} aria-label={theme}
                checked={theme === draft.theme} onChange={() => update({ ...draft, theme })} />
              <span>{theme === draft.theme && <Check size={16} strokeWidth={3} aria-hidden="true" />}</span>
            </label>
          ))}
        </div>
      </fieldset>
    </>
  );
}

export function ShortcutEditor({ items, save }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const nameInput = useRef<HTMLInputElement>(null);
  const [draft, setDraft] = useState(empty);
  const [error, setError] = useState('');
  const current = items.find(item => item.id === draft.id);
  const url = normalizeWebsite(draft.url);

  useEffect(() => {
    if (draft.id && !current) dialog.current?.close();
  }, [draft.id, current]);

  function open(item: Shortcut) {
    setDraft(item);
    setError('');
    if (!dialog.current?.open) {
      dialog.current?.showModal();
      nameInput.current?.focus();
    }
  }

  return (
    <div className="editor">
      {items.length > 0 && <button onClick={() => open(items[0]!)}>Edit</button>}
      <button onClick={() => open(empty)}>+ Add shortcut</button>
      <dialog className="shortcut-sheet" ref={dialog} aria-labelledby="shortcut-title">
        <header>
          <div className="shortcut-preview" data-theme={draft.theme}>
            <ShortcutMark item={{ ...draft, url: url ?? '' }} />
          </div>
          <div>
            <h2 id="shortcut-title">{current ? 'Edit shortcut' : 'Add shortcut'}</h2>
            {url && <p>{new URL(url).hostname}</p>}
          </div>
          <button type="button" aria-label="Close editor" onClick={() => dialog.current?.close()}>
            <X size={17} aria-hidden="true" />
          </button>
        </header>
        {current && <label>Shortcut
          <select value={draft.id} onChange={event => open(items[event.target.selectedIndex]!)}>
            {items.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
          </select>
        </label>}
        <form onSubmit={event => {
          event.preventDefault();
          const name = draft.name.trim();
          if (!name || !url) {
            setError(!name ? 'Enter a name.' : 'Enter a domain or HTTPS link without login details.');
            return;
          }
          const next = { ...draft, id: current?.id ?? crypto.randomUUID(), name, url };
          save(current ? items.map(item => item.id === draft.id ? next : item) : [...items, next]);
          dialog.current?.close();
        }} onInput={() => setError('')}>
          <label>Name<input name="label" ref={nameInput} autoComplete="off" required maxLength={32}
            placeholder="Claude" value={draft.name} onChange={event => setDraft({ ...draft, name: event.target.value })} /></label>
          <label>Website<input name="url" inputMode="url" autoCapitalize="none" aria-describedby="website-help"
            autoComplete="off" spellCheck={false} required maxLength={2048} placeholder="claude.ai"
            value={draft.url} onChange={event => setDraft({ ...draft, url: event.target.value })} /></label>
          <p id="website-help">Vale adds https:// automatically.</p>
          <Appearance draft={draft} update={setDraft} />
          {error && <p role="alert">{error}</p>}
          <div className="actions">
            {current && <button type="button" onClick={() => {
              if (window.confirm('Remove ' + current.name + '?')) {
                save(items.filter(item => item.id !== current.id));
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
