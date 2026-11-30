# Folder structure — what goes where

All HTML pages sit in the project root, so every page uses the same relative paths
(`css/…`, `js/…`, `assets/…`). Page names marked *suggested* can be renamed;
if you rename one, update the links that point to it.

```
the-maze/
├── index.html              landing page (fleeing goose → CTA)
├── 404.html                GitHub-Pages-style 404 decoy (hidden link → wiki-goose.html)
├── wiki-goose.html         next step after the 404 decoy
├── terminal.html           retro terminal branch          (suggested name)
├── glitch.html             glitch branch                  (suggested name)
├── layer-2.html            second maze layer              (suggested name)
├── goose.html              final goose CTA page           (suggested name)
│
├── css/
│   ├── base.css            shared variables, reset, focus + reduced-motion rules
│   └── <page>.css          one per page: landing.css, 404.css, wiki-goose.css,
│                           terminal.css, glitch.css, layer-2.css, goose.css
├── js/
│   └── <page>.js           one per page that needs JS: landing.js, wiki-goose.js, …
│
├── data/
│   └── wiki-goose.json     content for the JSON-driven wiki page (week-6 pattern)
│
├── assets/
│   ├── geese/              the six goose PNGs (honking, peeking, running,
│   │                       sleeping, standing, walking)
│   ├── icons/              favicon (favicon.ico / favicon.svg), the generic icon
│   │                       that replaces the octocat on the 404 decoy
│   └── decor/              dot patterns, circles and other decorative SVG/PNG
│
├── fonts/                  Baloo 2 + Inter .woff2 files and OFL.txt (license)
│
├── docs/                   documentation material (not linked from the site)
│   ├── playbook.md         course rulebook
│   ├── structure.md        this file
│   ├── flowchart/          the user-journey SVG for the README
│   ├── wireframes/         Figma exports / mockups
│   ├── screenshots/        screenshots per page and breakpoint
│   └── user-testing/       tester tasks, notes, findings
│
├── README.md               your documentation (graded)
├── AI_LOG.md               AI-use log
├── CLAUDE.md               context for Claude Code
└── .claude/commands/       custom slash commands (/review)
```

## Linking cheat sheet (from any page in the root)

| What | Path |
| --- | --- |
| Shared CSS | `css/base.css` (link it first) |
| Page CSS | `css/terminal.css` |
| Page JS | `<script src="js/terminal.js" defer></script>` |
| Goose image | `assets/geese/goose_running.png` |
| JSON data | `fetch("data/wiki-goose.json")` |
| Font in CSS (from css/base.css) | `url("../fonts/inter-400.woff2")` — note the `../` |
| Another page | `glitch.html` |
