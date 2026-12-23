import { useLocalValue } from '../hooks/useLocalValue';

function parseNote(value: unknown) {
  return typeof value === 'string' ? value : '';
}

export function Notes() {
  const [note, save, error] = useLocalValue('vale:note:v1', parseNote);
  const words = note.trim() ? note.trim().split(/\s+/).length : 0;
  return (
    <section className="daily workspace">
      <h1><label htmlFor="note">Notes</label></h1>
      <textarea id="note" placeholder="Write down an idea…" value={note}
        onChange={event => save(event.target.value)} />
      <div className="note-meta">
        <span>{words} {words === 1 ? 'word' : 'words'}</span>
        {error ? <span role="alert">Could not save. Copy your text before leaving.</span>
          : <span>Autosaves locally</span>}
      </div>
    </section>
  );
}
