import { formatClock, greeting } from '../lib/clock';

export function Clock({ now, name, military, showGreeting }: { now: Date; name: string | null; military: boolean; showGreeting: boolean }) {
  const { time, period, date } = formatClock(now, undefined, military);

  return (
    <section className="clock-panel" aria-label="Local clock">
      <p className="clock-date">{date}</p>
      <time className="clock-time" dateTime={now.toISOString()}>
        {time}
        {period && <span className="clock-period">{period}</span>}
      </time>
      {showGreeting && <p className="clock-greeting">{name ? 'Hello, ' + name + '!' : greeting(now.getHours()) + '.'}</p>}
    </section>
  );
}
