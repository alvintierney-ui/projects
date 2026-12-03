# Alvin's Projects

A portfolio site for Alvin's projects, hosted free on **GitHub Pages**. Every project has
its own page, and collaborators can edit any page directly on github.com — the live site
updates automatically after every commit.

**Live site:** `https://<username>.github.io/<repo-name>/` (once Pages is enabled)

## For collaborators

You don't need to install anything to make edits:

1. Open the file you want in this repo on github.com.
2. Click the **pencil icon** (✎) in the top-right of the file view.
3. Make your edit, write a short commit message, choose *Commit directly to the main branch*, and commit.
4. GitHub Pages redeploys automatically — your change is live within a minute or two.

### Where things live

| File | What it is |
|---|---|
| `index.html` | Home page with the project cards |
| `projects/emslink.html` | **EMSLink project page — the main page to edit** |
| `projects/polytrack-ai.html` | PolyTrack AI page |
| `projects/ebay-bot.html` | eBay Views & Watch Bot page |
| `assets/style.css` | Shared stylesheet (colors, cards, layout) |

### Editing tips

- Pages are plain HTML/CSS — no build step, no framework.
- Shared styling is in `assets/style.css`; page content lives between `<main>…</main>`.
- The nav bar at the top of each page is a small `<nav>` list — add a link there if you add a page.
- Colors are CSS variables at the top of `style.css` (`--accent`, `--bg`, …).

## EMSLink background

- Live dashboard: https://dark-heart-b031.alvintierney.workers.dev/dashboard
- Collector script: https://dark-heart-b031.alvintierney.workers.dev/collector.js
- Bookmarklet bridge: https://dark-heart-b031.alvintierney.workers.dev/bookmarklet-bridge

The source of the `dark-heart-b031` Worker (the dashboard, the collector and the storage
API) is **not** in this repo — only the public project pages are. Editing
`projects/emslink.html` here changes the page on GitHub Pages, not the Cloudflare Worker.
To update the live dashboard you need access to the Cloudflare account that owns the Worker.

No credentials, tokens or personal data are in this repo, and the project pages carry no
sample or placeholder data — every link and number on them is real.

## Local preview (optional)

```bash
git clone <this repo>
cd <repo-name>
python -m http.server 8000 # or any static server
# open http://localhost:8000
```

Or just open `index.html` in a browser — it works from the file system too.
