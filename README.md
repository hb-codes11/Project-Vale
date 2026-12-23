# Vale

Vale replaces Chrome’s new tab with a personal dashboard. Plan today’s tasks, jot down a note and launch your favorite sites. Everything runs locally, including all four animated scenes.

![Vale dashboard with ASCII Horizon](docs/vale.png)

## Try Vale

1. Extract the Chrome MV3 release ZIP into a permanent folder, or build from source using the steps below.
2. Open `chrome://extensions` and enable **Developer mode**.
3. Click **Load unpacked** and select the folder containing `manifest.json`.
4. Open a new tab. Enter your name or skip the introduction.

Keep only one new-tab extension enabled. To update a local install, replace the files in the same folder, reload Vale on the extensions page and open a fresh tab. A new installation path can have separate local data.

## Everyday controls

- **Home** shows a live clock and editable HTTPS shortcuts. Use arrow keys to move focus, Shift + arrows to swap tiles and Enter to open a link.
- **Browse** lets you drag, swipe or use arrow keys to select a shortcut.
- **Tasks** filters today’s list. Unfinished tasks carry over. Completed items disappear at local midnight.
- **Notes** saves one plain-text scratchpad automatically.
- **Settings** controls your name, clock and theme. ASCII Horizon uses WebGL2 with a static fallback. Desert Sun uses CSS animation.

On Home or Browse, type a letter or press `/` to find a shortcut by name or domain. Use Up and Down to select, Enter to open, or Escape to dismiss. Search runs locally.

## Illustrated themes

Forest and Night Café center the clock and keep tasks in the Tasks view. Use the lower-right expand control to hide the dock and navigation. Escape restores them.

![Forest](store/05-forest.png)

![Night Café](docs/night-cafe.png)

## Build from source

Use Node.js 22.13+ and npm from the repository root.

```sh
npm ci
npm run check
```

Load `.output/chrome-mv3` in Chrome. The production build works without a running server. For development, `npm run dev` uses a separate `.wxt-live` folder. Run `npm run zip` for the distribution archive.

See [architecture](docs/ARCHITECTURE.md), [privacy](PRIVACY.md) and [release notes](CHANGELOG.md).

## Credits

Built with WXT, React, TypeScript, Tailwind CSS and Lucide. See [dependency notices](public/third-party.txt). GradientASCII and LiquidDrag are adapted from [React Bits](https://reactbits.dev/) under its [MIT + Commons Clause terms](public/react-bits-license.txt). The six site marks come from [SVGL](https://svgl.app/) and belong to their respective owners.

Dock and keyboard interactions were inspired by [BetterTab](https://github.com/rahul-codes-insta/better-tab).
