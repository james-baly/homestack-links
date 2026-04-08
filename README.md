# homestack-links

Static "link in bio" page for HomeStack — VS Code / terminal window in the Night Owl theme with CRT effects. Replaces Linktree.

## Edit links

Open `links.json` and add/reorder/remove entries:

```json
[
  { "label": "YouTube", "handle": "@homestack", "url": "https://youtube.com/@homestack" }
]
```

Commit and push — Cloudflare Pages redeploys automatically.

## Local preview

It's pure static. Any of:

```
python -m http.server 8000
npx serve .
```

Then open http://localhost:8000.

> Note: opening `index.html` directly with `file://` will fail to load `links.json` due to browser CORS. Use a local server.

## Files

- `index.html` — markup
- `style.css` — Night Owl tokens, terminal layout, CRT effects (scanlines, grain, phosphor bleed, power-on)
- `script.js` — links renderer, stable hover cursor, randomised VHS roll bars
- `links.json` — the only file you need to edit to update links
- `favicon.png`, `og-image.png` — copied from `Brand & Style Guides/`

## Deploy (Cloudflare Pages)

1. Push this folder to GitHub as its own repo.
2. Cloudflare Pages → Create project → connect repo.
3. Build command: *(none)*. Output directory: `/`.
4. Deploy. Optional custom domain: CNAME `links.homestack.[tld]`.

## Theme

Night Owl only — blue (`#82AAFF`) + green (`#ADDB67`) on `#011627`. Do not introduce purple, amber, or generic CRT palettes.

## Accessibility

- Semantic `<main>`, `<nav>`, `<ul><li><a>`
- Visible focus ring on links
- `prefers-reduced-motion: reduce` disables all animation and roll bars
- Tap targets ≥44px tall
