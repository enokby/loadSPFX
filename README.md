# Load SPFx Debug

A browser extension for Chrome/Edge and Firefox. Click the toolbar button on a SharePoint page to reload it with:

```
?loadSPFX=true&debugManifestsFile=https://localhost:4321/temp/build/manifests.js
```

Click it again to remove the parameters. Keyboard shortcut: `Alt+Shift+D`.

The extension keeps any query parameters the page already has and keeps the `#hash`.

## Install

### Chrome / Edge
1. Open `chrome://extensions` (or `edge://extensions`).
2. Turn on **Developer mode**.
3. Click **Load unpacked** and select this folder.

### Firefox (121+)
- Temporary (removed when Firefox restarts): open `about:debugging#/runtime/this-firefox`, click **Load Temporary Add-on…**, and select `manifest.json`.
- Permanent: zip the folder's contents and sign it on addons.mozilla.org as an unlisted add-on, or install the zip in Firefox Developer Edition with `xpinstall.signatures.required` set to `false`.

## Notes
- The extension uses only the `activeTab` permission, so it can read the tab's URL only when you click the button. It does not run on pages by itself.
- Make sure `gulp serve --nobrowser` (or `heft start`) is running. Open `https://localhost:4321/temp/build/manifests.js` once to accept the dev certificate.
