import { useEffect, useState } from 'react';
import { CLOCK_FONT_KEY, parseClockFont, type ClockFont } from '../lib/appearance';

export function useClockFont() {
  const [font, setFont] = useState<ClockFont>(() => {
    try {
      return parseClockFont(localStorage.getItem(CLOCK_FONT_KEY));
    } catch {
      return 'system';
    }
  });
  const [saveError, setSaveError] = useState(false);

  useEffect(() => {
    function onStorage(event: StorageEvent) {
      if (event.key === CLOCK_FONT_KEY || event.key === null) {
        setFont(parseClockFont(event.newValue));
      }
    }
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  function changeFont(value: string) {
    const next = parseClockFont(value);
    setFont(next);
    try {
      localStorage.setItem(CLOCK_FONT_KEY, next);
      setSaveError(false);
    } catch {
      setSaveError(true);
    }
  }

  return { font, changeFont, saveError };
}
