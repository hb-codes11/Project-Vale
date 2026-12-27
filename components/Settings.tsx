import { clockStyles, themes, type Dashboard } from '../lib/dashboard';

type Props = {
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

export function Settings({ preview, profile, prefs, update }: Props) {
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
        <fieldset className="clock-styles">
          <legend>Clock style</legend>
          {clockStyles.map(style => (
            <label key={style} data-clock={style}>
              <input type="radio" name="clock-style" checked={prefs.clockStyle === style}
                onChange={() => update({ ...prefs, clockStyle: style })} />
              <span aria-hidden="true">12</span>{style}
            </label>
          ))}
        </fieldset>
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
