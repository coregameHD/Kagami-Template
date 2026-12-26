---
name: Kagami Template
description: A private desktop toolbox that assembles house-format Facebook posts for Kagami Visual Novel and Kagami Nihongo.
colors:
  accent-slate: "light-dark(#475569, #94a3b8)"
  vn-red: "#ff4141"
  vn-red-ink: "light-dark(#d42626, #ff4141)"
  nihongo-pink: "#ff0f5f"
  nihongo-pink-ink: "light-dark(#d4004b, #ff3d7d)"
  blog-indigo: "light-dark(#4f46e5, #818cf8)"
  blog-indigo-block: "#4f46e5"
  blog-indigo-ink: "light-dark(#4f46e5, #a5b4fc)"
  danger-red: "light-dark(#dc2626, #f87171)"
  accent-fill: "color-mix(in srgb, var(--accent) 78%, #000)"
  accent-fill-hover: "color-mix(in srgb, var(--accent) 66%, #000)"
  on-brand-white: "#ffffff"
  ground: "light-dark(#ffffff, #0c0c0f)"
  ground-vn: "light-dark(color-mix(in srgb, #ff4141 3%, #fff), #130404)"
  ground-nihongo: "light-dark(color-mix(in srgb, #ff0f5f 3%, #fff), #130410)"
  ground-blog: "light-dark(color-mix(in srgb, #4f46e5 7%, #fff), #0a0a18)"
  surface: "light-dark(#ffffff, #141418)"
  elevated: "light-dark(#fafafa, #1b1b21)"
  ink: "light-dark(#333333, #ededf0)"
  muted: "light-dark(#6b7280, #9ca3af)"
  line: "light-dark(#e7e7ea, #2a2a31)"
typography:
  display:
    fontFamily: "Noto Sans, Noto Sans Thai Looped, Noto Sans JP, system-ui, sans-serif"
    fontSize: "2rem"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  title-block:
    fontFamily: "Noto Sans, Noto Sans Thai Looped, Noto Sans JP, system-ui, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 800
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Noto Sans, Noto Sans Thai Looped, Noto Sans JP, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 800
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Noto Sans, Noto Sans Thai Looped, Noto Sans JP, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  body-editor:
    fontFamily: "Noto Sans, Noto Sans Thai Looped, Noto Sans JP, system-ui, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 400
    lineHeight: 1.7
  row-name:
    fontFamily: "Noto Sans, Noto Sans Thai Looped, Noto Sans JP, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1.35
  label:
    fontFamily: "Noto Sans, Noto Sans Thai Looped, Noto Sans JP, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
  caption:
    fontFamily: "Noto Sans, Noto Sans Thai Looped, Noto Sans JP, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.4
  group-label:
    fontFamily: "Noto Sans, Noto Sans Thai Looped, Noto Sans JP, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
  mono:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.85rem"
rounded:
  none: "0px"
  md: "8px"
  lg: "10px"
spacing:
  hair: "2px"
  xs: "0.25rem"
  sm: "0.5rem"
  md: "0.75rem"
  base: "1rem"
  lg: "1.25rem"
  xl: "2rem"
  page-y: "3.5rem"
  page-x: "4rem"
