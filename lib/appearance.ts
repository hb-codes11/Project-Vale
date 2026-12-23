export const clockFonts = [
  { id: 'system', label: 'System' },
  { id: 'avenir', label: 'Avenir' },
  { id: 'serif', label: 'Classic serif' },
  { id: 'mono', label: 'Monospace' },
] as const;

export type ClockFont = typeof clockFonts[number]['id'];
export const CLOCK_FONT_KEY = 'vale:clock-font';

export function parseClockFont(value: unknown): ClockFont {
  return clockFonts.find(font => font.id === value)?.id ?? 'system';
}
