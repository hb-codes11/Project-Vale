import { ChevronDown, Type } from 'lucide-react';
import { clockFonts, type ClockFont } from '../lib/appearance';

type Props = {
  value: ClockFont;
  onChange: (value: string) => void;
  saveError: boolean;
};

export function FontPicker({ value, onChange, saveError }: Props) {
  return (
    <div className="font-settings">
      <label className="font-picker">
        <Type size={17} strokeWidth={1.8} aria-hidden="true" />
        <span className="font-picker-label">Clock font</span>
        <select
          aria-label="Clock font"
          value={value}
          onChange={event => onChange(event.target.value)}
        >
          {clockFonts.map(font => (
            <option key={font.id} value={font.id}>{font.label}</option>
          ))}
        </select>
        <ChevronDown className="font-chevron" size={14} aria-hidden="true" />
      </label>
      {saveError && <p className="save-error" role="status">Font changed for this tab. Could not save preference.</p>}
    </div>
  );
}
