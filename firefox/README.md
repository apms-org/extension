# APM for Firefox

The Firefox extension is built from the Chrome code in `../chrome`. This folder only holds the Firefox manifest changes (`scripts/manifest.mjs`) and the build script.

## Build

```sh
cd ../chrome && npm install
cd ../firefox
npm run build   # dist/ from ../chrome with the Firefox manifest
npm run lint    # Mozilla's web-ext lint on dist/
npm run zip     # apm-firefox-<version>.zip for addons.mozilla.org
```

Open `about:debugging#/runtime/this-firefox`, choose **Load Temporary Add-on** and pick `dist/manifest.json`. Firefox removes temporary add-ons when it quits.

## How it differs from Chrome

- The add-on ID is `apm-extension@apm.dev`, and it needs Firefox 128 or later for main-world content scripts.
- Firefox talks to the APM app or `pm extension serve` on `127.0.0.1:41417` only. `pm extension link` registers a native host for Chromium browsers, not Firefox, so APM has to be open.
- The background runs as an event page, so copying and clearing the clipboard happens there instead of in an offscreen document.
- `<all_urls>` is a host permission too, because Firefox only runs content scripts where host permissions reach.
