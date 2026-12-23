export function greeting(hour: number): string {
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

export function formatClock(now: Date, locale?: string, military = false) {
  const parts = new Intl.DateTimeFormat(locale, {
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: military ? 'h23' : 'h12',
  }).formatToParts(now);
  const time = parts.filter(part => part.type !== 'dayPeriod')
    .map(part => part.value).join('').trim();
  const period = parts.find(part => part.type === 'dayPeriod')?.value ?? '';
  const date = new Intl.DateTimeFormat(locale, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  }).format(now);
  return { time, period, date };
}
