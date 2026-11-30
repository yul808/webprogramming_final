# Web Programming SoSe 26 — Course Playbook

Oct 9, 2026 · Yul

## How to use this playbook

Everything taught in the course, condensed into rules you can check your code against. Sources: the syllabus, the slides for weeks 1–3, and every HTML file in the course repo (github.com/cqx931/webProgramming: week1–week6 pages, exercises, solutions, templates, demos).

Each section ends with **Do in the project** lines — the concrete habits to show in your final website. Section 14 lists the gotchas found in the course code itself, and section 15 is the final checklist mapped to the grading criteria.

## 1. Course compass

The final project is 60% of the grade: a multi-page website (solo or pair) in a GitHub repo plus a documentation file. The syllabus deadline is 15 September, midnight.

| Part | Weight | What it needs |
| --- | --- | --- |
| Participation | 10% | Attend, engage in class |
| Assignments | 30% | 6 tasks, full points for completion |
| Intermediate presentation | 15% | Abstract, design mockups, libraries needed, references, task split (pairs) |
| GitHub repo + documentation | 45% | All site files + a doc file summarising the creation process |

The website is graded on four criteria: **Technical complexity**, **Design & creativity**, **Responsive design & usability**, **Documentation**.

AI policy: keep AI use minimal; in the project, state clearly how and where AI was used. Don't let AI write whole documentation sections — grammar and clarity polishing is allowed.

Recommended references: web.dev, The Coder Coder (YouTube), the *HTML & CSS* book (htmlandcssbook.com), W3Schools, MDN.

**Do in the project:** keep an AI-use log as you go (file, feature, what AI did) so the documentation section writes itself.

## 2. Workflow and tooling

The course workflow runs concept → wireframe (Figma) → visual design → implementation → user testing → deployment.

- **Separation of concerns:** Content → HTML (structure) → CSS (presentation) → JS (behaviour).
- **Editor:** VS Code with the Live Preview extension (local server; needed for `fetch()` of local JSON and root-relative URLs).
- **Emmet shortcuts:** `!` + Tab = HTML5 boilerplate; `lorem` / `lorem10` / `lorem100` + Tab = placeholder text.
- **Browser:** Firefox recommended; Chromium fine; Safari/Edge less ideal for dev work.
- **DevTools:** right-click → Inspect to study how sites are built; Console (F12) for `console.log()` debugging.
- **Prototyping:** CodePen for quick experiments (used for the button and JS exercises).
- **Hosting:** GitHub repo → GitHub Pages; the homepage links to each assignment folder.
- **Learning games:** Flexbox Froggy, CSS Grid Garden.

**Do in the project:** commit often with meaningful messages — the commit history doubles as process evidence for the documentation.

## 3. HTML essentials

Every page starts with `<!DOCTYPE html>`, then `<html lang="en">` holding a `<head>` (metadata) and a `<body>` (visible content).

**Head checklist**

- `<meta charset="UTF-8">` and `<meta name="viewport" content="width=device-width, initial-scale=1.0">`
- `<title>` — the browser-tab text, unique per page
- `<meta name="description">`, `keywords`, `author` — basic on-page SEO, as used on the course pages
- `<link href="styles.css" rel="stylesheet">`, scripts, and `<link rel="icon" href="favicon.ico">`

**Content elements**

- Anatomy: element = opening tag + attributes (`name="value"`) + content + closing tag. Global attributes: `id`, `class`, `style`.
- Headings `h1`–`h6` express hierarchy (one `h1` per page); `p` for paragraphs; `hr` separates sections.
- Whitespace collapses: multiple spaces or line breaks show as one space. Use `<br>` only for poems or addresses.
- `b`/`i` are purely visual; `strong`/`em` carry meaning; `blockquote` for quotes.
- Links: `href` absolute or relative; `target="_blank"` for new tab (add `rel="noreferrer"`); `mailto:`; anchor links `#id` to jump within a page.
- Images: `src`, `alt` (always — accessibility), `title` (tooltip), `width`/`height`.
- `<audio controls>` / `<video controls>` with `<source src type>`; `<iframe>` for embeds (YouTube, maps) with a `title`.
- Lists `ul` / `ol` / `li`, nestable — also the base pattern for navigation menus.
- Tables: `table` > `thead`/`tbody` > `tr` > `th`/`td`; only for tabular data, never for layout.
- Forms: `form`, `input` (text, email, password, radio…), `textarea`, `select`/`option`, `button type="submit"`.
- Grouping: block elements (`div`, `p`, `h1`, `ul`) start on a new line; inline ones (`span`, `a`, `img`) flow in text.
- Semantic tags over divs: `header`, `nav`, `main`, `article`, `section`, `aside`, `footer`.
- Comments `<!-- -->`; entities `&lt;` `&gt;` `&amp;` `&quot;` for reserved characters.

