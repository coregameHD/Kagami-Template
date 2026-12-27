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

<!-- impeccable:design-map -->
Name: Kagami Template
Colors: Visual Novel red #ff4141 (text on light #cc3434); Nihongo pink #ff0f5f (text on light #b0083e); Tools slate #475569; Blog indigo #4f46e5; ink #333333 on white or near-white. Dark mode: near-black tinted towards the accent.
Fonts: Noto Sans, Noto Sans Thai Looped, Noto Sans JP (everything); Chillax (logo only). Self-hosted, see assets/fonts.css
Radius: panel 16px, control 8px, check 4px, rows and panes 0
Breakpoints: phone base, 768px, 1280px (min-width only)
North Star: "The Quiet Workbench"
Rules:
- The One Accent Rule. Each page has one accent, and it tells you where you are: red for Visual Novel, pink for Nihongo, slate for Tools (the home page), indigo for Blog and guides. Set it with `data-accent` on `<html>` and read `var(--accent)`. The home page is the one exception: its tool rows open on a block in each section's colour.
- The Fixed Brand Rule. Never change #FF4141 or #FF0F5F: no darkening, no mixing, no hover shade. If contrast fails, change the text on top or the wash behind.
- The Dark on Bright Rule. Text and icons on red or pink are dark (`--accent-fg`), never white. Red or pink text on a light page uses the darker shade (`--accent-text`: #CC3434, #B0083E).
- The Tinted Night Rule. Dark mode is near-black tinted towards the accent (#130404 VN, #130410 Nihongo, #0a0a18 Blog). The home page is a neutral #0c0c0f.
- The Extra Bold Heading Rule. Every heading is 800 and body text is 400. In between, 700 marks row names, the active link and the main button.
- The Logo Rule. Chillax is for the wordmark in the top bar and nothing else.
- The Phone First Rule. Base styles are the phone layout. `min-width` queries at 768px and 1280px widen it; never write a `max-width` query.
- The Title and One Sentence Rule. Every page starts with an h1 and at most one short, factual sentence.
- The 44px Rule. Anything tappable is at least 44px tall, at every width. Links inside a sentence are the only exception.
- The Hairline Rule. Sections are separated by one 1px `--line` rule. No box goes inside another box.
- The Float Only Rule. Only something that floats gets a shadow. Today that is the phone menu.
- The Two Corner Rule. 16px on large floating panels, 8px on buttons, fields and code blocks. Full-width rows and panes are square; the checkbox is 4px.
- The Tabler Rule. Icons are Tabler outline SVGs in `assets/icons/`, painted with a CSS mask. No emoji, no drawn-in-CSS arrows, no other set. Menu and list items stay plain text with nothing in front of them.
- The Thai First Rule. The interface is in Thai. The menu is the exception: its labels and the Light / Dark / Auto switch are in English, as are the matching tool names on the home page. The Nihongo tools keep their Thai names. Names (VNDB, Steam) and small secondary labels can stay in English.
Don't:
- Don't change the brand red or pink, or put white on them.
- Don't show a second section's colour anywhere but the home page's blocks, or use a separate red for destructive buttons; next to the red accent it can't be told apart.
- Don't put a box inside a box, or wrap page sections in cards.
- Don't add shadows to anything that doesn't float, or any animation.
- Don't use emoji or glyphs as icons (post template text is exempt: it is output, not interface).
- Don't add startup-style heroes, big statistic tiles, grids of identical icon cards, or gradient text.
- Don't hardcode an accent hex outside `style.css`.
Full: .impeccable/design-full.md (read a section when you need its detail)
