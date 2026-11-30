# Wikipedia "Goose" article — measured styles

Reference values for building `wiki-goose.html` / `css/wiki-goose.css`.
Measured with DevTools (computed styles) on https://en.wikipedia.org/wiki/Goose,
Vector 2022 skin, light theme, 1280 × 800 viewport, 2026-11-24.
px values are what the browser computed; rem = px ÷ 16.

## Colors

| Role | Value | Wikipedia's own variable name |
| --- | --- | --- |
| Body text | `#202122` | `--color-base` |
| Headings (h1, h2, h3) | `#101418` | `--color-emphasized` |
| Secondary text | `#54595d` | `--color-subtle` |
| Link | `#36c` (`#3366cc`) | `--color-link` |
| Visited link | `#6a60b0` | `--color-link--visited` |
| Red link (page doesn't exist) | `#bf3c2c` | `--color-link-red` |
| Main borders (h2 line, infobox, footer, title line) | `#a2a9b1` | `--border-color-base` |
| Lighter borders | `#c8ccd1` | `--border-color-subtle` |
| Infobox / figure background, search button | `#f8f9fa` | `--background-color-neutral-subtle` |
| Page background (content area) | `#ffffff` | — |
| Infobox header rows ("Goose", "Scientific classification") | `rgb(235, 235, 210)` = `#ebebd2` | — (animal taxobox color) |
| Search input border | `#72777d` | — |
| Search button text | `#404244` | — |

Links have **no underline** (`text-decoration: none`); underline appears on hover.

## Fonts

| Element | Family | Size | Weight | Line height |
| --- | --- | --- | --- | --- |
| Body / paragraphs | `sans-serif` (system default) | 16px = 1rem | 400 | 26px (1.625) |
| h1 (page title) | `"Linux Libertine", Georgia, Times, "Source Serif 4", serif` | 28.8px = 1.8rem | 400 | 39.6px (1.375) |
| h2 (section) | same serif stack | 24px = 1.5rem | 400 | 33px (1.375) |
| h3 (sub-section) | `sans-serif` | 19.2px = 1.2rem | **700** | 30.72px (1.6) |
| "From Wikipedia, the free encyclopedia" | sans-serif | 14px = 0.875rem | 400 | — |
| Hatnote ("Goose" redirects here…) | sans-serif, *italic* | 16px | 400 | 26px |
| Article / Talk / Read tabs | sans-serif | 14px = 0.875rem | 400 | — |
| Table of contents | sans-serif | 14px = 0.875rem | 400 (active item 700) | — |
| "Contents" label | sans-serif | 14px | 700 | — |
| Infobox header cells | sans-serif | 16px | 700, centered | 24px |
| Infobox data cells | sans-serif | 14.08px = 0.88rem | 400 | 24px |
| Figure captions | sans-serif | 14.14px ≈ 0.88rem | 400 | 19.8px (1.4) |
| Footnote markers `[1]` (`<sup>`) | — | 12.8px = 0.8rem | — | `vertical-align: super` |
| Footer links | sans-serif | 12px = 0.75rem | 400 | 16.8px |

Note: Wikipedia headings are **not bold** (400) — the serif does the work. Only h3 is bold sans-serif.

## Layout (at 1280px wide)

```
┌──────────────────────────────────────────────────────────────┐
│ header  66px high · padding 8px 44px                         │
│ [≡] [logo 140×38]  [ search input ~404×32 ][Search]   links  │
├──────────────┬───────────────────────────────────────────────┤
│ TOC column   │ h1 "Goose"                     (title row 40px)│
│ 208px wide   │ ───────────── 1px #a2a9b1 line ─────────────── │
│ (list 176px) │ Article  Talk              Read  View source…  │  ← tabs row 32–33px
│              │ From Wikipedia, the free encyclopedia          │
│ Contents     │ *hatnote, italic, indented 25.6px*             │
│ (Top)        │ Paragraph text……………………  ┌─────────────────┐  │
│ Etymology    │ ……………………………………………………  │ infobox 266px   │  │
│ …            │ ……………………………………………………  │ float: right    │  │
│              │                            └─────────────────┘  │
│              │ content column: 737px wide                     │
└──────────────┴───────────────────────────────────────────────┘
```

| Part | Values |
| --- | --- |
| Page container | `max-width: 1596px`, side padding 44px at this width |
| Gap TOC → content | content starts at x = 264px (TOC column 208px + ~24px gap, from 32px) |
| Content column | 737px wide |
| Title line | 1px `#a2a9b1` line under the h1 row (drawn by `::after`, height 1px) |
| Selected tab ("Article", "Read") | 2px `#202122` underline (an `::after`, height 2px); unselected tabs are link-blue |
| h2 wrapper | `border-bottom: 1px solid #a2a9b1`, padding `12px 0 4px`, margin `6px 0`; h2 itself `margin-bottom: 6px` |
| Paragraph | `margin: 8px 0 16px` (0.5rem 0 1rem) |
| Bullet lists | `list-style: disc`, `margin-left: 25.6px` (1.6em), `li` margin-bottom 1.6px (0.1em) |

## Infobox

| Property | Value |
| --- | --- |
| Width | ~266px (on Wikipedia: `22em` of the 0.88rem font) |
| Float / margin | `float: right; margin: 8px 0 8px 16px` |
| Border | `1px solid #a2a9b1` |
| Background | `#f8f9fa` |
| Cell spacing | `border-spacing: 3px`, padding 3.2px around, cells padding 1px |
| Header rows | bg `#ebebd2`, bold, centered |
| Image | full infobox width (250px), caption centered underneath, then a second header row ("Scientific classification") and two-column label: value rows (Kingdom, Phylum, Class, Order, Superfamily, Family) |

## Figures (thumbnails in the text)

| Property | Value |
| --- | --- |
| Float / margin | `float: right; margin: 8px 0 20.8px 22.4px` |
| Background | `#f8f9fa` |
| Caption | 0.88rem, padding `0 6px 6px` |

## Header / search

| Part | Value |
| --- | --- |
| Search input | 32px high, `1px solid #72777d`, radius `2px 0 0 2px`, padding `4px 8px 4px 32px` (left room for a magnifier icon) |
| Search button | joined to the input: radius `0 2px 2px 0`, same border, bg `#f8f9fa`, bold 14px, padding `1px 11px` |

## Footer

`border-top: 1px solid #a2a9b1`, padding `12px 0`, links 12px, link-blue.

## Things to leave out / replace

- The puzzle-globe logo and "Wikipedia" wordmark (trademarks) → own name and a generic icon, same rule as the octocat on the 404.
- The right-hand "Appearance" column (text size, width, color) — not needed, and the frame takes some width.
- Language menu, edit/history tabs and user links can be plain non-working text or `#` links (or dead-end links in the maze).

## Fit inside the maze frame

The frame window is about **1240px** wide on a 1280px screen (1.25rem frame each side).
Wikipedia's layout at 1280px uses ~1177px plus 44px side padding → reduce the side padding
to ~24px and it fits. Below roughly 1000px Wikipedia itself hides the TOC column;
a media query that does the same keeps nothing from overflowing.