components:
  button-primary:
    backgroundColor: "{colors.accent-fill}"
    textColor: "{colors.on-brand-white}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "6px 12px"
  button-primary-hover:
    backgroundColor: "{colors.accent-fill-hover}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.accent-slate}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "6px 12px"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "6px 12px"
  button-quiet-hover:
    backgroundColor: "{colors.elevated}"
    textColor: "{colors.ink}"
  button-danger:
    backgroundColor: "transparent"
    textColor: "{colors.danger-red}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "6px 12px"
  input:
    backgroundColor: "{colors.elevated}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "0.45rem 0.7rem"
  input-focus:
    backgroundColor: "{colors.surface}"
  nav-link:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "0.35rem 0.6rem"
  nav-link-hover:
    backgroundColor: "{colors.elevated}"
    textColor: "{colors.ink}"
  nav-link-active:
    textColor: "{colors.accent-slate}"
  template-row:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.row-name}"
    rounded: "{rounded.md}"
    padding: "0.45rem 0.6rem"
  template-row-hover:
    backgroundColor: "{colors.elevated}"
  template-row-line:
    textColor: "{colors.muted}"
    typography: "{typography.caption}"
  snippet-row:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.row-name}"
    rounded: "{rounded.none}"
    padding: "0.45rem 0.6rem"
  snippet-row-hover:
    backgroundColor: "{colors.elevated}"
  side-nav:
    backgroundColor: "light-dark(#f3f3f5, #0f0f12)"
    textColor: "{colors.ink}"
    width: "216px"
    padding: "0"
  nav-section:
    typography: "{typography.headline}"
    padding: "0.95rem 1.25rem"
  form-section:
    padding: "1.4rem 2rem 1.6rem"
  pane-head:
    padding: "0.85rem 1.25rem"
  doc-card:
    rounded: "{rounded.lg}"
    padding: "1.4rem 1.6rem"
  dir-row:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    height: "3.75rem"
  dir-row-hover:
    backgroundColor: "{colors.elevated}"
    textColor: "{colors.ink}"
  dir-block-vn:
    backgroundColor: "{colors.vn-red}"
    textColor: "{colors.on-brand-white}"
    typography: "{typography.title-block}"
    rounded: "{rounded.none}"
    width: "17.5rem"
    padding: "0 1.25rem"
  dir-block-nihongo:
    backgroundColor: "{colors.nihongo-pink}"
    textColor: "{colors.on-brand-white}"
    typography: "{typography.title-block}"
    rounded: "{rounded.none}"
    width: "17.5rem"
    padding: "0 1.25rem"
  dir-block-blog:
    backgroundColor: "{colors.blog-indigo-block}"
    textColor: "{colors.on-brand-white}"
    typography: "{typography.title-block}"
    rounded: "{rounded.none}"
    width: "17.5rem"
    padding: "0 1.25rem"
---

# Design System: Kagami Template

## Overview

**Creative North Star: "The Quiet Workbench"**

A single-owner desktop workspace, not a webpage. A fixed 216px side nav sits beside a work area split into columns, one job per column; every surface is a flat sheet of the neutral frame, divided by hairlines, with the controls always in view. The chrome is deliberately quiet (slate, grey ink, thin lines) so the content, the post being drafted and the two page brands, can be loud.

The site holds two worlds and a utility: Visual Novel red, Nihongo pink, and Blog indigo. A page declares its world once with `data-accent` on `<html>`, and that single attribute re-tints the accent, the focus ring, the active nav link, checkboxes, the selection and caret, and the ground in both themes. The homepage is the one place all three worlds appear side by side, as solid colour blocks heading the rows of a tool directory.

Density is moderate and calm: Noto Sans throughout (with Thai Looped and JP fallbacks), heavy 800-weight headings with tight tracking, 14px labels, 8px corners on controls. There are no shadows and no motion anywhere; state changes are instant colour and background swaps.

**Key Characteristics:**
- Fixed side nav plus three-column workspaces (inputs, the text being written, output and tools), desktop-only (1280x720 and up), no media queries.
- One structural accent set per page by `data-accent`; light and dark via `light-dark()`.
- Flat surfaces separated by 1px hairlines; tonal steps (ground, surface, elevated) instead of elevation, with the writing column on the tinted ground between surface side columns.
- Heavy, tight headings over quiet grey labels.
- Brand colour appears as solid square blocks on the homepage, and as accent elsewhere.
- No animation, no transitions, no dependencies.

## Colors

A quiet slate-and-grey frame that takes one saturated world colour per page.

### Primary
- **Kagami Slate** (accent-slate): the default accent when a page declares no world (the homepage). Drives focus rings, primary buttons and the active nav link.
- **Deep Accent Fill** (accent-fill, hover accent-fill-hover): the page accent mixed toward black (78%, 66% on hover) so a filled button's white label clears 4.5:1 on every world colour. Filled buttons only; outlines, links and washes keep the raw accent.
- **Visual Novel Red** (vn-red): the VN world's accent and its homepage block fill. Pages under `/visualnovel/` set `data-accent="vn"`.
- **Nihongo Pink** (nihongo-pink): the Nihongo world's accent and block fill. Pages under `/nihongo/` set `data-accent="nihongo"`.

### Secondary
- **Blog Indigo** (blog-indigo): the Blog utility's accent, lightened in dark mode. The homepage block uses the fixed light value (blog-indigo-block) in both themes so white text holds.

### Tertiary
- **Brand Ink tones** (vn-red-ink, nihongo-pink-ink, blog-indigo-ink): the same hues tuned for small text on the page ground, darker in light mode and lighter in dark. Used only for the homepage's Resume action.
- **Alarm Red** (danger-red): destructive actions only (Clear Draft); lightened in dark mode so it reads on the dark ground.

