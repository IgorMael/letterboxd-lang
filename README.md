# Letterboxd Language Switcher

Switch the title, tagline, synopsis, and genres on any Letterboxd film page to another language — powered by TMDB, **no API key required**.

Available as both a userscript (Tampermonkey/Violentmonkey) and a browser extension (Chrome/Firefox).

---

## Features

- Per-film language list loaded dynamically from TMDB (only languages that actually have a translation are shown)
- Switches title, tagline, synopsis, and genres in-place
- One-click restore to the original Letterboxd content
- Handles TMDB's AWS WAF gracefully: if blocked, opens TMDB in a new tab and offers a one-click Retry

---

## Installation

### Userscript (recommended)

1. Install [Tampermonkey](https://www.tampermonkey.net/) (Chrome/Firefox/Safari/Edge) or [Violentmonkey](https://violentmonkey.github.io/).
2. Open [`letterboxd-lang.user.js`](letterboxd-lang.user.js) and click **Raw**, then confirm installation in the dialog.

### Browser Extension

> Requires Chrome 88+ or Firefox 109+.

**Chrome / Chromium**

1. Go to `chrome://extensions`, enable **Developer mode**.
2. Click **Load unpacked** and select the `extension/` folder.

**Firefox**

1. Go to `about:debugging#/runtime/this-firefox`.
2. Click **Load Temporary Add-on** and select `extension/manifest.json`.

For a permanent install on Firefox, the extension would need to be signed via [AMO](https://addons.mozilla.org/). For personal use, set `xpinstall.signatures.required` to `false` in `about:config`, or use [Firefox Developer Edition / Nightly](https://www.mozilla.org/firefox/developer/).

---

## Usage

1. Navigate to any film page on Letterboxd (e.g. `letterboxd.com/film/paris-texas/`).
2. Click the **🌐 Language** button in the bottom-right corner.
3. Select a language from the dropdown — the page updates instantly.
4. Select **↩ Original (Letterboxd)** to restore the original content.

---

## How it works

TMDB does not require an API key to read film data — it serves fully-rendered HTML pages per language. The script:

1. Reads the TMDB movie ID from Letterboxd's `data-tmdb-id` body attribute.
2. Fetches the TMDB movie page to extract an internal `media_id`.
3. Fetches the `/translation-popup` endpoint to get the list of available translations for that specific film.
4. On language selection, fetches the TMDB movie page with the chosen `?language=` parameter and parses title, tagline, synopsis, and genres from the HTML.

No accounts, tokens, or API keys are needed.

### WAF note

TMDB uses AWS WAF. Requests are made with your browser's existing TMDB cookies (including `aws-waf-token`), so they are treated as normal browser traffic. If you have never visited TMDB before, the first request may be blocked — the script will open TMDB in a new tab so the WAF token can be set, then let you retry.

---

## File structure

```
letterboxd-lang/
├── letterboxd-lang.user.js   # Userscript (Tampermonkey / Violentmonkey)
└── extension/
    ├── manifest.json          # MV3 manifest (Chrome + Firefox)
    ├── background.js          # Service worker — proxies cross-origin fetch
    └── content.js             # Content script — UI + DOM manipulation
```

---

## License

MIT
