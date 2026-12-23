import { Notes } from '../../components/Notes';
import { lazy, Suspense } from 'react';
import { Sidebar, type View } from '../../components/Sidebar';
import { readOrder, saveOrder, watchOrder } from '../../lib/shortcutStorage';
import { NameForm, Tasks } from '../../components/Personal';
import { useClock } from '../../hooks/useClock';
import { useLocalValue } from '../../hooks/useLocalValue';
import { localDay, parseName } from '../../lib/personal';
import { useEffect, useState } from 'react';
import { resolveTheme, readDashboard, saveDashboard, dashboardKey, type Dashboard } from '../../lib/dashboard';
import { ShieldCheck } from 'lucide-react';
import { Clock } from '../../components/Clock';
import { Settings } from '../../components/Settings';
import { ShortcutShelf } from '../../components/ShortcutShelf';
import { useClockFont } from '../../hooks/useClockFont';

const GradientASCII = lazy(() => import('../../components/GradientASCII'));
const horizonColors = ['#1e3fd8', '#f6f8ff', '#a5d8ff', '#38bdf8'];
const Browse = lazy(() => import('../../components/Browse'));

export function App() {
  const now = useClock();
  const [name, saveName, nameError] = useLocalValue('vale:name:v1', parseName);
  const clock = useClockFont();
  const [view, select] = useState<View>('Home');
  const settings = view === 'Settings';
  const [items, setItems] = useState(readOrder);
  const [orderError, setOrderError] = useState(false);
  useEffect(() => watchOrder(() => {
    setItems(readOrder());
    setOrderError(false);
  }), []);

  function commit(next: typeof items) {
    setItems(next);
    setOrderError(!saveOrder(next));
  }
  const [prefs, setPrefs] = useState(readDashboard);
  const [unsaved, setUnsaved] = useState(false);

  useEffect(() => {
    function sync(event: StorageEvent) {
      if (event.key === dashboardKey || event.key === null) {
        setPrefs(readDashboard());
        setUnsaved(false);
      }
    }
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  function update(next: Dashboard) {
    setPrefs(next);
    setUnsaved(!saveDashboard(next));
  }

  return (
    <main className="vale-page" data-scene={prefs.theme} data-font={clock.font} data-compact={prefs.compact} data-settings={settings}>
      <div className="landscape" aria-hidden="true">
        {prefs.theme === 'ascii' && (
          <Suspense fallback={null}>
            <GradientASCII colors={horizonColors} shape="horizon"
              characters=" =+xX0S8#@" cellSize={18} density={0.8} dpr={1} />
          </Suspense>
        )}
      </div>
      <div className="landscape-shade" aria-hidden="true" />

      <Sidebar view={view} select={select} name={name} items={items} />

      {view === 'Tasks' ? <Tasks day={localDay(now)} expanded /> :
        view === 'Notes' ? <Notes /> :
        view === 'Browse' ? (
        <Suspense fallback={<p>Loading shortcuts…</p>}>
          <Browse items={items} key={JSON.stringify(items)} />
        </Suspense>
      ) : (
      <div className="hero">
        <Clock now={now} name={name} military={prefs.military} showGreeting={prefs.greeting} />
        {!settings && (name === null
          ? <section className="daily"><NameForm name={name} save={saveName} /></section>
          : <Tasks day={localDay(now)} />)}
        {settings && <Settings profile={<NameForm key={name} name={name ?? ''} save={saveName} />} {...clock} prefs={prefs} update={update} />}
      </div>

      )}
      {view === 'Home' && <ShortcutShelf hints={prefs.hints} shortcuts={items} commit={commit} />}
      {orderError && <p role="alert">Could not save shortcuts in this browser.</p>}
      {nameError && <p role="alert">Could not save your name.</p>}
      {unsaved && <p role="alert">Changes apply to this tab only. Could not save settings.</p>}

      <footer className="bottom-bar">
        <span>{resolveTheme(prefs.theme).name}</span>
        <span className="privacy-label">
          <ShieldCheck size={15} strokeWidth={1.8} aria-hidden="true" />
          Local &amp; private
        </span>
      </footer>
    </main>
  );
}
