# Leaves — Grey Edition, 2027

Static calendar for GitHub Pages. No build, package installation, API keys or server required.

## Publish

Upload the extracted files to the root of the main branch. Keep index.html at the top level and preserve the objects folder. In Settings → Pages, select Deploy from a branch, main and /(root), then Save. Use the site URL displayed by Pages when deployment completes.

## Preview and update

From the repository root, run `python3 -m http.server 8000` and open http://localhost:8000/ in a browser. Use HTTP so canvas and audio requests work. Try /?preview=january for a fresh January view.

- index.html contains the page layout, controls and versioned script references.
- paper.js handles calendar rendering, page turns, January stickers and interaction.
- time.js handles date navigation and the background image.
- september.js, november.js and december.js contain individual month effects.
- Keep image and sound filenames case-sensitive and paths relative. Change the corresponding script query string in index.html after updating JS to avoid stale caches.

Commit updates to main to redeploy. This snapshot keeps the current calendar artwork and behavior. The separate film-strip experiment and planned revisions are not merged.
