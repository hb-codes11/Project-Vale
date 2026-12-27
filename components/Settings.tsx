import { useClockFont } from '../hooks/useClockFont';
import { themes, type Dashboard } from '../lib/dashboard';
import { FontPicker } from './FontPicker';

type Props = ReturnType<typeof useClockFont> & {
  preview: React.ReactNode;
  profile: React.ReactNode;
  prefs: Dashboard;
  update: (value: Dashboard) => void;
};

const options = [
  ['military', '24-hour time'],
  ['greeting', 'Show greeting'],
  ['compact', 'Compact clock'],
  ['hints', 'Show keyboard hints'],
] as const;

export function Settings({ preview, profile, prefs, update, font, changeFont, saveError }: Props) {
  return (
    <section className="preferences" aria-labelledby="settings-heading">
      <h1 id="settings-heading">Settings</h1>
      <div className="settings-preview">
        <div className="scene-preview">{preview}</div>
        <fieldset className="theme-picker">
          <legend>Theme</legend>
          <div>
            {themes.map(theme => (
              <button key={theme.id} type="button" data-scene={theme.id}
                aria-pressed={prefs.theme === theme.id}
                onClick={() => update({ ...prefs, theme: theme.id })}>
                <span aria-hidden="true" />
                {theme.name}
              </button>
            ))}
          </div>
        </fieldset>
      </div>
      <div className="settings-controls">
        {profile}
        <FontPicker value={font} onChange={changeFont} saveError={saveError} />
        {options.map(([key, label]) => (
          <label className="preference" key={key}>
            {label}
            <input type="checkbox" role="switch" checked={prefs[key]}
              onChange={event => update({ ...prefs, [key]: event.target.checked })} />
          </label>
        ))}
      </div>
    </section>
  );
}