**Do in the project:** semantic skeleton on every page (`header` / `nav` / `main` / `footer`), real `alt` text, unique `title` + `description` per page.

## 4. URLs and file structure

On a GitHub Pages project repo, use relative URLs for everything inside your site — root-relative ones point at the user domain, not your repo.

| Type | Example | Use for |
| --- | --- | --- |
| Absolute | `https://cqx931.github.io/webProgramming/` | External sites |
| Relative, same folder | `index.html` or `./index.html` | Pages next to each other |
| Relative, parent | `../index.html` | One folder up |
| Relative, sibling folder | `../images/devices.jpg` | Up, then into another folder |
| Root-relative | `/about.html` | Site-wide links — only on a server, and on a project repo it resolves to `username.github.io/about.html` |

- Root-relative URLs fail when a file is opened directly (`file://`).
- Moving files breaks relative links — re-check every link after reorganising.
- Organise by type: `css/`, `js/`, `images/`, `fonts/`, `media/`, one folder per section; shared `styles.css` linked from every page.

**Do in the project:** a consistent folder tree, documented in the README; click-test every link on the live GitHub Pages URL, not just locally.

## 5. CSS foundations

A rule = selector + declarations (`property: value;`); prefer one external stylesheet shared by all pages.

**Three ways to add CSS**

- External `<link>` — same style across pages, less repetition, faster loading (cached). The default.
- Internal `<style>` in the head — styles for a single page only.
- Inline `style=""` — one element; hardest to override and maintain, so use sparingly.

**Selectors**

| Selector | Example | Matches |
| --- | --- | --- |
| Universal | `* {}` | All elements |
| Type | `h1, h2 {}` | Element types (comma = group) |
| Class | `.note`, `p.note` | `class="note"` (reusable) |
| ID | `#intro`, `div#intro` | One unique element |
| Child | `li > a` | Direct children only |
| Descendant | `li a` | Any depth inside |
| Adjacent sibling | `h1 + p` | The next sibling |
| General sibling | `h1 ~ p` | All following siblings |
| Attribute | `[data-type="primary"]`, `a[href^="https"]`, `[class*="example"]` | By attribute value (exact, starts with, contains) |
| Structural pseudo-class | `:first-child`, `:last-child`, `:nth-child(2)`, `:nth-child(3n+1)` | Position among siblings |
| Combined | `ul#combined li:first-child` | All conditions at once |

**Cascade**

- Specificity order: inline style → `#id` → `.class` / attribute / pseudo-class → type.
- Equal specificity: the last rule declared wins.
- `!important` beats everything; two `!important`s fall back to specificity and order. Use sparingly.

**Inheritance**

- Text properties inherit (`font-family`, `color`, `font-size`, `line-height`); box properties don't (`border`, `padding`, `margin`).
- `inherit` forces inheritance; `initial` resets to the browser default; `color: inherit` on links matches surrounding text.

**Do in the project:** style mostly through classes; keep IDs for JS hooks and anchors; scope rules (`.card h3`) instead of piling up `!important`.

## 6. Color, typography, units

Pick a small palette and a logical type system, then reuse them everywhere via variables.

**Color**

