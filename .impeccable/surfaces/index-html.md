---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# Homepage (index.html)

Scope: the site homepage only. Mode: Operate. The page belongs to Tools, so its frame is slate, and its rows carry each section's colour.

Audience and job: the one site owner opening the toolbox. Get back into an open draft in one click, or open a tool. Drafts come from each tool's existing autosave (`draft:<path>` in localStorage, 3-day expiry). No motion, no dependencies, phone first.

## Direction contract

THESIS: The homepage is a directory of the nine tools with each tool's draft state shown right on its row. It refuses the duplicate link list and the hero-plus-card-grid.

OWN-WORLD: The site's neutral frame; each row opens with a solid block in its section colour (VN #ff4141, Nihongo #ff0f5f, Blog #4f46e5) holding the tool name at 800, dark on red and pink, white on indigo. Hairline row dividers, no cards, no radii on the blocks. The owner asked to keep these blocks as the exception to one accent per page.

STORY: The owner sees at a glance which tools have open drafts, how old they are and what they're about, and clicks Resume; otherwise clicks a row to open a fresh tool.

FIRST VIEWPORT: Phone: top bar, page title "Kagami Template" with a one-line draft count in Thai, then three groups (Visual Novel, Nihongo, Blog); each row has the 9.5rem name block, then its draft state, action on the right. From 768px: name block 15rem | draft age + first line | action. A row with a draft carries its section's wash, a full-ink first line and "เขียนต่อ" in accent text; in its last day it also shows time left before the 3-day expiry. Empty rows stay flat and say "ไม่มีร่าง" and "เปิด". The whole row is the link.

FORM: structure 7 of 7 on the grounded list, dealt by the roll (directory with state). seed:c100abb4438615ef

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
