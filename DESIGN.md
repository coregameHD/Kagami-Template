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

<!-- impeccable:design-map -->
Name: Kagami Template
Colors: primary: accent-slate light-dark(#475569, #94a3b8); secondary: blog-indigo light-dark(#4f46e5, #818cf8); tertiary: vn-red-ink light-dark(#d42626, #ff4141); neutral: on-brand-white #ffffff (+17 more in the sidecar)
Fonts: Noto Sans (display, title-block, headline, body, body-editor, row-name, label, caption, group-label); ui-monospace (mono)
Spacing: hair 2px, xs 0.25rem, sm 0.5rem, md 0.75rem, base 1rem, lg 1.25rem, xl 2rem, page-y 3.5rem, page-x 4rem
Radius: none 0px, md 8px, lg 10px
North Star: "The Quiet Workbench"
Rules:
- The One Accent Rule. A page sets its world once, with `data-accent` on `<html>`; everything accented reads `var(--accent)`.
- The Block and Ink Rule. A brand colour fills a block (`--brand`) and carries white text only at large bold sizes.
- The Tinted Night Rule. In dark mode the ground takes a faint cast of the page's world (#130404 for VN, #130410 for Nihongo, #0a0a18 for Blog); surfaces and lines stay neutral.
- The Alternating Column Rule. In an editor the writing column sits on the world-tinted ground and the side columns sit on neutral surface, so the columns separate by tone in both themes.
- The Deep Fill Rule. A filled button never uses the raw accent behind white text; it uses accent-fill.
- The Heavy Name Rule. Anything that names a page, a section or a tool is 800 weight with negative tracking; nothing else is bold except the active nav link and a live Resume action.
- The Tabular Count Rule. Draft counts and ages use `font-variant-numeric: tabular-nums` so they align down the directory.
- The Hairline Rule. Regions are divided by a single 1px `--line` rule, never by shadow.
- (+1 more)
Don't:
- Don't add box-shadows, transitions or animation; state changes are instant.
- Don't hardcode an accent hex outside `style.css`.
- Don't wrap work-pane sections in outlined or rounded cards; boxed cards belong to doc pages only.
- Don't put white text on the raw accent; filled buttons use the deep accent fill.
- Don't set small text in a raw brand block colour on the page ground.
- Don't add eyebrow or kicker labels, hero metrics or identical icon-card grids.
- Don't add glyph or emoji icons to interface chrome (post template text is exempt; it is output, not UI).
Full: .impeccable/design-full.md (read a section when you need its detail)