- `color` = text; `background-color`; `border-color`.
- Formats: named (`tomato`, 140 names), HEX `#rrggbb` / shorthand `#rgb`, `rgb()` / `rgba()`, `hsl(h, s%, l%)` / `hsla()`.
- HSL is easiest for building palettes (vary lightness, keep hue); HEX/RGB for exact matching.
- `opacity` fades the whole element including children; `rgba`/`hsla` fade just that one color.

**Typography**

- Classes: Serif (print, long text), Sans-serif (screens, modern), Monospace (code), Script (personal touch), Display (titles only, never body text).
- Anatomy vocabulary: ascender, cap height, x-height, baseline, descender; weight (light → black), style (normal/italic/oblique), stretch (condensed → extended).
- `font-family` with a fallback stack ending in a generic: `'Helvetica', Arial, sans-serif`. Quote names with spaces.
- Custom fonts via `@font-face { font-family; src: url(...woff2) format('woff2'); }` — the course repo self-hosts a `.woff2` in `fonts/`.
- Free sources: Font Squirrel, Fontshare, League of Moveable Type, Google Fonts — **self-hosting Google Fonts is preferred** (privacy/GDPR). Always check the license (personal vs commercial).
- Properties: `font-size`, `font-weight` (100–900; 400 normal, 700 bold), `font-style`, `text-transform` (visual only — the HTML stays as written), `text-decoration`, `line-height` (unitless, e.g. 1.6), `letter-spacing`, `word-spacing`, `text-align`, `text-shadow: x y blur color`.

**Units**

| Unit | Relative to | Use for |
| --- | --- | --- |
| `px` | Absolute | Borders, icons, fine details |
| `rem` | Root font size (default 16px) | Global font sizes and spacing — `h1 {2rem}` = 32px |
| `em` | The element's own font size | Local scaling inside components (buttons, cards); avoid deep nesting |
| `%` | Parent element | Fluid widths |
| `vw` / `vh` | Viewport | Full-screen sections, fluid type |

**Do in the project:** a type scale in `rem`, 1–2 font families (display + body), colors stored as CSS variables.

## 7. Box model and display

Every element is a box: content → padding → border → margin (inside out). By default `width` covers only the content, so set `box-sizing: border-box` globally.

```css
*, *::before, *::after { box-sizing: border-box; }
```

- **Border:** `border-width` / `-style` (solid, dashed, dotted, double) / `-color`, or shorthand `border: 2px dashed #3498db`; per side with `border-top`.
- **Padding / margin shorthand:** 1 value = all sides; 2 = top/bottom left/right; 4 = top right bottom left (clockwise).
- **Overflow:** `hidden` (clip), `scroll` (always bars), `auto` (bars when needed).
- **Decoration:** `box-shadow: x y blur color`, `border-radius` (one value, or four corners clockwise; 50% = circle).
- **Display:** `block` (full width, new line), `inline` (text flow; no vertical size), `inline-block` (flows inline but accepts padding/margin/size), `none`.
- **Hiding:** `display: none` (no space), `visibility: hidden` (keeps space, not interactive), `opacity: 0` (keeps space, still interactive — hover still fires).
- **Centering a block:** a `width` + `margin: 0 auto`.
- **Images:** set `width` in CSS and `height: auto` to keep the aspect ratio; `aspect-ratio: 4 / 3` for placeholders.
- **Nav menu pattern:** `ul` with `list-style: none; padding: 0; margin: 0; display: flex; gap: 1rem;`.

**Do in the project:** the global border-box reset plus a CSS reset/normalize (allowed instead of a framework); inspect margins and padding in DevTools when spacing looks off.

## 8. Layout

Use flexbox for page structure (the assignment-3 requirement), grid for 2-D galleries, positioning for details and overlays, float only to wrap text around images.

**Layout modes**

| Mode | What it is | Use for |
| --- | --- | --- |
| Flow | Default: blocks stack, inline flows | Text content |
| Flexbox | 1-D (row or column) | Navbars, rows, cards, centering |
| Grid | 2-D (rows + columns) | Galleries, card grids, page grids |
| Positioned | Pulled from flow, placed precisely | Overlays, badges, decoration |
| Table | Tabular data | Data only |
| Float | Wrap text around an image | Images in text; legacy layouts |

