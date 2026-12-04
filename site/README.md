# sclpl website

Static product and documentation website for [sclpl](https://github.com/sm408/sclpl-api).

## Preview locally

From the repository root:

```bash
python -m http.server 8000 --directory site
```

Open http://localhost:8000.

## Deploy

This is a dependency-free static site. It can be hosted by GitHub Pages, Cloudflare Pages, Netlify, or any static file host. For GitHub Pages, configure the Pages source to deploy from the `site/` directory using a workflow, or publish the contents of `site/` to a deployment branch.

## Contents

- `index.html` — semantic page structure and product content
- `styles.css` — responsive dark visual system
- `script.js` — mobile navigation and install-command copy interaction

The site describes the current local-first CLI product. It does not imply that sclpl is a hosted API service or that a browser-based workflow editor currently exists.