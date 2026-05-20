# Letterboxd Language Switcher

Switch the title, tagline, synopsis, and genres on any Letterboxd film page to another language — no account or API key needed.

## Installation

### Userscript — easiest option (Chrome, Firefox, Safari, Edge)

1. Install [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/).
2. Open [`letterboxd-lang.user.js`](letterboxd-lang.user.js), click **Raw**, and confirm the install.

### Browser Extension

**Chrome**

1. Go to `chrome://extensions` and enable **Developer mode**.
2. Click **Load unpacked** and select the `extension/` folder.

**Firefox**

1. Go to `about:debugging#/runtime/this-firefox`.
2. Click **Load Temporary Add-on** and select `extension/manifest.json`.

> Firefox temporary add-ons are removed on restart. For a permanent install you'd need a signed build or Firefox Developer/Nightly with signature checks disabled.

## Usage

1. Open any film page on Letterboxd.
2. Click the **🌐 Language** button in the bottom-right corner.
3. Pick a language — the page updates instantly.
4. Choose **↩ Original (Letterboxd)** to go back.

> If TMDB hasn't been visited recently in your browser, the first request may be blocked. The script will open TMDB in a new tab — wait for it to load, then hit **↻ Retry**.

## License

MIT