### Neutral
- **Ground** (ground): the page background and the editors' writing column. Each world tints it with a trace of its hue in both themes (ground-vn, ground-nihongo, ground-blog). In light mode the wash over white is set per accent: 3% for VN red and Nihongo pink, 7% for Blog indigo, which disappears against white at 3%. In dark mode it is a dark cast. The homepage, with no world, stays pure white in light mode.
- **Surface** (surface): the editors' side columns (templates, tools, generator fields, preview).
- **Elevated** (elevated): input fill, code blocks, and the hover wash on nav links, quiet buttons and directory rows.
- **Ink** (ink): body text and headings.
- **Muted** (muted): labels, group labels, secondary text, empty directory rows.
- **Hairline** (line): every border and divider.
- **On-Brand White** (on-brand-white): text on accent buttons and brand blocks.

### Named Rules
**The One Accent Rule.** A page sets its world once, with `data-accent` on `<html>`; everything accented reads `var(--accent)`. No accent hex is hardcoded outside `style.css`.

**The Block and Ink Rule.** A brand colour fills a block (`--brand`) and carries white text only at large bold sizes. Small coloured text on the page ground uses the tuned ink tone (`--brand-ink`), never the raw block colour.

**The Tinted Night Rule.** In dark mode the ground takes a faint cast of the page's world (#130404 for VN, #130410 for Nihongo, #0a0a18 for Blog); surfaces and lines stay neutral.

**The Alternating Column Rule.** In an editor the writing column sits on the world-tinted ground and the side columns sit on neutral surface, so the columns separate by tone in both themes. On any page that declares a world the light ground is an accent wash over white, never pure white; each accent's wash strength is tuned until it is visible against white (3% VN and Nihongo, 7% Blog).

**The Deep Fill Rule.** A filled button never uses the raw accent behind white text; it uses accent-fill. The raw accent stays for outlines, text, rings and washes.

## Typography

**Display Font:** Noto Sans (with Noto Sans Thai Looped, Noto Sans JP, system-ui)
**Body Font:** Noto Sans (same stack)
**Label/Mono Font:** ui-monospace, SFMono-Regular, Menlo for code blocks only

**Character:** One family carries Latin, Thai and Japanese evenly. Hierarchy comes from weight, not from face changes: 800 for anything that names a thing, 500 for controls and labels, 400 for reading.

### Hierarchy
- **Display** (800, 2rem, 1.15, -0.02em): the single page title on the homepage and doc pages.
- **Title Block** (800, 1.2rem, -0.01em): tool names inside homepage brand blocks, white on brand colour.
- **Headline** (800, 0.95rem, -0.01em): section and pane headings (form section heads, pane heads, doc card heads).
- **Body** (400, 1rem, 1.5): default reading text; directory row content sits at 0.9375rem; doc pages cap at 840px.
- **Body Editor** (400, 1.05rem, 1.7): the bare post editor and the generators' long-text column, padded 1.5rem by 2rem.
- **Row Name** (700, 0.875rem, 1.35): the name on a template row.
- **Label** (500, 0.875rem): field labels (muted), buttons, nav links, character counts.
- **Caption** (0.8125rem, 1.4): the step between label and group label. A template row's muted English name (400), snippet-row English names (400), and the homepage's drafts-left count (700, in brand ink).
- **Group Label** (700, 0.75rem, muted, sentence case): homepage group headings, and the group labels in the templates column.

### Named Rules
**The Heavy Name Rule.** Anything that names a page, a section or a tool is 800 weight with negative tracking; nothing else is bold except the active nav link and a live Resume action.

**The Tabular Count Rule.** Draft counts and ages use `font-variant-numeric: tabular-nums` so they align down the directory.

## Layout

The body is a two-column grid: a 216px side nav and a fluid workspace, with the viewport locked (`overflow: hidden`) and each pane scrolling on its own. Workspace modes:

- **Editor three-column** (VN editors): templates 280px | draft fluid | tools 320px. Left lists the templates by group; the middle is the bare Post Draft with a pinned head (character count) and foot (Clear, Copy); the right holds VNDB Lookup (on the Japanese and English pages) then Snippets.
- **Generator three-column** (Nihongo generators and Blog): fields 340px | long text fluid | preview 380px. Fields stack top to bottom in the order the post reads; the middle holds the long text (a fixed 10rem short field above it where a page needs one, hairline beneath); the right is the Preview with actions pinned.
- **Doc / home pane** (guides and the homepage): a single scrolling column padded 3.5rem top, 4rem sides, 5rem bottom. Doc pages cap at 840px, the homepage directory at 1080px.

