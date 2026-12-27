---
name: Kagami Template
description: A private toolbox that assembles house-format Facebook posts for Kagami Visual Novel and Kagami Nihongo, in Thai, for phone and desktop.
colors:
  vn-red: "#ff4141"
  vn-red-text: "light-dark(#cc3434, #ff4141)"
  vn-red-fg: "#1a0808"
  nihongo-pink: "#ff0f5f"
  nihongo-pink-text: "light-dark(#b0083e, #ff8fb3)"
  nihongo-pink-fg: "#1a0a12"
  tools-slate: "light-dark(#475569, #94a3b8)"
  tools-slate-fg: "light-dark(#ffffff, #0f172a)"
  blog-indigo: "light-dark(#4f46e5, #818cf8)"
  blog-indigo-fg: "light-dark(#ffffff, #0a0a18)"
  accent-wash: "color-mix(in srgb, var(--accent) 8%, var(--surface))"
  ground: "light-dark(#ffffff, #0c0c0f)"
  ground-vn: "light-dark(color-mix(in srgb, #ff4141 3%, #fff), #130404)"
  ground-nihongo: "light-dark(color-mix(in srgb, #ff0f5f 3%, #fff), #130410)"
  ground-blog: "light-dark(color-mix(in srgb, #4f46e5 7%, #fff), #0a0a18)"
  surface: "light-dark(#ffffff, #141418)"
  elevated: "light-dark(#fafafa, #1b1b21)"
  rail: "light-dark(#f3f3f5, #0f0f12)"
  ink: "light-dark(#333333, #ededf0)"
  muted: "light-dark(#626a76, #9ca3af)"
  line: "light-dark(#e7e7ea, #2a2a31)"
typography:
  logo:
    fontFamily: "Chillax, Noto Sans, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    letterSpacing: "-0.01em"
  page-title:
    fontFamily: "Noto Sans, Noto Sans Thai Looped, Noto Sans JP, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 800
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  section-title:
    fontFamily: "Noto Sans, Noto Sans Thai Looped, Noto Sans JP, system-ui, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 800
    lineHeight: 1.4
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Noto Sans, Noto Sans Thai Looped, Noto Sans JP, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 800
    lineHeight: 1.4
    letterSpacing: "-0.01em"
  group-label:
    fontFamily: "Noto Sans, Noto Sans Thai Looped, Noto Sans JP, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 800
    lineHeight: 1.4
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
    lineHeight: 1.4
  label:
    fontFamily: "Noto Sans, Noto Sans Thai Looped, Noto Sans JP, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  caption:
    fontFamily: "Noto Sans, Noto Sans Thai Looped, Noto Sans JP, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.4
  mono:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.85rem"
    fontWeight: 400
rounded:
  none: "0px"
  check: "4px"
  control: "8px"
  panel: "16px"
spacing:
  xs: "0.25rem"
  sm: "0.5rem"
  md: "0.75rem"
  base: "1rem"
  lg: "1.25rem"
  xl: "2rem"
  tap: "44px"
  bar: "56px"
components:
  button-primary:
    backgroundColor: "{colors.vn-red}"
    textColor: "{colors.vn-red-fg}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    height: "{spacing.tap}"
    padding: "0 1rem"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.vn-red-text}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    height: "{spacing.tap}"
    padding: "0 1rem"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    height: "{spacing.tap}"
    padding: "0 1rem"
  input:
    backgroundColor: "{colors.elevated}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    height: "{spacing.tap}"
    padding: "0.5rem 0.75rem"
  checkbox:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.check}"
    size: "1.25rem"
  row:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.row-name}"
    rounded: "{rounded.none}"
    height: "{spacing.tap}"
    padding: "0.5rem 0.6rem"
  top-bar:
    backgroundColor: "{colors.rail}"
    height: "{spacing.bar}"
  menu-panel:
    backgroundColor: "{colors.rail}"
    rounded: "{rounded.panel}"
    width: "20rem"
  nav-link:
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    height: "{spacing.tap}"
    padding: "0 0.6rem"
  nav-link-active:
    backgroundColor: "{colors.accent-wash}"
    textColor: "{colors.vn-red-text}"
  page-head:
    backgroundColor: "{colors.surface}"
    typography: "{typography.page-title}"
    padding: "1.25rem 1rem"
  pane-head:
    typography: "{typography.headline}"
    height: "{spacing.bar}"
  dir-row:
    textColor: "{colors.muted}"
    rounded: "{rounded.none}"
    height: "60px"
  dir-block:
    backgroundColor: "{colors.vn-red}"
    textColor: "{colors.vn-red-fg}"
    typography: "{typography.headline}"
    rounded: "{rounded.none}"
    width: "9.5rem"
    padding: "0 0.75rem"
  code-block:
    backgroundColor: "{colors.elevated}"
    typography: "{typography.mono}"
    rounded: "{rounded.control}"
    padding: "0.85rem 1rem"
