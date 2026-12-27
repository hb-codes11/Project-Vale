import { ShortcutImages, useShortcutImages } from '../../hooks/useShortcutImages';
import { WebSearch } from '../../components/WebSearch';
import { Notes } from '../../components/Notes';
import { lazy, Suspense } from 'react';
import { Navigation, type View } from '../../components/Navigation';
import { readOrder, saveOrder, watchOrder } from '../../lib/shortcutStorage';
import { NameForm, Tasks } from '../../components/Personal';
import { useClock } from '../../hooks/useClock';
import { useLocalValue } from '../../hooks/useLocalValue';
import { localDay, parseName } from '../../lib/personal';
import { useEffect, useState } from 'react';
import { nextTheme, resolveTheme, readDashboard, saveDashboard, dashboardKey, type Dashboard } from '../../lib/dashboard';
import { Maximize2, Minimize2, Palette, ShieldCheck } from 'lucide-react';
import { Clock } from '../../components/Clock';
import { Settings } from '../../components/Settings';
import { ShortcutShelf } from '../../components/ShortcutShelf';

const GradientASCII = lazy(() => import('../../components/GradientASCII'));
const horizonColors = ['#1e3fd8', '#f6f8ff', '#a5d8ff', '#38bdf8'];
const Browse = lazy(() => import('../../components/Browse'));

export function App() {
  const now = useClock();
  useEffect(() => {
    const sync = () => document.documentElement.toggleAttribute('data-paused', document.hidden);
    sync();
    document.addEventListener('visibilitychange', sync);
    return () => document.removeEventListener('visibilitychange', sync);
  }, []);
  const [name, saveName, nameError] = useLocalValue('vale:name:v1', parseName);
  const [view, select] = useState<View>('Home');
  const settings = view === 'Settings';
  const [items, setItems] = useState(readOrder);
  const resolveImage = useShortcutImages(items);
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
  const summit = prefs.theme === 'summit';
  const illustrated = summit || prefs.theme === 'forest' || prefs.theme === 'cafe';
  const [quiet, setQuiet] = useState(false);
  useEffect(() => {
    if (!quiet) return;
    const exit = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setQuiet(false);
    };
    window.addEventListener('keydown', exit);
    return () => window.removeEventListener('keydown', exit);
  }, [quiet]);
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

  const clockPreview = <Clock key={String(quiet)} minimal now={now} name={name} military={prefs.military} showGreeting={prefs.greeting} />;

  return (
    <ShortcutImages value={resolveImage}>
    <main className="vale-page" data-view={view} data-illustrated={illustrated} data-quiet={quiet} data-scene={prefs.theme} data-clock={prefs.clockStyle} data-compact={prefs.compact} data-settings={settings}>
      <div key={prefs.theme} className="landscape" aria-hidden="true">
        {illustrated && !summit && <div className="atmosphere">
          {Array.from({ length: prefs.theme === 'forest' ? 12 : 32 }, (_, i) => (
            <i key={i} style={{
              left: ((i * 37 + 5) % 100) + '%',
              top: ((i * 53 + 9) % 94) + '%',
              animationDelay: -(i * 0.73) + 's',
            }} />
          ))}
        </div>}
        {prefs.theme === 'ascii' && (
          <Suspense fallback={null}>
            <GradientASCII colors={horizonColors} shape="horizon"
              characters=" =+xX0S8#@" cellSize={18} density={0.8} dpr={1}
              speed={0.34} flicker={0.035} mouseInteraction={false}
              clickEffect="none" intro={false} />
          </Suspense>
        )}
      </div>
      <div className="landscape-shade" aria-hidden="true" />

      {!quiet && <Navigation view={view} select={select} />}

      {view === 'Tasks' ? <Tasks day={localDay(now)} expanded /> :
        view === 'Notes' ? <Notes /> :
        view === 'Browse' ? (
        <Suspense fallback={<p>Loading shortcuts…</p>}>
          <Browse items={items} key={JSON.stringify(items)} />
        </Suspense>
      ) : settings ? (
        <Settings preview={clockPreview} profile={<NameForm key={name} name={name ?? ''} save={saveName} />}
          prefs={prefs} update={update} />
      ) : (
        <div className="hero">
          {clockPreview}
          {!quiet && name !== null && <WebSearch />}
          {!quiet && name === null &&
            <section className="daily"><NameForm name={name} save={saveName} /></section>}
        </div>
      )}
      {view === 'Home' && !quiet && <ShortcutShelf hints={prefs.hints} shortcuts={items} commit={commit} />}
      {orderError && <p role="alert">Could not save shortcuts in this browser.</p>}
      {nameError && <p role="alert">Could not save your name.</p>}
      {unsaved && <p role="alert">Changes apply to this tab only. Could not save settings.</p>}

      <footer className="bottom-bar">
        {!quiet && <button className="theme-toggle" title="Switch theme"
          onClick={() => update({ ...prefs, theme: nextTheme(prefs.theme) })}>
          <Palette size={15} aria-hidden="true" />{resolveTheme(prefs.theme).name}
        </button>}
        {!illustrated && view === 'Home' && !quiet && name !== null && <>
          <button popoverTarget="focus">Today’s focus</button>
          <div id="focus" popover="auto"><Tasks day={localDay(now)} /></div>
        </>}
        {view === 'Home' ? (
          <button className="quiet-toggle" title={quiet ? 'Show controls (Esc)' : 'Clock only'}
            aria-label={quiet ? 'Show controls' : 'Clock only'} aria-pressed={quiet}
            onClick={() => setQuiet(value => !value)}>
            {quiet ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
          </button>
        ) : <span className="privacy-label">
          <ShieldCheck size={15} strokeWidth={1.8} aria-hidden="true" />
          Local &amp; private
        </span>}
      </footer>
    </main>
    </ShortcutImages>
  );
}
