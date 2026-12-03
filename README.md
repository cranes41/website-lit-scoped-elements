# Lit Scoped Elements – website

Static site for the JetBrains plugin and the VS Code extension. No build step, no dependencies:
fonts (Bricolage Grotesque, JetBrains Mono) and screenshots are served from `assets/`.

```bash
python3 -m http.server 8765   # then open http://localhost:8765
```

- `index.html`: landing page; the editor in the hero runs the quick fix on click (`main.js`).
- `privacy.html`: privacy policy for both plugins and the site.
- `assets/screens/`: WebP copies of `../jetbrains-lit-scoped-elements/docs/screenshots`.

Any static host works (GitHub Pages, Netlify, Cloudflare Pages): publish this folder as is.
