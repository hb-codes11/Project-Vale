import { useEffect, useRef, useState } from 'react';
import { Search, X, CornerDownLeft } from 'lucide-react';
import { searchShortcuts, type Shortcut } from '../lib/shortcuts';
import { ShortcutMark } from './ShortcutMark';

export function ShortcutSearch({ items }: { items: readonly Shortcut[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const matches = searchShortcuts(items, query);
  const selected = Math.min(index, matches.length - 1);

  function open(value: string) {
    setQuery(value);
    setIndex(0);
    dialog.current?.showModal();
    input.current?.focus();
  }

  useEffect(() => {
    function start(event: KeyboardEvent) {
      if (event.defaultPrevented || event.ctrlKey || event.altKey || event.metaKey ||
          event.isComposing || event.repeat || document.querySelector('dialog[open]')) return;
      if (event.target instanceof HTMLElement &&
          (event.target.isContentEditable || event.target.closest('input,textarea,select'))) return;
      if (event.key !== '/' && !/^[\p{L}\p{N}]$/u.test(event.key)) return;
      event.preventDefault();
      open(event.key === '/' ? '' : event.key);
    }
    document.addEventListener('keydown', start);
    return () => document.removeEventListener('keydown', start);
  }, []);

  useEffect(() => {
    dialog.current?.querySelector('[aria-selected=true]')?.scrollIntoView({ block: 'nearest' });
  }, [selected, query]);

  return (
    <div className="finder">
      <button className="find-trigger" onClick={() => open('')} aria-label="Find shortcut">
        <Search size={16} /> Find shortcut <kbd>/</kbd>
      </button>
      <dialog ref={dialog} aria-label="Find shortcut">
        <div className="find-row">
          <Search size={19} />
          <input ref={input} type="text" aria-label="Search shortcuts" placeholder="Search by name or site"
            autoComplete="off" role="combobox" aria-expanded="true" aria-controls="results"
            aria-activedescendant={selected >= 0 ? 'match-' + selected : undefined}
            value={query} onChange={event => { setQuery(event.target.value); setIndex(0); }}
            onKeyDown={event => {
              if (event.nativeEvent.isComposing || !matches.length) return;
              if (event.key === 'Enter') {
                event.preventDefault();
                dialog.current?.querySelector<HTMLAnchorElement>('[aria-selected=true]')?.click();
              } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                event.preventDefault();
                setIndex((selected + (event.key === 'ArrowDown' ? 1 : -1) + matches.length) % matches.length);
              }
            }} />
          <button aria-label="Close search" onClick={() => dialog.current?.close()}><X size={18} /></button>
        </div>
        <div id="results" role="listbox" aria-label="Matching shortcuts">
          {matches.map((item, i) => (
            <a key={item.id} href={item.url} rel="noreferrer" role="option" id={'match-' + i}
              aria-selected={i === selected} tabIndex={-1}>
              <ShortcutMark item={item} />
              <span>{item.name}<small>{new URL(item.url).hostname}</small></span>
              {i === selected && <CornerDownLeft size={16} />}
            </a>
          ))}
        </div>
        {!matches.length && <p role="status">No matching shortcuts</p>}
      </dialog>
    </div>
  );
}
