# template.kagamix.com

A private post-generator toolbox for the Kagami Facebook pages (Kagami Visual Novel and Kagami Nihongo). Each page is a form or snippet editor that assembles a Facebook post in a fixed house format — fill in the fields, watch the live preview, copy the result to the clipboard, paste into Facebook.

Deployed at https://template.kagamix.com (Vercel, static files plus three serverless functions).

Built for one user, on a phone or a desktop. The interface is in Thai with an English menu. Design rules are in [DESIGN.md](DESIGN.md) and product goals in [PRODUCT.md](PRODUCT.md).

## Pages

### Kagami Visual Novel (red accent)

Free-form draft editors with templates and snippets. Click a template button to insert a full post skeleton at the cursor, then edit the placeholders (`developer`, `romaji`, `japanese`, `date`, …) in place. On the Japanese and English pages, fetch a game under ค้นหาเกมจาก VNDB first and templates insert already filled in; the last 20 games fetched are listed there under เกมล่าสุด (`localStorage`, shared by both pages). ล้างร่าง (Clear Draft) unloads the game, so the next template comes in blank.

| Page | Purpose |
|---|---|
| `/visualnovel/japanese` | News posts about Japanese VN releases — announcements, website launch, cast reveal, release date, delay, trial version, master up, new release |
| `/visualnovel/english` | News posts about English localizations — license announcement, Steam page, release date, launch |
| `/visualnovel/media` | Media posts — illustration, merchandise, music, screenshots |

All three share the same ข้อความสำเร็จรูป (snippets) card (news headers, link lines, release-date and note blocks) and the same editor pane, both injected from `assets/app.js`.

### Kagami Nihongo (pink accent)

Form-based generators with a live preview pane. Each page builds one post type:

| Page | Post type |
|---|---|
| `/nihongo` | คำศัพท์ — vocabulary word (Japanese, romaji, Thai, word-type checkboxes, JLPT level, description, game credit) |
| `/nihongo/katakana` | คาตาคานะ — katakana loanword (same form, with an origin-word field instead of romaji) |
| `/nihongo/yojijukugo` | โยจิจุคุโกะ — four-character compound (meaning + explanation sections) |
| `/nihongo/idioms` | สุภาษิต-สำนวน — proverbs and idioms |

Every Nihongo page has a **ค้นใน Jisho** (lookup) button: it queries the Jisho dictionary through `/api/jisho` and fills whichever of these the page has: romaji (kana → Hepburn conversion in `app.js`), hiragana reading, origin word, word-type checkboxes (parts of speech mapped to the Thai labels) and JLPT level, plus the description opener.

### Kagami Blog (indigo accent)

| Page | Purpose |
|---|---|
| `/blog` | Markdown blog-post generator — builds frontmatter (title, categories, date, image, status) + body, downloads as `post.md` |
| `/blog/publish` | Publish guide — copy-paste D1/R2 commands for pushing a post to the kagamix production blog |

## Features (shared across pages)

- **Live preview + char count** — generator pages rebuild the post on every keystroke.
- **Autosave** — every field is persisted to `localStorage` per page (`draft:<pathname>`), so drafts survive reloads and tab closes for 3 days after the last edit. ล้างร่าง wipes the saved copy too.
- **Copy to clipboard** — button or `Ctrl/Cmd+Enter` from anywhere on the page.
- **Theme** — light/dark via CSS `light-dark()`. The Light / Dark / Auto switch in the menu stores the choice in `localStorage`; Auto clears it and follows the system.
- **Layout** — phone first: one column under a top bar with a menu button. Two columns from 768px, three panes and a fixed menu from 1280px.
- **No dependencies** — plain HTML/CSS/vanilla JS. No framework, no build step, no npm packages at runtime.

## Architecture

```
index.html              Landing page
visualnovel/*.html      VN post editors (japanese, english, media)
nihongo/*.html          Nihongo generators (one page per post type)
blog/index.html         Blog post generator
blog/publish.html       Publish guide (D1/R2 commands)
api/jisho.js            Vercel function: CORS proxy for the Jisho dictionary API
api/vndb.js             Vercel function: VNDB search and game details
api/price.js            Vercel function: today's Steam price in THB from Steam's Thai store
assets/style.css        All styling (tokens at the top, phone styles first)
assets/fonts.css        @font-face rules for the self-hosted fonts
assets/fonts/           Noto Sans, Noto Sans Thai Looped, Noto Sans JP, Chillax (same files as kagamix.com)
assets/icons/           Tabler outline icons (MIT), used as CSS masks
assets/app.js           Shared code: side nav, theme toggle, autosave, snippets,
                        kana→romaji, Jisho lookup, generator/editor wiring
vercel.json             cleanUrls (serves /nihongo/katakana from nihongo/katakana.html)
```

Each generator page contains only its own `build()` function returning the post text; everything else lives in `assets/app.js`:

- The menu, the VN snippets card, the VN editor pane, and the Nihongo word-properties card are injected into empty placeholder elements — one source of truth for markup that repeats across pages.
- The two vocab pages (คำศัพท์, คาตาคานะ) share `setupVocabPage()` — same form and post format, different title and middle field.
- The three VN editor pages share `setupEditorPage()` — each page carries only its own template card.

`api/jisho.js` exists because jisho.org sends no CORS headers, so the browser can't call it directly. It proxies `/api/jisho?keyword=食べる` to the Jisho word-search API and caches the response at the edge for a day.

`api/price.js` backs the Steam price on `/visualnovel/english`: after a VNDB lookup finds a Steam link, the page calls `/api/price?appid=…`, which asks Steam's store API for the Thai price (`cc=th`, always THB) and reads the sale end date from the store page. It fills the `💰 ราคา ⋮` line of the วางจำหน่ายเกม template with the price, discount % and the last full day of the sale (Thai time), or with just the price when the game isn't on sale. No API key needed. IsThereAnyDeal was tried first, but it has no Thai Steam prices and answers `country=TH` in USD.

## Run locally

Any static file server works for everything except the lookups and the Steam price:

```sh
npm start          # npx serve on http://localhost:3000
```

Those need the serverless functions in `api/`, which `serve` doesn't run. To test them locally, use the Vercel CLI instead:

```sh
npx vercel dev     # static site + api/ functions on http://localhost:3000
```

Everything else (templates, preview, autosave, copy, theme) is pure client-side and works under any server.

## Deploy

Push to `main` — Vercel builds nothing, serves the tree as-is with `cleanUrls` enabled and picks up the files in `api/` as serverless functions.

## Editing rules

**Template text is byte-exact.** The strings in `data-snippet` attributes and the page `build()` functions are the published post format. Do not reword, reindent, or trim them — several lines end with a deliberate trailing space (e.g. `📅 Release Date ⋮ `). Check with `grep -n ' $' <file>` after editing.

Other conventions:

- One accent per page: `data-accent` on `<html>` sets it (the home page also sets it per tool group); no hardcoded accent hex outside `style.css`. Never change the red or pink.
- Interface text is Thai; the menu is English. Pages are `lang="th"`; tag Japanese runs `lang="ja"` and English runs `lang="en"`.
- Phone styles are the base; widen with `min-width` queries only. Anything tappable is at least 44px tall.
- Icons are Tabler outline only, never emoji.
- No animation, no dependencies, no build step.
