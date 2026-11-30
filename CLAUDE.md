# The Maze — Web Programming SoSe 26 final project

An experimental multi-page website: the visitor has to find and click a hidden goose
somewhere in a network of interconnected pages. Final project for Web Programming SoSe 26
(GitHub repo + documentation = 45% of the grade).

## Hard rules
- Plain HTML, CSS and JavaScript only. No frameworks, no build tools, no npm. A CSS reset is fine.
- Small vanilla-JS libraries only after asking me first; they must be credited in the README.
- Relative URLs only — the site will be deployed as a GitHub Pages *project* repo.
- Every subpage has its own CSS file and must look clearly different from the others.
  Shared tokens (colors, fonts, spacing, reset) live in `css/base.css`; pages override the variables.
- Palette: `--blue: #3D6EF3`, `--orange: #FF5A1F`. Fonts: Baloo 2 (display), Inter (body),
  self-hosted as .woff2 in `fonts/` with fallback stacks.
- Semantic skeleton (`header` / `nav` / `main` / `footer`) on every page, decoys included.
  Unique `<title>` and meta description per page, real `alt` text.
- One `h1` per page; type scale in `rem`; `box-sizing: border-box` globally.
- JS: external files loaded with `defer`, state changes via `classList`, no inline `onclick`.
- Desktop-first. No mobile version is required (confirmed by the professor),
  but nothing may overflow on small screens and a "best on desktop" notice is fine.
- Respect `prefers-reduced-motion` for the goose and glitch animations.
- Visible `:focus` styles on every link and button.

## How to work with me
- I am the author of this project. Course policy: minimal AI use, clearly declared.
- Explain what you change and why. Prefer small steps I can review over large rewrites.
  When I ask "how", teach the technique instead of writing the whole page.
- After each change you make, append one line to `AI_LOG.md`: date | file | what AI did.
- Never write README / documentation prose. Grammar and clarity fixes only when I ask.
- Don't run git commands — I commit myself.
- Check work against `docs/playbook.md`, especially section 15 (final checklist) and
  section 14 (gotchas in the course code).

## Run locally
`python3 -m http.server 8000` in this folder, then open http://localhost:8000
(or VS Code Live Preview). Don't open pages via file:// — fetch() of local JSON fails there.

## Structure
Full folder map and naming conventions: @docs/structure.md
- All HTML pages live in the project root; one `css/<page>.css` and `js/<page>.js` per page.
- Goose PNGs: `assets/geese/goose_<pose>.png`.

## Maze design
- Landing → three stylistically distinct branches: corporate decoy, retro terminal, glitch page.
- Two dead ends reset to the landing page; one correct path leads to a second maze layer and the final goose CTA.
- No lateral links between branch pages (intentional).
- The correct path has subtle but consistent "tells" that set it apart from the decoys.
- No GitHub octocat or other trademarks on the 404 decoy — generic icon only.

## Status
- Done (in earlier chats, to be dropped into this folder): flowchart SVG, landing page, 404 decoy.
- Next: adapt landing page to the six new goose PNGs, `wiki-goose.html`, retro terminal,
  glitch page, second maze layer, final goose CTA page.
