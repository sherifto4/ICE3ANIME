# ICE3 ANIME v43 — Split Project

This project separates the original single-file game into:
- `index.html` — original game markup and script loading order
- `css/style.css` — all original inline CSS blocks, concatenated in their original order
- `js/` — each original inline JavaScript block as a separate file, loaded synchronously in its original position/order

## Important runtime dependency
The original game uses **Three.js r128**. The original loader/fallback script tags have been preserved unchanged:
1. It first attempts `three.min.js` from the project root.
2. The original CDN fallbacks remain in place.

For fully offline use, place the exact compatible `three.min.js` (Three.js r128) beside `index.html`. Without that file, the original game may need internet access for its existing CDN fallback. No new library was added.

## Run
Open `index.html` in a browser or Android WebView. If the browser blocks local script loading, use a local HTTP server. The game logic and original loader behavior have not been intentionally rewritten.

## Preservation notes
- JavaScript blocks remain separate and are loaded synchronously in the same order as the original HTML.
- Inline CSS blocks are concatenated in their original order.
- Existing external script tags and game markup are retained.
- `ICE3_ANIME_v43.html` should be kept as the untouched backup.

## JavaScript file groups
- `01`–`06`: bootstrap, error display, and the original Three.js loader/fallback checks
- `07`: original main game/core script
- `08`–`12`: original v17, v22, v23, v26, and v29 additions
- `13`–`24`: terrain and original v32–v43 additive updates

Do not reorder these files: they are loaded synchronously in their original order because later updates wrap or extend functions created earlier.