In both, the middle column sits on ground and the side columns on surface, each divided by a hairline; every column scrolls on its own. Inputs in the tools column take full width with their button wrapping beneath; generator sections pad 1.25rem 1.5rem 1.4rem, tools and template sections 1.1rem 1.25rem.

Panes with output pin a head and a foot (0.85rem by 1.25rem padding, hairline-separated) around a scrolling middle, so Copy and Clear are always visible. Form sections pad 1.4rem 2rem 1.6rem and stack with 1rem rhythm (0.6rem tight). Field grids use a 0.75rem gutter in 2, 3 and 2:1 columns.

The homepage directory groups rows by world with 2.25rem between groups; each row is a three-column grid (17.5rem brand block, fluid draft state, 6rem action) at least 3.75rem tall.

## Elevation & Depth

Fully flat. There is no `box-shadow` anywhere in the system. Depth comes from three tonal steps (ground, surface, elevated) and 1px hairlines; the editors' side columns read as separate because they sit on surface beside the tinted ground, with a border between; the side nav sits one step lower again, on its rail tone.

### Named Rules
**The Hairline Rule.** Regions are divided by a single 1px `--line` rule, never by shadow. Form sections and directory rows are open, line-separated strips; only doc-page cards are fully outlined boxes.

**The Instant State Rule.** Hover and focus are immediate colour or background swaps; nothing transitions or animates.

## Shapes

Controls (buttons, inputs, nav links, code blocks) use gently rounded 8px corners; doc-page cards round slightly more at 10px. Homepage brand blocks are square-cornered solid fills that run the full height of their row. Borders are always 1px. Scrollbars are thin, a hairline-coloured thumb on a transparent track. The focus ring is a 2px accent outline offset 2px (inset 2px on directory rows so it stays inside the row).

## Components

### Buttons
Small, flat and outlined; never shadowed.
- **Shape:** gently rounded (8px), 6px by 12px padding, 0.875rem weight 500.
- **Primary:** deep accent fill (accent-fill) with matching border and white text; hover deepens to accent-fill-hover. Copy, Insert, Fill Draft.
- **Outline:** transparent with accent text and border; hover adds a 10% accent wash. Used for lookups and fetches.
- **Quiet:** transparent, muted text, hairline border; hover goes to ink on elevated. Used for secondary chrome such as Copy command and Paste.
- **Danger:** transparent, alarm-red text and border (lighter in dark mode); hover adds a 10% red wash. Clear Draft only.
- **Disabled:** 0.6 opacity, default cursor.

