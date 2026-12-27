<h1 align="center">
  <img src="public/icons/128.png" width="76" alt=""><br>
  Vale
</h1>

<p align="center">
  A Chrome new tab for your favorite sites, today’s tasks and the note you keep coming back to.
</p>

<p align="center">
  <a href="https://hb-codes11.github.io/Project-Vale/">Website</a> ·
  <a href="#try-vale">Install</a> ·
  <a href="#themes">Themes</a> ·
  <a href="#keyboard-controls">Keyboard controls</a> ·
  <a href="#development">Development</a> ·
  <a href="PRIVACY.md">Privacy</a>
</p>

![Vale Home with the Summit theme, clock and shortcut dock](docs/summit.png)

Vale opens offline. Your shortcuts, notes and tasks stay in your Chrome profile and update across open Vale tabs. There’s no account to create or server to run.

## Try Vale

You’ll need Chrome, Git, Node.js 22.13+ and npm. To build from a fresh checkout, run the following in a terminal.

```sh
git clone https://github.com/hb-codes11/Project-Vale.git
cd Project-Vale
npm ci
npm run check
```

1. Open `chrome://extensions` and turn on **Developer mode**.
2. Click **Load unpacked** and select `.output/chrome-mv3` inside the project. On macOS, press <kbd>⌘</kbd> + <kbd>Shift</kbd> + <kbd>.</kbd> to show hidden folders.
3. Open a new tab. Enter your name for a personal greeting or skip that step.

Keep the build folder in place. To update an unpacked installation, rebuild in the same folder and click **Reload** on Vale’s extension card.

## Make it yours

**Home** opens with your clock and shortcut dock. Choose **+ Add shortcut** to save a site, or **Edit** to rename a shortcut, change its address or remove it. In **Browse**, drag through the cards to see each site’s name and domain before opening it.

**Tasks** keeps unfinished work on your list overnight. Completed tasks disappear from view at local midnight. **Notes** gives you one scratchpad that saves as you type.

**Settings** lets you change your greeting, clock style, size and 12- or 24-hour format.

## Themes

New installations start with **Summit**, a monochrome mountain scene. If you already chose a theme, Vale keeps it. Open **Settings → Theme → Summit** to switch. Turn on **Compact clock** for smaller digits in any theme.

Click the theme name in the footer to cycle through [ASCII Horizon](store/01-home.png) and the scenes below.

| Forest | Night Café | Desert Sun |
| :---: | :---: | :---: |
| [![Forest with a centered clock](store/05-forest.png)](store/05-forest.png) | [![Night Café with a centered clock](docs/night-cafe.png)](docs/night-cafe.png) | [![Desert Sun dashboard](store/02-desert.png)](store/02-desert.png) |

On any theme, click the expand icon at the bottom right of Home to hide the dock and navigation. Press <kbd>Esc</kbd> to bring them back.

On **ASCII Horizon** and **Desert Sun**, open **Today’s focus** in the footer to add or check off tasks without leaving Home.

## Keyboard controls

| Where | Keys | Action |
| --- | --- | --- |
| Home or Browse | <kbd>/</kbd> or start typing | Find a shortcut by name or domain |
| Search | <kbd>↑</kbd> <kbd>↓</kbd> then <kbd>Enter</kbd> | Choose and open a result |
| Search | <kbd>Esc</kbd> | Close the search |
| Home dock | Arrow keys | Move between shortcuts |
| Home dock | <kbd>Shift</kbd> + arrow key | Move the focused shortcut |
| Browse | <kbd>←</kbd> <kbd>→</kbd> | Switch cards |

## Where your data lives

Vale uses Chrome’s `search` and `favicon` permissions. Enter a query in the Home search bar and press Enter to search with your default engine. Vale does not save web searches. For shortcuts without a bundled logo, Vale asks Chrome for the site icon. If you see your fallback icon, visit the site once and open a fresh tab. Some sites do not provide an icon. Vale requests no host access and uses no analytics. Opening a shortcut takes you to the destination site as usual.

Vale stores data as plain text in the extension’s local storage. Keep passwords and tokens out of Notes. Copy anything important before clearing storage or uninstalling Vale. [Read the privacy policy](PRIVACY.md).

## Development

Vale uses WXT, React, TypeScript and Tailwind CSS. Chrome loads the [new tab entry point](entrypoints/newtab/App.tsx) directly. The [components](components/) render each view, [hooks](hooks/) keep time and listen for saved changes, and [lib](lib/) handles tasks, themes and shortcut navigation.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start WXT’s live Chrome development session |
| `npm test` | Run the Node.js tests |
| `npm run check` | Check types, run tests, build for Chrome and verify the manifest and offline assets |
| `npm run zip` | Package the extension for distribution |

[Code walkthrough](docs/CODE-WALKTHROUGH.md) · [Architecture and manual testing](docs/ARCHITECTURE.md) · [Changelog](CHANGELOG.md) · [Build history](https://github.com/hb-codes11/Project-Vale/actions/workflows/ci.yml)

## Credits

The two clock styles use Cinemate and Anteric when installed locally. Vale bundles [Outfit Bold](public/fonts/OFL.txt) and [Bodoni Moda](public/fonts/bodoni-OFL.txt) respectively as offline alternatives under the SIL Open Font License.

GradientASCII and LiquidDrag are adapted from [React Bits](https://reactbits.dev/) under its [MIT + Commons Clause terms](public/react-bits-license.txt). [Lucide](https://lucide.dev/) supplies the interface icons. Site logos come from [SVGL](https://svgl.app/) and belong to their respective owners. See [third-party notices](public/third-party.txt).
