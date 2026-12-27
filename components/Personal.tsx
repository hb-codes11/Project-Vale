import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { useLocalValue } from '../hooks/useLocalValue';
import { parseTasks, todaysTasks } from '../lib/personal';

export function NameForm({ name, save }: { name: string | null; save: (name: string) => void }) {
  const first = name === null;
  return (
    <form className="name-form" onSubmit={event => {
      event.preventDefault();
      const next = String(new FormData(event.currentTarget).get('name')).trim();
      if (next || !first) save(next);
    }}>
      {first && <h1>Welcome to Vale.</h1>}
      <label htmlFor="name">{first ? 'What should we call you?' : 'Your name'}</label>
      <div className="entry">
        <input id="name" name="name" autoComplete="given-name" placeholder="Your name…" maxLength={32}
          required={first} pattern={first ? '.*\\S.*' : undefined} defaultValue={name ?? ''} />
        <button>{first ? 'Continue' : 'Save'}</button>
      </div>
      {first && <button className="skip" type="button" onClick={() => save('')}>Skip for now</button>}
    </form>
  );
}

export function Tasks({ day, expanded = false }: { day: string; expanded?: boolean }) {
  const [filter, setFilter] = useState('All');
  const [stored, save, error] = useLocalValue('vale:tasks:v1', parseTasks);
  const tasks = todaysTasks(stored, day);
  const visible = expanded && filter !== 'All'
    ? tasks.filter(task => Boolean(task.completed) === (filter === 'Done'))
    : tasks;
  return (
    <section className={expanded ? "daily workspace" : "daily"} aria-labelledby="task-title">
      <h2 id="task-title">{expanded ? 'Today’s tasks' : 'Today’s focus'}
        {!expanded && tasks.length > 0 && <small>{tasks.filter(task => task.completed).length} / {tasks.length}</small>}
      </h2>
      <form className="entry" onSubmit={event => {
        event.preventDefault();
        const form = event.currentTarget;
        const text = String(new FormData(form).get('task')).trim();
        if (!text) return;
        save([...tasks, { id: crypto.randomUUID(), text, completed: null }]);
        if (!tasks.length || filter === 'Done') setFilter('All');
        form.reset();
      }}>
        <input name="task" autoComplete="off" aria-label="New task" maxLength={160} placeholder="Add a task…" required />
        <button aria-label="Add task"><Plus size={18} /></button>
      </form>
      {expanded && tasks.length > 0 && <div className="filters">
        {['All', 'Open', 'Done'].map(label => (
          <button key={label} aria-pressed={filter === label} onClick={() => setFilter(label)}>
            {label}
          </button>
        ))}
        <span>{tasks.filter(item => item.completed).length} of {tasks.length} done</span>
      </div>}
      <ul>
        {visible.map(task => (
          <li key={task.id}>
            <label>
              <input type="checkbox" checked={!!task.completed}
                onChange={() => save(tasks.map(item => item.id === task.id
                  ? { ...item, completed: item.completed ? null : day } : item))} />
              <span>{task.text}</span>
            </label>
            <button aria-label={'Delete ' + task.text} onClick={() => {
              if (window.confirm('Delete this task?')) save(tasks.filter(t => t.id !== task.id));
            }}>
              <X size={16} />
            </button>
          </li>
        ))}
      </ul>
      {expanded && !visible.length && <p className="empty-list">
        {!tasks.length ? 'No tasks yet.' : filter === 'Open' ? 'No open tasks.' : 'No completed tasks yet.'}
      </p>}
      {error && <p role="alert">Could not save tasks to this browser.</p>}
    </section>
  );
}
