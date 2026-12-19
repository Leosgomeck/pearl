# PEARL

Landing page for **PEARL – Professional Equine Advisory for Results & Learning**.
Live at <https://leosgomeck.github.io/pearl/> (GitHub Pages, branch `main`, root folder).

- Single static page in English, Arabic (right-to-left), Spanish and Hindi. A language can be opened directly with `?lang=en|ar|es|hi`. No build step, no server, no dependencies.
- Plain HTML + CSS + JavaScript (ES2020). Fonts are self-hosted, so the page makes no third-party requests until a visitor opens a lecture video (YouTube, privacy-enhanced mode).
- Full design and maintenance reference: `docs/PEARL-SDD.pdf`.

## Files

| Path | What it holds |
| --- | --- |
| `index.html` | Page markup: head/meta (SEO, Open Graph, Content-Security-Policy), menu, every section in the client's order, dialogs, footer |
| `assets/css/pearl.css` | All styles. Design tokens in `:root`; later blocks marked `/* vN: ... */` override earlier ones |
| `assets/js/content.js` | All text and data in the three languages (`I18N` plus layered `V2 … V19` additions), publications, country codes |
| `assets/js/content-v21.js` | Client feedback of 2026-12-02 in all four languages: tip labels, poster references and abstracts (`poster.x`), lecture audio/subtitle labels, invite block, "External Consultants" |
| `assets/js/content-v22.js` | Dr. Maria Luiza Munhoz tips 09–12 (from her LinkedIn posts) appended to `tips.items` in all four languages; `full` keeps her original English post |
| `assets/js/content-v23.js` | Scientific Publications: the client's final list of 10 references, pasted verbatim (`r`) with their link (`url`); replaces `PUBS` |
| `assets/js/content-v24.js` | Abstracts area (`posters` + `poster.x`): the client's final 10 works, reference (`ref`) and full abstract (`b`) copied verbatim, DOI (`doi_url`) and ResearchGate (`rg`) links; images in `img/abstracts/` |
| `assets/js/content-v25.js` | Tip 13 (client photo collage) with PROVISIONAL text in all four languages; replace when the original post arrives |
| `assets/js/content-v26.js` | About Us paragraphs p1–p3: client's new text (EN verbatim) in all four languages |
| `assets/js/content-hi.js` | Hindi (`hi`): a full copy of every text, loaded after `content.js` |
| `assets/js/app.js` | Behaviour: rendering, language switch, menu, lightboxes, video player, form validation, animations |
| `assets/fonts/` | Self-hosted woff2 fonts (Cormorant Garamond, Manrope, Amiri, IBM Plex Sans Arabic, Noto Sans/Serif Devanagari; SIL OFL) and `fonts.css` |
| `img/` | Photos, posters, logo files, library, tips and testimonials images |
| `robots.txt`, `sitemap.xml` | Search-engine hints |
| `.nojekyll` | Tells GitHub Pages to serve files as they are |

## Editing

- **Text**: change it in `assets/js/content.js`, in all four languages (`en`, `es`, `ar` in `content.js`, `hi` in `content-hi.js`). Text set with `data-i18n-html` is inserted as HTML, so only put trusted text there.
- **Images**: add them under `img/` and reference them from `content.js`. If you replace an image under the same name, bump its version (`TIP_VER` for tips) so browsers fetch the new copy.
- **Section order**: follows the client document; keep it (menu, footer links and sections must match).
- **New external service** (form backend, analytics, maps): add its host to the `Content-Security-Policy` meta tag in `index.html`, or the browser will block it.

## Publishing

Push to `main`; GitHub Pages redeploys in 1–2 minutes.

## Still pending

- The contact form validates and shows a confirmation, but **does not send the message anywhere yet**. A destination (e-mail service or form endpoint) must be chosen.
- Lecture videos: the individual YouTube IDs in `LEC_IDS` are still empty, so every lecture opens the channel's uploads playlist.
- Tips: the full text of "The science" opens in the reader beside the image. Add the complete post text as `full` (paragraphs separated by a blank line) and the references as `refs` on each item of `tips.items`.
- Testimonial text is a placeholder (`V19`: `ts.q`, `ts.who`, `ts.role`).
| v27 | content-v27.js | Tips 01-08: full original LinkedIn post + references; tip 13 final text; tip 14 added (2026-12-09) |
| v28 | content-v28.js | Gallery replaced by 9 team photos (img/gallery), captions from Dr. Marcio (2026-12-10) |
| v29 | content-v29.js | Image Library replaced by the 9 team photos (img/library/pearl-01..09), new Events filter (2026-12-10) |
| v30 | content-v30.js | Lectures: 18 videos from the client doc "Pearl Videos update" (YouTube IDs in LEC_IDS, in-page player), 4 languages (2026-12-10); v30b: discreet developer credit in the footer |
| v31 | content-v31.js | Munhoz title per language: Dr. (EN/AR/HI), Dra. (ES) (2026-12-10) |
| v32 | content-v32.js | Testimonials: 3 client quotes (verbatim English) + 9 training photos img/testimonials/p1..p9 (2026-12-16) |
| v33 | content-v33.js | Arabic review fixes: singular address, names in Arabic script, Albaydaa/OPU unified, minute plurals, tips 10–11 (2026-12-16) |
| v34 | content-v32.js TS_PH, app.js, pearl.css v34 | Testimonials: each quote card has its own box of 3 photos (Rayan 6,2,8 · Ahmed 4,5,9 · Taha 3,1,7) (2026-12-16) |
| v35 | content-v35.js, img/lib/, app.js, pearl.css v35 | Image Library: 71 client photos (Drive "Library Márcio") in a separate gallery opened from a card; old 9 library photos removed (2026-12-16) |
| v36 | pearl.css v36 | Layout review: 1-column consultant/mentor cards on phones, centered on desktop; whole photos (no crop) in Logbook, team gallery and Image Library; stats aligned; long titles wrap; decorative horse no longer over text (2026-12-16) |
| v37 | content-v37.js, img/log-albaydaa.jpg | Logbook: new top entry "Albaydaa Equine Hospital: Stallion Semen Research Project" (Dec 2026, Giza), 4 languages (2026-12-19) |