### Inputs / Fields
- **Caret and selection:** the text caret is accent; selected text sits on a 28% accent wash.
- **Conditional fields:** a field that only applies once a checkbox is ticked (the JLPT exam round in a generator's properties row) is hidden while disabled, not shown greyed out.
- **Style:** elevated fill, 1px hairline border, 8px radius, 0.45rem by 0.7rem padding; labels sit above in muted 0.875rem.
- **Focus:** border turns accent and fill lifts to surface; no glow.
- **Disabled:** 0.45 opacity. Checkboxes and radios are native, tinted with `accent-color`.

### Template Row
The VN templates column is a quiet list, not a wall of buttons. Each row is a borderless full-width button in plain text: the Thai name in Row Name type over the English name (`data-en`) in muted Caption. No icons or tiles.
- **Separation:** a hairline between rows within a group.
- **Tooltip:** the full template text, so a row can be checked before it is inserted.

### Snippet Rows
The VN right pane matches the templates column: plain-text rows in two columns with a hairline between rows, no chips or dropdowns. Every insert is one click, including the 【NEWS】 and 【MEDIA】 headlines (the Media page lists 【MEDIA】 first).

### VNDB Lookup
Input and Fetch on one line, status directly beneath. Search matches are plain rows (title over id). A result shows a full-width Fill Draft above a two-column label and value table with hairlines. Recent Games sits last in the card: the same plain rows (title over romaji), in a list that scrolls after about four.
- **Style:** elevated fill, hairline border, 8px radius, 4px by 10px padding, Caption type at 500 in ink.
- **States:** hover turns border and text accent; press shows a 12% accent wash.

### Form Sections
Open strips in the form pane: heavy 0.95rem heading row, fields stacked at 1rem, hairline beneath. No card boxes in work panes.

### Navigation
- **Side nav:** a 216px two-level picker on its own rail tone (`light-dark(#f3f3f5, #0f0f12)`), a step below surface so it never merges with an editor's surface-toned first column; hairline right edge. Inside it, muted runs a step darker in light mode (#5f6672) so it clears 4.5:1 on the rail.
- **Brand row:** "Kagami" in ink with the world name in accent, in the same box as a pane head (0.95rem/800, 0.85rem 1.25rem padding, hairline beneath), so its rule continues the column heads beside it.
- **Sections:** three `<details>` rows (Visual Novel, Nihongo, Blog), all open on every page load, homepage included; each can be folded by hand for the visit, and nothing is remembered. Each summary: a 10px square swatch in that world's block colour, the name at 0.95rem/800, a muted tabular tool count, and a caret drawn from two borders. Closed section names are muted.
- **Tools:** links at 0.875rem/500 muted, 8px radius, aligned to the section name's text. Hover is a 6% ink wash; active is 700 in the world's ink shade (mixed 18% toward ink to clear 4.5:1) on a 10% wash of the world colour, with `aria-current="page"`.
- **Theme:** a three-way text switch at the foot (Light / Dark / Auto, `aria-pressed`); Auto clears the stored override and follows the system. No glyphs. The nav is the same on every page, injected from one script.

### Pane Head / Foot
Pinned bars with a hairline edge holding a heavy 0.95rem title and muted count (head) or right-aligned actions (foot).

### Doc Card
The one boxed container: 1px hairline border, 10px radius, 1.4rem by 1.6rem padding, 1.5rem apart. Holds paragraphs, lists, code blocks (elevated, hairline, 8px, mono 0.85rem) and hairline-ruled tables with muted headers.

### Brand Block Directory Row (signature)
The homepage's tool directory. Each world's group sets two variables on its section, `--brand` (block fill) and `--brand-ink` (small text):

| World | `--brand` | `--brand-ink` (light / dark) |
|---|---|---|
| VN (`data-brand="vn"`) | vn-red | #d42626 / #ff4141 |
| Nihongo (`data-brand="nihongo"`) | nihongo-pink | #d4004b / #ff3d7d |
| Blog (`data-brand="blog"`) | blog-indigo-block | #4f46e5 / #a5b4fc |

- **Structure:** the whole row is one link. A square 17.5rem block in `--brand` holds the tool name in white Title Block type; the middle shows draft age (tabular, 6.5rem) and the draft's first line in ink at 500, with a muted second part; the right column holds the action.
- **Empty state:** the row is muted, says "No draft" and "Open".
- **Draft state:** the first line reads in full ink and the action becomes "Resume" in `--brand-ink` at 700, underlined on hover.
- **Hover:** row washes to elevated with ink text; the block darkens to 88% brand mixed with black.
- **Dividers:** hairline above every row, plus one below the last row of each group.

## Do's and Don'ts

### Do:
- **Do** set a page's world with `data-accent` on `<html>` and read colour through `var(--accent)`.
- **Do** divide regions with a single 1px `var(--line)` hairline and use ground, surface and elevated for depth.
- **Do** keep headings 800 weight with -0.01em to -0.02em tracking, and labels at 0.875rem/500 in muted.
- **Do** keep actions pinned in a pane head or foot so they never scroll away.
- **Do** give every editor three columns with one job each, the writing column on the tinted ground and the side columns on surface.
- **Do** list templates as quiet plain-text rows (Thai name, English name) and snippets as one-click plain-text rows.
- **Do** use `--brand` only as a block fill with white large bold text, and `--brand-ink` for any small coloured text.
- **Do** tag every Thai run `lang="th"` and every Japanese run `lang="ja"`.

### Don't:
- **Don't** add box-shadows, transitions or animation; state changes are instant.
- **Don't** hardcode an accent hex outside `style.css`.
- **Don't** wrap work-pane sections in outlined or rounded cards; boxed cards belong to doc pages only.
- **Don't** put white text on the raw accent; filled buttons use the deep accent fill.
- **Don't** set small text in a raw brand block colour on the page ground.
- **Don't** add eyebrow or kicker labels, hero metrics or identical icon-card grids.
- **Don't** add glyph or emoji icons to interface chrome (post template text is exempt; it is output, not UI).