---

# Design System: Kagami Template

## Overview

**Creative North Star: "The Quiet Workbench"**

A private tool for writing Facebook posts. The frame is quiet (white or near-black, grey text, thin lines) so the post being written is what stands out. One accent colour per page says which section you are in. It works on a phone first and spreads into three columns on a desktop.

- One accent per page, set by `data-accent`; light and dark through `light-dark()`.
- Phone: one scrolling column under a top bar. Desktop: a fixed menu and three panes that scroll on their own.
- Flat surfaces, 1px lines, no boxes in boxes. Only the phone menu floats and has a shadow.
- Extra bold headings, regular body text, all in Noto Sans. The interface is in Thai.
- No animation, no framework, no build step.

## Colors

| Page | `data-accent` | `--accent` | `--accent-fg` (on a fill) | `--accent-text` (light / dark) | Ground (light / dark) |
|---|---|---|---|---|---|
| Visual Novel | `vn` | #ff4141 | #1a0808 | #cc3434 / #ff4141 | red 3% on white / #130404 |
| Nihongo | `nihongo` | #ff0f5f | #1a0a12 | #b0083e / #ff8fb3 | pink 3% on white / #130410 |
| Tools (home) | none | #475569 / #94a3b8 | #ffffff / #0f172a | same as accent | #ffffff / #0c0c0f |
| Blog, guides, about | `blog` | #4f46e5 / #818cf8 | #ffffff / #0a0a18 | same as accent | indigo 7% on white / #0a0a18 |

