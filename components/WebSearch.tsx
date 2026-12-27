import { ArrowRight, Search } from 'lucide-react';
import { useState } from 'react';
import { searchWeb } from '../lib/webSearch';

export function WebSearch() {
  const [query, setQuery] = useState('');
  const [failed, setFailed] = useState(false);

  return (
    <form className="web-search" role="search" aria-label="Web search" onSubmit={async event => {
      event.preventDefault();
      try {
        await searchWeb(query);
      } catch {
        setFailed(true);
      }
    }}>
      <Search size={17} strokeWidth={1.8} aria-hidden="true" />
      <input type="search" aria-label="Search the web" placeholder="Search the web"
        autoComplete="off" spellCheck={false} value={query}
        onChange={event => { setQuery(event.target.value); setFailed(false); }} />
      <button type="submit" aria-label="Submit search" disabled={!query.trim()}>
        <ArrowRight size={17} aria-hidden="true" />
      </button>
      {failed && <p role="alert">Search unavailable. Try Chrome’s address bar.</p>}
    </form>
  );
}
