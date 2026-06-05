# Theodora Opara — Landing Page

A professional, single-page portfolio site for Theodora Opara — Digital Creative &
Social Media Manager. Pink-led brand palette, editorial type, fully responsive,
no build step required.

## What's inside

```
theodora-landing/
├── index.html          ← main page
├── styles.css          ← all styling (CSS variables, no framework)
├── script.js           ← nav, reveal-on-scroll, counters, progress rings
├── favicon.svg         ← pink T.O favicon
├── netlify.toml        ← Netlify config (headers + caching)
├── vercel.json         ← Vercel config (same)
├── _redirects          ← Netlify routing rules
├── DEPLOY.md           ← step-by-step deploy guide (Netlify Drop / Vercel / Cloudflare)
└── assets/
    ├── portrait-hero.svg   ← PLACEHOLDER (hero photo, replace with .jpg)
    └── portrait-about.svg  ← PLACEHOLDER (about photo, replace with .jpg)
```

## How to run it

It's a static site — just double-click `index.html` to open in any browser, or
serve the folder with any static server:

```bash
# Quick local server (Python 3)
python -m http.server 8080
# then open http://localhost:8080
```

## How to deploy it (share a real URL with your client)

See **DEPLOY.md** for the full guide. TL;DR — drag the folder onto
**https://app.netlify.com/drop** and you'll have a public URL in 30 seconds,
no signup required.

## Swapping in real photos

Replace these two files (keep the same filenames, or update the `src` in
`index.html`):

| Placeholder                | Recommended size | What it is                  |
| -------------------------- | ---------------- | --------------------------- |
| `assets/portrait-hero.svg` | 1200 × 1600 px   | Hero portrait, blue dress   |
| `assets/portrait-about.svg`| 1000 × 1250 px   | Casual working shot         |

Tip: shoot vertical / 3:4 portraits, well-lit, with the subject looking at or
just past the camera. The hero portrait in the Canva design (blue off-shoulder
dress) is the strongest one — lead with that.

## Customising

- **All colors** are CSS variables at the top of `styles.css` (`--pink-500` is
  the brand pink). Change them in one place to retheme the whole site.
- **Fonts** are loaded from Google Fonts — Playfair Display (display) + Inter
  (body). Swap to Cormorant Garamond, Manrope, etc. by changing the `<link>` in
  `index.html` and the `--font-display` / `--font-body` variables in
  `styles.css`.
- **Copy** lives in `index.html` — search for the section you want to edit.

## Notes for the developer

- No frameworks, no build step. Plain HTML + CSS + vanilla JS.
- Uses `IntersectionObserver` for reveal animations — degrades gracefully.
- Respects `prefers-reduced-motion`.
- All sections are keyboard-navigable; nav has proper `aria-label` and
  `aria-expanded` on the mobile toggle.

## Suggested next steps (production polish)

1. Add a real headshot (replace the SVG placeholders).
2. Connect the email link to a form backend (Formspree, Netlify Forms, etc.).
3. Add Open Graph + Twitter card meta tags for nice link previews.
4. Set up a custom domain + hosting (Netlify / Vercel / Cloudflare Pages all
   host this for free).
5. Add a favicon and apple-touch-icon.
