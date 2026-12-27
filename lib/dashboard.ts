export const themes = [
  { id: 'summit', name: 'Summit' },
  { id: 'ascii', name: 'ASCII Horizon' },
  { id: 'dusk', name: 'Desert Sun' },
  { id: 'forest', name: 'Forest' },
  { id: 'cafe', name: 'Night Café' },
] as const;

export type Theme = typeof themes[number]['id'];

export function resolveTheme(value: unknown) {
  return themes.find(theme => theme.id === value) ?? themes[0];
}

export const clockStyles = ['Cinemate', 'Anteric'] as const;
export const defaults = { clockStyle: clockStyles[0] as typeof clockStyles[number], theme: themes[0].id as Theme, military: false, greeting: true, hints: true, compact: false };
export type Dashboard = typeof defaults;
export const dashboardKey = 'vale:dashboard:v1';

export function parseDashboard(raw: string | null): Dashboard {
  try {
    const data = JSON.parse(raw ?? 'null');
    return {
      clockStyle: clockStyles.find(style => style === data?.clockStyle) ?? defaults.clockStyle,
      theme: resolveTheme(data?.theme).id,
      military: data?.military === true,
      greeting: data?.greeting !== false,
      hints: data?.hints !== false,
      compact: data?.compact === true,
    };
  } catch {
    return defaults;
  }
}

export function readDashboard() {
  try { return parseDashboard(localStorage.getItem(dashboardKey)); }
  catch { return defaults; }
}

export function saveDashboard(value: Dashboard) {
  try {
    localStorage.setItem(dashboardKey, JSON.stringify(value));
    return true;
  } catch { return false; }
}

export function nextTheme(id: Theme): Theme {
  const position = themes.findIndex(theme => theme.id === id);
  return themes[position + 1]?.id ?? themes[0].id;
}
