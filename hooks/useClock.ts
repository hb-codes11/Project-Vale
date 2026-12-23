import { useEffect, useState } from 'react';

// Only minutes are drawn in the new layout, so update on minute boundaries.
export function useClock(): Date {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout> | undefined;

    const tick = () => {
      setNow(new Date());
      timeout = setTimeout(tick, 60000 - (Date.now() % 60000));
    };

    const onVisibilityChange = () => {
      clearTimeout(timeout);
      if (!document.hidden) tick();
    };

    if (!document.hidden) tick();
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      clearTimeout(timeout);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  return now;
}
