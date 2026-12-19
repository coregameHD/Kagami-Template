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
  danger-red: "#dc2626"
  on-brand-white: "#ffffff"
  ground: "light-dark(#ffffff, #0c0c0f)"
  ground-vn: "light-dark(#ffffff, #130404)"
  ground-nihongo: "light-dark(#ffffff, #130410)"
  ground-blog: "light-dark(#ffffff, #0a0a18)"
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
    lineHeight: 1.5
  label:
    fontFamily: "Noto Sans, Noto Sans Thai Looped, Noto Sans JP, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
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
    backgroundColor: "{colors.accent-slate}"
    textColor: "{colors.on-brand-white}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "6px 12px"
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
  side-nav:
    backgroundColor: "{colors.surface}"
    width: "232px"
    padding: "1.1rem 0.9rem"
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

A single-owner desktop workspace, not a webpage. A fixed 232px side nav sits beside a work area split into panes; every surface is a flat sheet of the neutral frame, divided by hairlines, with the controls always in view. The chrome is deliberately quiet (slate, grey ink, thin lines) so the content, the post being drafted and the two page brands, can be loud.

The site holds two worlds and a utility: Visual Novel red, Nihongo pink, and Blog indigo. A page declares its world once with `data-accent` on `<html>`, and that single attribute re-tints the accent, the focus ring, the active nav link, checkboxes, and the dark-mode ground. The homepage is the one place all three worlds appear side by side, as solid colour blocks heading the rows of a tool directory.

Density is moderate and calm: Noto Sans throughout (with Thai Looped and JP fallbacks), heavy 800-weight headings with tight tracking, 14px labels, 8px corners on controls. There are no shadows and no motion anywhere; state changes are instant colour and background swaps.

**Key Characteristics:**
- Fixed side nav plus split panes, desktop-only (1280x720 and up), no media queries.
- One structural accent set per page by `data-accent`; light and dark via `light-dark()`.
- Flat surfaces separated by 1px hairlines; tonal steps (ground, surface, elevated) instead of elevation.
- Heavy, tight headings over quiet grey labels.
- Brand colour appears as solid square blocks on the homepage, and as accent elsewhere.
- No animation, no transitions, no dependencies.

## Colors

A quiet slate-and-grey frame that takes one saturated world colour per page.

### Primary
- **Kagami Slate** (accent-slate): the default accent when a page declares no world (the homepage). Drives focus rings, primary buttons and the active nav link.
- **Visual Novel Red** (vn-red): the VN world's accent and its homepage block fill. Pages under `/visualnovel/` set `data-accent="vn"`.
- **Nihongo Pink** (nihongo-pink): the Nihongo world's accent and block fill. Pages under `/nihongo/` set `data-accent="nihongo"`.

### Secondary
- **Blog Indigo** (blog-indigo): the Blog utility's accent, lightened in dark mode. The homepage block uses the fixed light value (blog-indigo-block) in both themes so white text holds.

### Tertiary
- **Brand Ink tones** (vn-red-ink, nihongo-pink-ink, blog-indigo-ink): the same hues tuned for small text on the page ground, darker in light mode and lighter in dark. Used only for the homepage's Resume action.
- **Alarm Red** (danger-red): destructive actions only (Clear Draft).

### Neutral
- **Ground** (ground): the page background. In dark mode each world tints it with a trace of its hue (ground-vn, ground-nihongo, ground-blog); light mode stays pure white.
- **Surface** (surface): side nav, snippet rail, and preview pane.
- **Elevated** (elevated): input fill, code blocks, and the hover wash on nav links, quiet buttons and directory rows.
- **Ink** (ink): body text and headings.
- **Muted** (muted): labels, group labels, secondary text, empty directory rows.
- **Hairline** (line): every border and divider.
- **On-Brand White** (on-brand-white): text on accent buttons and brand blocks.

### Named Rules
**The One Accent Rule.** A page sets its world once, with `data-accent` on `<html>`; everything accented reads `var(--accent)`. No accent hex is hardcoded outside `style.css`.

**The Block and Ink Rule.** A brand colour fills a block (`--brand`) and carries white text only at large bold sizes. Small coloured text on the page ground uses the tuned ink tone (`--brand-ink`), never the raw block colour.

**The Tinted Night Rule.** In dark mode the ground takes a faint cast of the page's world (#130404 for VN, #130410 for Nihongo, #0a0a18 for Blog); surfaces and lines stay neutral.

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
- **Body Editor** (400, 1.05rem, 1.5): the bare full-pane post editor.
- **Label** (500, 0.875rem): field labels (muted), buttons, nav links, character counts.
- **Group Label** (700, 0.75rem, muted, sentence case): nav group names and homepage group headings.