- **`--accent`**: filled buttons, borders of outline buttons and focused fields, focus rings, ticked checkboxes, caret.
- **`--accent-text`**: section name in the logo, active link, outline button labels, inline links, "เขียนต่อ".
- **`--wash`**: 8% accent over surface. Active link, hover, pressed row, a home row with a draft. 8% is the most the red text shade takes and still clears 4.5:1.
- **Neutrals**: surface for side panes, ground for the writing pane, elevated for fields and code, rail for the menu, ink for text, muted for labels, line for every border.
- In dark mode Nihongo text uses a lighter pink (#ff8fb3), as kagamix.com does, because the bright pink vibrates on near-black. The fill stays #ff0f5f.

Every text and background pair clears 4.5:1 in both themes.

**The One Accent Rule.** Each page has one accent, and it tells you where you are: red for Visual Novel, pink for Nihongo, slate for Tools (the home page), indigo for Blog and guides. Set it with `data-accent` on `<html>` and read `var(--accent)`. The home page is the one exception: its tool rows open on a block in each section's colour.

**The Fixed Brand Rule.** Never change #FF4141 or #FF0F5F: no darkening, no mixing, no hover shade. If contrast fails, change the text on top or the wash behind.

**The Dark on Bright Rule.** Text and icons on red or pink are dark (`--accent-fg`), never white. Red or pink text on a light page uses the darker shade (`--accent-text`: #CC3434, #B0083E).

**The Tinted Night Rule.** Dark mode is near-black tinted towards the accent (#130404 VN, #130410 Nihongo, #0a0a18 Blog). The home page is a neutral #0c0c0f.

## Typography

Noto Sans for Latin, Noto Sans Thai Looped for Thai and Noto Sans JP for Japanese, self-hosted as variable fonts (400 to 800) in `assets/fonts/`. Noto Sans JP is sliced by `unicode-range`, so a page downloads only the slices it uses. Chillax (600) sets the logo.

- **logo** (600, 1.125rem, -0.01em): The "Kagami + section" wordmark only. Chillax.
- **page-title** (800, 1.5rem, 1.3, -0.02em): The h1 on every page: 1.5rem on phones, 1.2rem in an editor's one-line desktop header, 2rem on the home and guide pages from 768px.
- **section-title** (800, 1.2rem, 1.4, -0.01em): Guide page sections.
- **headline** (800, 1rem, 1.4, -0.01em): Pane heads, form sections, nav sections, home groups and home name blocks (1.2rem from 768px).
- **group-label** (800, 0.8125rem, 1.4, -0.01em): Muted labels over a group of rows.
- **body** (400, 1rem, 1.5): Reading text and fields.
- **body-editor** (400, 1.05rem, 1.7): The post being written.
- **row-name** (700, 0.875rem, 1.4): The Thai name on a template or snippet row.
- **label** (400, 0.875rem, 1.5): Field labels, nav links, counts. Buttons use 500, the filled one 700.
- **caption** (400, 0.8125rem, 1.4): The English name under a row, status lines, draft ages.
- **mono** (400, 0.85rem): Commands on the publish guide.

Counts and ages use `font-variant-numeric: tabular-nums`.

**The Extra Bold Heading Rule.** Every heading is 800 and body text is 400. In between, 700 marks row names, the active link and the main button.

**The Logo Rule.** Chillax is for the wordmark in the top bar and nothing else.

## Layout

| Width | Menu | Editors | Scrolling |
|---|---|---|---|
| Phone (base) | 56px top bar, menu button opens a floating panel | One column: inputs, writing, output and tools | The page |
| 768px and up | Same | Two columns: inputs (20rem) on the left; writing, then output and tools, on the right | The page |
| 1280px and up | 216px fixed rail | Three columns | Each pane on its own |

- **Page head**: h1 and one sentence, on surface, line below. On desktop it is one 56px line, level with the logo row.
- **VN editors** (`.editor-3col`): templates 280px, draft fluid, VNDB and snippets 320px.
- **Generators and Blog** (`.gen-3col`): fields 340px in post order, long text fluid, preview 380px.
- **Home and guides**: one column, 1080px and 45rem at most.
- The writing pane sits on the tinted ground and the others on surface, so they separate by tone as well as by line.
- Pane feet stick to the bottom of the screen while their pane is in view, so Copy is always in reach. On phones the two buttons share the width.
- On phones the writing field grows with its text (`field-sizing: content`).

**The Phone First Rule.** Base styles are the phone layout. `min-width` queries at 768px and 1280px widen it; never write a `max-width` query.

**The Title and One Sentence Rule.** Every page starts with an h1 and at most one short, factual sentence.

**The 44px Rule.** Anything tappable is at least 44px tall, at every width. Links inside a sentence are the only exception.

## Elevation & Depth

Flat. Depth comes from tone (ground, surface, elevated, rail) and 1px lines. State changes are instant.

**The Hairline Rule.** Sections are separated by one 1px `--line` rule. No box goes inside another box.

**The Float Only Rule.** Only something that floats gets a shadow. Today that is the phone menu.

## Shapes

**The Two Corner Rule.** 16px on large floating panels, 8px on buttons, fields and code blocks. Full-width rows and panes are square; the checkbox is 4px.

Focus is a 2px accent outline, offset 2px, or inset 2px on full-width rows.

## Icons

**The Tabler Rule.** Icons are Tabler outline SVGs in `assets/icons/`, painted with a CSS mask. No emoji, no drawn-in-CSS arrows, no other set. Menu and list items stay plain text with nothing in front of them.

In use: `menu-2` (menu button), `chevron-down` (menu sections; `chevron-down-muted` is the same file with a fixed grey stroke, for select fields), `check` (checkbox), `calendar` (date field). To add one, copy it from `@tabler/icons` `outline/`. Buttons carry text only.

## Wording

**The Thai First Rule.** The interface is in Thai. The menu is the exception: its labels and the Light / Dark / Auto switch are in English, as are the matching tool names on the home page. The Nihongo tools keep their Thai names. Names (VNDB, Steam) and small secondary labels can stay in English.

- Rows show the Thai name over the English one, because the English word is what lands in the post.
- Errors from `api/` are shown as they are, so they are written in Thai too.
- Post template text is output and follows the house format, not this guide.

## Components

### Buttons
44px tall, 8px corners, 0.875rem, never shadowed.
- **Primary** (`.btn`): accent fill, `--accent-fg` text at 700. Hover changes only the border, to ink. Copy, Fill Draft, Download.
- **Outline** (`.btn-outline`): accent border and text; wash on hover. Lookups.
- **Quiet** (`.btn-quiet`): thin line, ink text. Clear Draft (which asks first), Paste, Copy command.

### Fields
44px tall, elevated fill, thin border, 8px corners, muted label above. Focus turns the border accent and doubles it. Selects use the Tabler chevron and dates the Tabler calendar. The checkbox is drawn in CSS so its tick can be dark on red and pink. JLPT exam fields stay hidden until their box is ticked.

### Rows
Templates (`.tpl`), snippets, search results and recent games (`.pick`): plain text, Thai name at 700 over a muted English name, a line between rows, at least 44px. Snippets sit in two columns. A template's full text is in its tooltip.

### Menu
Three `<details>` sections (Visual Novel, Nihongo, Blog), open on load, and a Light / Dark / Auto switch, all in English apart from the Nihongo tool names. Plain text, no swatches or icons in front. The active link is `--accent-text` at 700 on the wash. Below 1280px the panel is a native popover (Escape and tapping outside close it) with 16px corners and the site's only shadow; from 1280px the same panel is laid out in the rail.

### Home directory
One link per tool, grouped by section with a line between rows: name block, draft state, action. Each group sets its own `data-accent`, so the name sits on a solid square block in that section's colour: dark text on the red and pink, white on indigo (#4f46e5 in both themes). The block is 9.5rem wide on phones and 15rem from 768px. A row with a draft gets that section's wash, its age and first line, and "เขียนต่อ" in accent text; in its last day it also shows the time left. Other rows say "ไม่มีร่าง" and "เปิด".

### Guide page
Sections separated by a line, 800-weight headings, commands in 8px code blocks with a quiet copy button under them. No cards.

## Do's and Don'ts

### Do:
- **Do** set a page's accent with `data-accent` on `<html>` and use `--accent`, `--accent-fg` and `--accent-text` for fills, text on fills, and coloured text.
- **Do** start every page with an h1 and one factual sentence.
- **Do** write the phone layout first and check 375px, 900px and 1280px.
- **Do** keep actions pinned in a pane foot so they stay in reach.
- **Do** list templates and snippets as plain-text rows, Thai name over English, with a thin line between.
- **Do** set `lang="th"` on `<html>` and tag Japanese runs `lang="ja"` and English runs `lang="en"`.
- **Do** leave out a section that has nothing to show, or say so plainly ("ไม่มีร่าง").

### Don't:
- **Don't** change the brand red or pink, or put white on them.
- **Don't** show a second section's colour anywhere but the home page's blocks, or use a separate red for destructive buttons; next to the red accent it can't be told apart.
- **Don't** put a box inside a box, or wrap page sections in cards.
- **Don't** add shadows to anything that doesn't float, or any animation.
- **Don't** use emoji or glyphs as icons (post template text is exempt: it is output, not interface).
- **Don't** add startup-style heroes, big statistic tiles, grids of identical icon cards, or gradient text.
- **Don't** hardcode an accent hex outside `style.css`.
