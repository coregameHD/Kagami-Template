# Product

## Users

One user: the site owner (coregamehd), admin of two Thai-language Facebook pages — Kagami Visual Novel and Kagami Nihongo. Works on a phone and on a desktop, where the long drafting sessions happen. Every page has to work at 375px wide.

## Product Purpose

A private post-generator toolbox. Each page is a form or snippet editor that assembles a Facebook post in a fixed house format; the output text is copied to the clipboard and pasted into Facebook. Success = fewer keystrokes per post and byte-exact template output.

## Brand Personality

Playful and otaku-sincere voice, strict system underneath. One accent per page over a quiet neutral frame: VN red (#ff4141), Nihongo pink (#ff0f5f), Tools slate (#475569), Blog indigo (#4f46e5). The home page shows all of them, one block per tool. The interface is in Thai with an English menu. Quiet chrome, loud content.

## Anti-references

- Generic startup-style pages: big statistic tiles, grids of identical icon cards, eyebrow labels.
- Gradient text, decorative shadows, flashy animation.
- Empty sections. If there's nothing to show, leave it out or say so plainly.
- Ad-stuffed, autoplaying, neon-on-black anime-site chaos.
- Sterile corporate polish.

## Design Principles

1. **Template text is sacred.** Generated post output must stay byte-exact; trailing spaces are significant. UI may change freely, output never.
2. **One accent, structural.** `data-accent` on `<html>` sets the page's accent, and only the home page shows more than one; no hardcoded accent hex outside style.css. The brand red and pink never change.
3. **Phone first, then widen.** One column on a phone, split panes with a persistent menu on a desktop. Actions stay in reach at every width.
4. **No dependencies, no motion.** Plain HTML/CSS/vanilla JS with self-hosted fonts and Tabler outline icons; no animation, no hand-drawn SVG, no emoji in the interface.
5. **Thai interface, tagged language.** Pages are `lang="th"`; Japanese runs are `lang="ja"` and English runs `lang="en"`. The menu, names and a few small labels are in English.

## Accessibility & Inclusion

Single known user, but keep the floor: body text ≥4.5:1 contrast in both themes, tap targets at least 44px tall, visible focus states, native form controls. No motion anywhere, so reduced-motion is satisfied by construction.