**Positioning**

- `static` (default; `top`/`left` ignored) · `relative` (offset from its normal spot, keeps its space) · `absolute` (out of flow, placed against the nearest positioned ancestor, else the body) · `fixed` (against the viewport, stays on scroll) · `sticky` (relative until a scroll threshold like `top: 0`, then fixed).
- Pattern: parent `position: relative`, child `position: absolute`. The parent won't grow to contain an absolute child — give it a height.
- `z-index` works only on positioned elements; higher = in front; without it, later in the HTML = on top. Negative values go behind the flow and can become unclickable.
- `isolation: isolate` on a container creates a new stacking context, so its children's z-index can't escape it.
- Image-behind-text pattern: image layer `position: absolute; z-index: 0; inset/100% size; background-size: cover`, text layer `position: relative; z-index: 1`.

**Float**

- `float: left/right` + margin to wrap text. A parent of only floats collapses — fix with `overflow: auto/hidden` or a clearfix (`::after { content:""; display:table; clear:both; }`).

**Flexbox**

- Container `display: flex`; its direct children become flex items. A main axis (set by `flex-direction`) and a cross axis.
- `flex-direction`: row (default), row-reverse, column, column-reverse — switching it swaps what justify/align mean.
- `justify-content` (main axis): flex-start, center, flex-end, space-between (touches edges), space-around (half gaps at the edges), space-evenly (all gaps equal).
- `align-items` (cross axis): flex-start, center, flex-end, stretch. `align-content` aligns multiple wrapped rows.
- `flex-wrap: wrap` lets items drop to new lines; `gap` spaces items (cleaner than margins).
- `flex: grow shrink basis` — `flex: 1` share equally; `flex: 2` vs `flex: 1` = 2:1 ratio; `flex: 0 0 200px` fixed sidebar + `flex: 1` fills the rest.
- 12-column math: `flex: 0 0 calc(33.333% - 1rem)` — subtract the gap so three fit per row.

**Template scenarios (template_flexbox.html)**

1. Navbar — `justify-content: space-between; align-items: center` + nested flex link list.
2. Hero — flex column, centered, `min-height: 40vh`.
3. Text + image — two columns with `flex: 1` / `flex: 2`.
4. Card grid — `flex-wrap: wrap` + `flex: 1 1 200px` (min 200px, grows, wraps).
5. Gallery — fixed thirds via `calc()`.
6. Toolbar — `justify-content: center; flex-wrap: wrap`.
7. Footer — centered flex row.

**Grid (self-study, used in week 6)**

- `display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 1rem;` — responsive card grid with no media query.

**Centering**

- Horizontal: `width` + `margin: 0 auto`. Both axes: flex + `justify-content: center; align-items: center`, or grid + `place-items: center`.

**Backgrounds**

- `background-image: url()`, `background-size: cover`, `background-position: center`, `background-repeat: no-repeat | repeat`.
- Shorthand: `background: url('img.jpg') no-repeat center/cover;`
- Gradients: `linear-gradient(to right, #e74c3c, #3498db)`, `radial-gradient(circle, …)`. A semi-transparent `background-color` can sit under an image as an overlay.

**Do in the project:** flexbox for the overall structure on every page, at least one positioned/background detail, and a comment above each layout block naming the pattern (`/* SCENARIO: navbar */`) — the course templates do this and it reads well to a grader.

## 9. Responsive design

Responsive design rests on four pillars: fluid layouts (flex/grid), media queries, flexible media, and relative units.

- **Viewport meta tag** in every head — without it, mobile browsers render a zoomed-out desktop page.
- **Fluid layouts:** `flex-wrap`, `flex: 1 1 200px`, `repeat(auto-fill, minmax(...))`, `max-width` + `margin: 0 auto` containers.
- **Flexible media:** `max-width: 100%; height: auto` on images; `aspect-ratio` for placeholders and video.
- **Relative units:** `%`, `vw`/`vh`, `rem`/`em`.
- **Media queries:** `@media (max-width: 600px) { … }` — change anything: layout direction, font sizes, hide/show.

