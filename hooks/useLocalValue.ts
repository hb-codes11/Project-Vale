import { useEffect, useState } from 'react';

// Parse every read, including changes made by another new tab.
export function useLocalValue<T>(key: string, parse: (value: unknown) => T) {
  function read() {
    try { return parse(JSON.parse(localStorage.getItem(key) ?? 'null')); }
    catch { return parse(null); }
  }
  const [value, setValue] = useState<T>(read);
  const [error, setError] = useState(false);

  useEffect(() => {
    function sync(event: StorageEvent) {
      if (event.key === key || event.key === null) {
        setValue(read());
        setError(false);
      }
    }
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [key, parse]);

  function save(next: T) {
    setValue(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
      setError(false);
    } catch { setError(true); }
  }
  return [value, save, error] as const;
}
