# Read Vale v1.2 from a new tab to a saved note

Start with [App.tsx](../entrypoints/newtab/App.tsx). Open Vale in a second window and follow one action through the code. The easiest one is typing a note.

## 1. What opens when you press Cmd + T?

[WXT config](../wxt.config.ts) configures the Chrome extension. WXT discovers [the new tab entry](../entrypoints/newtab/index.html) and generates a Manifest V3 file with a new-tab override. Chrome opens the packaged HTML. [main.tsx](../entrypoints/newtab/main.tsx) mounts the React component tree and imports the styles.

In [App.tsx](../entrypoints/newtab/App.tsx), find this line.

```tsx
const [view, select] = useState<View>('Home');
```

`view` is the current screen. `select` changes it. [Navigation](../components/Navigation.tsx) calls `select(label)` when you click a tab. React runs App again and shows the corresponding component. A new tab starts on Home because view state lives in memory.

## 2. Why does a note survive a reload?

[Notes.tsx](../components/Notes.tsx) calls a custom hook.

```tsx
const [note, save, error] = useLocalValue('vale:note:v1', parseNote);
```

- `note` is the string displayed by the textarea.
- Its change handler calls `save(event.target.value)`.
- [useLocalValue.ts](../hooks/useLocalValue.ts) updates React state, serializes the value as JSON and writes it to localStorage.
- If storage fails, the text stays visible in memory. The error flag tells Notes to warn the user. Copy the text before leaving.
- Other tabs receive a storage event and read the value again. The tab that made the change already updated its own state.

**Try it.** Open Notes in two Vale tabs in the same Chrome profile. Type a test word in one. Switch tabs, then refresh. Both should show that word. There is no server or cross-device sync. Simultaneous edits can overwrite each other.

## 3. Follow a shortcut through the app

1. Enter `claude.ai/new` in [ShortcutEditor](../components/ShortcutEditor.tsx). Its draft stays separate from saved data until Save.
2. [normalizeWebsite](../lib/shortcuts.ts) adds HTTPS to a bare domain. In the same file, `safeShortcutUrl` parses the address and rejects unsafe schemes and embedded credentials.
3. App’s `commit` updates the shortcut list and calls [saveOrder](../lib/shortcutStorage.ts). The next tab reads that list and validates each record.
4. [useShortcutImages](../hooks/useShortcutImages.ts) shares the icon with the dock, Browse and search. [brands.ts](../lib/brands.ts) matches bundled logos by hostname. For other sites the hook asks Chrome for an icon using only the site origin. Missing icons keep the chosen fallback.

**Try it.** Cancel an edit, then reload. The original shortcut should remain. Compare this with saving an edit. The [shortcut tests](../tests/shortcuts.test.mjs) cover domain parsing, icon selection and navigation.

## 4. What leaves the browser?

[ShortcutSearch](../components/ShortcutSearch.tsx) filters saved names and domains locally. Pressing / opens it. [WebSearch](../components/WebSearch.tsx) is the separate form under the clock. Submitting it calls [webSearch.ts](../lib/webSearch.ts).

```ts
const text = query.trim();
if (text) await browser.search.query({ text, disposition: 'CURRENT_TAB' });
```

Chrome sends the submitted search to its configured provider. Opening a shortcut visits its destination. Vale has no application server, analytics or host permissions. The production policy blocks direct network connections by extension scripts. Local storage is plain text. See [privacy](../PRIVACY.md).

## 5. Where should I change the UI?

| Change | Start here |
| --- | --- |
| Clock timing and hidden-tab behavior | [useClock](../hooks/useClock.ts) |
| Date and 12/24-hour formatting | [clock logic](../lib/clock.ts) and [Clock](../components/Clock.tsx) |
| Saved defaults and theme order | [dashboard](../lib/dashboard.ts) |
| Live preview and controls | [Settings](../components/Settings.tsx) |
| Clock size, dock and web search | [home.css](../entrypoints/newtab/home.css) |
| Monochrome wallpaper and icons | [summit.css](../entrypoints/newtab/summit.css) |
| Glass panels and responsive settings | [panels.css](../entrypoints/newtab/panels.css) |
| Motion and reduced motion | [motion.css](../entrypoints/newtab/motion.css) |
| Task rollover | [personal logic](../lib/personal.ts) and [Tasks](../components/Personal.tsx) |

**Small exercise.** In home.css, find `--digits`. Change the maximum size from 196px to 160px in a development session. Use a tall window to see the cap take effect. Check Compact clock too, which has its own rule. Revert the experiment before packaging.

## 6. How the website and extension ship

The [website](index.html) uses plain HTML, [CSS](site.css) and a small image switcher. GitHub Pages serves the tracked docs folder from main. Chrome runs the extension independently of this website. Edit [PRIVACY.md](../PRIVACY.md), then run `node scripts/privacy-page.mjs` to regenerate [the public policy](privacy.html). CI checks for drift.

From the repository root with Node 22.13+ and npm, use `npm ci` for a fresh checkout. Run `npm run dev` for a separate live development session. For release checks, run these commands.

```sh
npm audit
npm run check
npm run zip
unzip -t .output/project-vale-1.2.0-chrome.zip
```

[package.json](../package.json) defines the commands. [check-manifest.mjs](../scripts/check-manifest.mjs) checks the permissions, new-tab override, local assets and policy. [CI](../.github/workflows/ci.yml) runs the project checks on pushes to main and pull requests. An audit only covers known dependency advisories.

For a release, extract the Chrome ZIP into a fresh folder. Load that folder with **Load unpacked** in an isolated Chrome profile. Follow the [smoke test](ARCHITECTURE.md#release-smoke-test). Test offline persistence first. Then reconnect and check web search separately. Only the Chrome ZIP goes into the store upload field. The [listing guide](../store/LISTING.md) covers the separate screenshots, privacy URL and publisher declarations.