| Device | Course breakpoint | Slide breakpoint |
| --- | --- | --- |
| Mobile | max-width 600px | 320–767px |
| Tablet | 601–1024px | 768–1023px |
| Desktop | min-width 1025px | 1024px+ |

- Typical overrides (template): `flex-direction: column` for side-by-side rows, gallery items `flex: 0 0 100%`, smaller `h1`, navbar stacked.
- `@media print` for a print-friendly version; `@media (hover: none)` to give touch devices `:active` feedback instead of `:hover`.
- Test by resizing the window and with DevTools device mode.

**Do in the project:** at least one breakpoint per layout that has columns, plus a quick screenshot of each breakpoint for the documentation.

## 10. Interaction with CSS

Give every interactive element clear state feedback — hover, focus, active, cursor — before reaching for JavaScript.

- **State pseudo-classes:** `:hover` (mouse over), `:active` (while pressed), `:focus` (keyboard/selected, stays until focus moves), `:link` / `:visited` for links.
- Write states as **separate rules**; chaining `:hover:active:focus` only fires when all three are true at once.
- **Order matters** (same specificity → last wins): put `:active` after `:hover`, or the hover style hides the press. Classic link order: `:link`, `:visited`, `:hover`, `:active`.
- Never remove focus outlines without a replacement — `:focus` outline is keyboard users' only cue.
- **Mobile:** hover doesn't exist on touch; use `@media (hover: none)` with `:active`.
- **Cursor:** `pointer` (clickable), `text`, `grab`, `help`, `crosshair`, `move`, `not-allowed`, `wait`, `zoom-in`/`zoom-out` — signal what an element does.
- **Transitions:** declare on the default state, change values in the other state: `transition: property duration easing delay`; several, comma-separated: `transition: background 0.5s ease, transform 1s ease-in`.
- **Transforms:** `scale()`, `rotate()`, `translateX/Y()`, `skew()` — combine as `transform: rotate(30deg) scale(1.5)`.
- **Animations:** `@keyframes name { 0%,100% {…} 50% {…} }` + `animation: name 1s infinite` — for motion beyond a two-state change.
- **CSS variables:** declare on `:root` (`--brand: #225095;`), use with `var(--brand)` — one place to change a whole color scheme.
- **CSS functions:** `calc(20% - 40px)`, `hsl()`, `translateX()`, `min()`/`max()`/`clamp()`.
- **Pseudo-elements:** `::before` / `::after` with `content: ""` for decorative icons, shapes, overlays without extra HTML; `::first-letter` for drop caps.

**Do in the project:** a variables block at the top of `styles.css` (colors, fonts, spacing), and hover + focus + active styles on every button and link.

## 11. JavaScript

The core pattern taught: select an element → listen for an event → change content, style or a class.

**Basics**

- `console.log()` for debugging; comments `//` and `/* */`.
- `let` (reassignable), `const` (not reassignable); avoid `var`.
- Dynamic, weakly typed: `42 + "1"` → `"421"`. Arrays `[1, true, "3"]` + `.push()`; objects `{ name: "Peter" }` read with `obj.key`, extended with `obj.newKey = …`.
- Template literals: `` `Hello ${name}` `` (the f-string equivalent).

**DOM selection**

- `document.title`, `document.URL`, `document.body`.
- `getElementById()`, `getElementsByClassName()`, `getElementsByTagName()` — fastest.
- `querySelector()` / `querySelectorAll()` — any CSS selector; most flexible.

**DOM manipulation**

- `el.textContent = …` (plain text), `el.innerHTML = …` (parses HTML), `el.style.backgroundColor = …`.
- Preferred: `el.classList.toggle / add / remove("name")` — keep the styling in CSS, let JS switch states.
- `el.getAttribute("data-tag")` to read `data-*` attributes.

**Events**

- `el.addEventListener("click", function () { … })`; common events: `click`, `dblclick`, `mouseover`, `mouseout`, `keydown`, `keyup`, `submit`.
- `document.addEventListener("keydown", e => console.log(e.key))` for keyboard input; `this` inside a `function` handler is the clicked element.
- Inline `onclick=""` exists but `addEventListener` is preferred.

