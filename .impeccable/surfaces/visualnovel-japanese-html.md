---
version: 1
slug: "visualnovel-japanese-html"
primary_target: "visualnovel/japanese.html"
related_targets: ["visualnovel/english.html","visualnovel/media.html","nihongo/index.html","nihongo/katakana.html","nihongo/yojijukugo.html","nihongo/idioms.html","blog/index.html"]
---

# Editor pages (VN, Nihongo, Blog generators)

Scope: the 8 editor pages: visualnovel/{japanese,english,media}, nihongo/{index,katakana,yojijukugo,idioms}, blog/index. Mode: Operate. The site's world stays as it is (DESIGN.md). Phone first; three columns from 1280px.

Audience and job: the site owner drafting a post. Pain points named: the VN snippet rail is hard to scan, and the generator forms are spread out in an order that doesn't match the post. Template output must stay byte-exact; it is verified against a pre-change baseline of every data-snippet value and every generator preview.

## Direction contract

THESIS: Every editor is three panes with one job each, stacked on a phone and side by side on a desktop: inputs, the text being written, output and tools. It refuses today's two-pane split where templates, snippets and lookups share one long scrolling rail.

OWN-WORLD: The site's neutral frame and page accent. Column surfaces alternate (outer columns on --surface, the writing column on the tinted --bg), hairline dividers, pinned pane heads and foots, 800-weight pane titles. Templates and snippets are plain-text rows (Thai name over the English one), with no chips, icons or badges.

STORY: VN: scan templates by name and first line, click to insert, write in the middle, add a headline, link or date from the right, Copy. Generators: fill the left column top to bottom in the order the post reads, write the long text in the middle, check the preview and Copy on the right.

FIRST VIEWPORT: Every editor opens on its page title and one sentence. Phone: one column in the order below, with Clear and Copy stuck to the bottom of the screen while their pane is in view. 768px: inputs left, the rest right. Desktop: VN: left 280px Templates (grouped list, full text on hover), middle Post Draft (head with char count, bare textarea, foot with Clear/Copy), right 320px VNDB Lookup (ja/en pages) then snippets (headline, link and other rows, one click each). Generators: left 340px fields in post order (word fields, properties, game title last), middle the long text (description; yojijukugo adds meaning above), right 380px Preview with Clear/Copy pinned. Blog: left post metadata, middle Body (Markdown) with Paste, right Preview with Download.

FORM: structure 5 of 7 on the grounded list, dealt by the roll (three columns). seed:9d444147bcd17d7c

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
