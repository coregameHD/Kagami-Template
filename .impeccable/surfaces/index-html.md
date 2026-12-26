---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# Homepage (index.html)

Scope: the site homepage only. Mode: Operate. The site's world (sidebar shell, Noto Sans, light/dark tokens, VN red / Nihongo pink / Blog indigo) stays as it is.

Audience and job: the one site owner opening the toolbox. Get back into an open draft in one click, or open a tool. Drafts come from each tool's existing autosave (`draft:<path>` in localStorage, 3-day expiry). No motion, no dependencies, desktop only.

## Direction contract

THESIS: The homepage is a directory of the nine tools with each tool's draft state shown right on its row. It refuses the duplicate link list and the hero-plus-card-grid.

OWN-WORLD: The site's neutral frame; each row opens with a solid block in its brand color (VN #ff4141, Nihongo #ff0f5f, Blog indigo) holding the tool name in white 800 weight. Hairline row dividers, no cards, no radii on the blocks.

STORY: The owner sees at a glance which tools have open drafts, how old they are and what they're about, and clicks Resume; otherwise clicks a row to open a fresh tool.

FIRST VIEWPORT: Sidebar left. Main: page title "Kagami Template" with a one-line draft count, then three groups (VN, Nihongo, Blog), rows 280px color block | draft age + first line | action. A row with a draft carries a brand-tinted band across its state and action columns, full-ink first line and a louder "Resume"; in its last day it also shows time left before the 3-day expiry. Empty rows stay flat and muted with "Open". The whole row is the link. Adaptation: the sketch's "→" is dropped, because PRODUCT.md bans hand-drawn SVG and the craft floor bans glyphs standing in for icons.

FORM: structure 7 of 7 on the grounded list, dealt by the roll (directory with state). seed:c100abb4438615ef

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