**Functions**

- Declarations (`function greetPerson(){}`, camelCase, hoisted — callable before definition), expressions (`const greet = function(){}`, define first), arrow functions (`(x) => …`), anonymous callbacks, IIFE `(function(){ … })();` to avoid polluting global scope.

**Loops**

- Classic `for (let i = 0; i < arr.length; i++)`, `for (const item of arr)`, `arr.forEach((item, i) => …)` (preferred); objects via `Object.keys(obj).forEach(...)`.

**Data**

- JSON: `JSON.parse(string)` → object; `JSON.stringify(obj)` → string.
- `fetch(url).then(r => r.json()).then(data => …).catch(err => …)`; POST with `method`, `headers: {"Content-Type": "application/json"}`, `body: JSON.stringify(...)`.
- `async`/`await` is the cleaner form; `await` only inside `async` functions or an async IIFE `(async () => { … })()`.
- Robust loader from the solution: `try { const r = await fetch(file); if (!r.ok) throw new Error(...); return await r.json(); } catch (e) { console.error(e); return []; }`.
- Timing: `setTimeout(fn, ms)` (runs later; code after it runs first), `setInterval(fn, ms)` + `clearInterval(id)`; guard against starting twice.

**Render + filter pattern (week 6 exercise)**

1. Keep content as data (array of objects, or `data.json`).
2. `renderCards(data)`: loop, build HTML with template literals, set the container's `innerHTML` once.
3. Filter buttons with `data-tag`: on click remove `active` from all, add to `this`, filter with `item.tags.includes(tag)`, re-render.

**Do in the project:** one external `script.js` loaded with `defer` (or at the end of `body`), state changes through classes, content-heavy parts driven by a JSON file.

## 12. Libraries and frameworks

No CSS frameworks for this class — a CSS reset/normalize only. Small vanilla-JS libraries for specific features are fine and belong in the project pitch.

- **Why no frameworks:** they look nice instantly but make the site generic and hide what you've learned (awesome-css-frameworks was shown as a reference, not a recommendation).
- **Loading a library:** one `<script src="https://cdn…/lib@1.2.3/…">` (pinned version) + its CSS if any; course pages use cdnjs (Prism.js for code highlighting) and jsDelivr (FullCalendar 6.1.15).
- **fslightbox (demo):** add `data-fslightbox="gallery1"` to `<a href="full.jpg"><img src="thumb.jpg" alt="…"></a>`; same value = one gallery; images, YouTube and MP4 auto-detected; `data-caption` accepts HTML.
- **FullCalendar (demo):** a target element + an options object — `new FullCalendar.Calendar(el, { initialView, headerToolbar, events, eventClick, firstDay: 1, height: 'auto' }).render()`. Override its look with scoped CSS (`.fc .fc-button`).
- Libraries must be listed in the intermediate presentation and credited in the documentation.

**Do in the project:** credit every library, font and asset with source + license in the README.

## 13. Sessions without material here

Four syllabus topics have no slides or repo pages in this project, so the points below are standard practice, not the lecturer's wording — share those slides to replace them.

- **Web design & Figma (6 June):** wireframes before code; frames per breakpoint; a style guide (colors, type scale, components) that maps 1:1 to your CSS variables.
- **Pitch & user-testing plan (11 June):** define 3–5 tasks for testers, observe without helping, note where they hesitate, fix, retest.
- **Deployment (25 June):** domain (DNS → IP, as in week 1) vs hosting (GitHub Pages); simple on-page SEO — unique `title` + meta `description`, one `h1`, descriptive link text, `alt` text, `lang`, a favicon, clean file names.
- **User testing, responsive & accessibility (26 June):** semantic landmarks, keyboard reachability (Tab through every page), visible focus, color contrast (WCAG AA 4.5:1 for body text), `alt` text, `prefers-reduced-motion` for heavy animation, labels on form inputs.

**Do in the project:** a short "User testing" section in the documentation — who tested, the tasks, what failed, what you changed.

## 14. Gotchas in the course code