### Named Rules
**The Heavy Name Rule.** Anything that names a page, a section or a tool is 800 weight with negative tracking; nothing else is bold except the active nav link and a live Resume action.

**The Tabular Count Rule.** Draft counts and ages use `font-variant-numeric: tabular-nums` so they align down the directory.

## Layout

The body is a two-column grid: a 232px side nav and a fluid workspace, with the viewport locked (`overflow: hidden`) and each pane scrolling on its own. Workspace modes:

- **Split** (forms): a fluid form pane plus a 420px preview pane on the right.
- **Editor split** (VN editors): a 340px snippet rail plus a fluid editor; `tools-right` swaps the rail to the right.
- **Doc / home pane** (guides and the homepage): a single scrolling column padded 3.5rem top, 4rem sides, 5rem bottom. Doc pages cap at 840px, the homepage directory at 1080px.

Panes with output pin a head and a foot (0.85rem by 1.25rem padding, hairline-separated) around a scrolling middle, so Copy and Clear are always visible. Form sections pad 1.4rem 2rem 1.6rem and stack with 1rem rhythm (0.6rem tight). Field grids use a 0.75rem gutter in 2, 3 and 2:1 columns.

The homepage directory groups rows by world with 2.25rem between groups; each row is a three-column grid (17.5rem brand block, fluid draft state, 6rem action) at least 3.75rem tall.

## Elevation & Depth

Fully flat. There is no `box-shadow` anywhere in the system. Depth comes from three tonal steps (ground, surface, elevated) and 1px hairlines; the preview pane and side nav read as separate only because they sit on surface with a border between.

### Named Rules
**The Hairline Rule.** Regions are divided by a single 1px `--line` rule, never by shadow. Form sections and directory rows are open, line-separated strips; only doc-page cards are fully outlined boxes.

**The Instant State Rule.** Hover and focus are immediate colour or background swaps; nothing transitions or animates.

## Shapes

Controls (buttons, inputs, nav links, code blocks) use gently rounded 8px corners; doc-page cards round slightly more at 10px. Homepage brand blocks are square-cornered solid fills that run the full height of their row. Borders are always 1px. The focus ring is a 2px accent outline offset 2px (inset 2px on directory rows so it stays inside the row).

## Components

### Buttons
Small, flat and outlined; never shadowed.
- **Shape:** gently rounded (8px), 6px by 12px padding, 0.875rem weight 500.
- **Primary:** accent fill, white text, accent border; hover drops opacity to 0.85.
- **Outline:** transparent with accent text and border; hover adds a 10% accent wash. Used for snippet inserts and fetches.
- **Quiet:** transparent, muted text, hairline border; hover goes to ink on elevated. Used for secondary chrome such as the theme toggle.
- **Danger:** transparent, alarm-red text and border; hover adds a 10% red wash. Clear Draft only.
- **Disabled:** 0.6 opacity, default cursor.

### Inputs / Fields
- **Style:** elevated fill, 1px hairline border, 8px radius, 0.45rem by 0.7rem padding; labels sit above in muted 0.875rem.
- **Focus:** border turns accent and fill lifts to surface; no glow.
- **Disabled:** 0.45 opacity. Checkboxes and radios are native, tinted with `accent-color`.

### Form Sections
Open strips in the form pane: heavy 0.95rem heading row, fields stacked at 1rem, hairline beneath. No card boxes in work panes.

### Navigation
- **Side nav:** surface column with a hairline right edge. The brand reads "Kagami" in ink with the world name in accent.
- **Groups:** muted 0.75rem/700 group label, then links at 0.875rem/500 muted, 8px radius.
- **States:** hover goes to ink on elevated; active is accent text at 700 on a 10% accent wash.
- The theme toggle sits at the foot as a full-width quiet button. The nav is the same on every page, injected from one script.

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
- **Do** use `--brand` only as a block fill with white large bold text, and `--brand-ink` for any small coloured text.
- **Do** tag every Thai run `lang="th"` and every Japanese run `lang="ja"`.

### Don't:
- **Don't** add box-shadows, transitions or animation; state changes are instant.
- **Don't** hardcode an accent hex outside `style.css`.
- **Don't** wrap work-pane sections in outlined or rounded cards; boxed cards belong to doc pages only.
- **Don't** set small text in a raw brand block colour on the page ground.
- **Don't** add eyebrow or kicker labels, hero metrics or identical icon-card grids.
- **Don't** add glyph or emoji icons to interface chrome (post template text is exempt; it is output, not UI).
