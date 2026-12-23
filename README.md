# Vale

A Chrome new tab with a clock, editable shortcuts, a daily task list and a scratchpad. Vale saves your data in your browser profile. No account or server required.

![Vale’s clock and shortcut dock over the Forest background](store/05-forest.png)

## Run locally

With Node.js 22.13+ and npm installed, run these commands in the project folder.

```sh
npm ci
npm run check
```

Open `chrome://extensions`, enable **Developer mode**, click **Load unpacked** and select `.output/chrome-mv3`.

Press `/` on Home or Browse to search shortcuts. On Home, focus a shortcut and use Shift + arrow keys to move it.

## Credits

Vale uses WXT, React and TypeScript. GradientASCII and LiquidDrag are adapted from [React Bits](https://reactbits.dev/) under [these license terms](public/react-bits-license.txt). Site logos come from [SVGL](https://svgl.app/) and belong to their respective owners.

[Privacy](PRIVACY.md) · [Architecture](docs/ARCHITECTURE.md) · [Changelog](CHANGELOG.md) · [Third-party notices](public/third-party.txt)