A few snippets in the material are wrong or outdated; copying them as-is would cost you points or debugging time.

| Where | As shown | Do instead |
| --- | --- | --- |
| Week 2 slide, External CSS | `type="textcss"` | Omit `type` entirely (HTML5 default) |
| Week 1 head example | `<script src="main.js"/></script/>` | `<script src="main.js" defer></script>` |
| Week 2, Color | `border-color: 1px solid #e74c3c` | `border: 1px solid #e74c3c` or `border-color: #e74c3c` |
| Week 3, code comments | `# if we remove…` inside CSS | CSS comments are only `/* … */`; `#` breaks the next rule |
| Flexbox template, hero | `display: flex; place-items: center` | Flex ignores `justify-items`: use `justify-content` + `align-items`, or `display: grid; place-items: center` |
| Week 4, transforms | `#ox_transform:hover` | Selector typos fail silently — check in DevTools |
| Week 6, data types | `const array = …; array = […]` | Reassigning a `const` throws; `.push()` is fine |
| Week 6 solution, loader | `data = await response.json()` | Declare it: `const data = …` (avoids an implicit global) |
| Course homepage | Link to `week3/flexbox_template.html` | File is `template_flexbox.html` — a live broken link; click-test yours |

- `innerHTML` is safe for your own JSON; for anything a user types, use `textContent` to avoid injecting HTML.
- `:focus-visible` is the modern refinement of `:focus` (outline for keyboard, not mouse clicks).
- `<meta name="keywords">` is ignored by search engines; harmless, but `description` and `title` are what count.

## 15. Final project checklist — The Maze

Grouped by the four grading criteria; the Maze-specific items are where the course techniques can show most clearly.

**Technical complexity**

- [ ] Semantic skeleton (`header`/`nav`/`main`/`footer`) on every page, even the decoys
- [ ] One shared `styles.css` + page-specific files; `:root` variables, with each branch page overriding them (`body.terminal { --bg: …; --font: …; }`) — distinct looks from one system
- [ ] Flexbox for structure on every page; grid where a gallery or card set appears
- [ ] Positioning + z-index for the goose and decorative dots/circles; `isolation: isolate` where layers stack
- [ ] Transitions, transforms and `@keyframes` (goose bob, dust cloud, glitch effect)
- [ ] Pseudo-elements for decoration (dots, glitch layers) instead of extra divs
- [ ] JS: event listeners, classList toggling, `setTimeout`/`setInterval`, and one JSON-driven page (e.g. wiki-goose content rendered from `data.json`, week-6 pattern)

**Design & creativity**

- [ ] Palette (`#3D6EF3`, `#FF5A1F`) and type system (Baloo 2 display, Inter body) as variables, in `rem`
- [ ] Self-host Baloo 2 and Inter as `.woff2` via `@font-face` (course preference over the Google Fonts CDN), with fallback stacks
- [ ] Subtle but consistent "tells" on the correct path

**Responsive design & usability**

- [ ] Viewport meta, fluid containers, `max-width: 100%` images, relative units — even without a mobile version
- [ ] A small-screen media query that degrades gracefully (e.g. a "best on desktop" notice, nothing overflowing)
- [ ] Keyboard path: every link and the CTA reachable with Tab, visible `:focus` styles
- [ ] Cursor + hover/active feedback on everything clickable; `prefers-reduced-motion` for the goose and glitch animations
- [ ] Relative URLs only; every link click-tested on the live GitHub Pages URL
- [ ] Unique `title` + meta `description` per page; favicon

**Documentation**

- [ ] README: concept, flowchart SVG, Figma wireframes/mockups, folder structure, how to run
- [ ] Process notes: decisions (resets on dead ends, no lateral links, octocat replaced), user-testing findings and fixes
- [ ] Credits: fonts, goose asset, any library, with licenses
- [ ] AI-use statement: where and how AI was used, written by you

**Open questions to settle**

- Does the mobile waiver remove responsiveness from grading, or just the mobile layout? Worth a one-line email.
- Proximity-flee has no keyboard or touch equivalent — does the goose ever become catchable without a mouse?
