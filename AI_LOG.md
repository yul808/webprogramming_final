# AI-use log

Running record of where and how AI was used, for the documentation's AI-use statement.

| Date | File / feature | Tool | What AI did |
| --- | --- | --- | --- |
| 2026-10-18 | geese.pngs | Claude (Cowork) | Generated different versions from an example goose.png |
| 2026-10-31 | Project setup (CLAUDE.md, folder structure, base.css tokens, AI_LOG.md, review command) | Claude (Cowork) | Scaffolded the empty project structure and context file |
| 2026-11-12 | Folder structure (assets/geese, icons, decor; docs subfolders; docs/structure.md) | Claude (Cowork) | Created the remaining folders, moved the goose PNGs into assets/geese, wrote the folder map |
| 2026-11-12 | index.html, 404.html → css/landing.css, css/404.css, js/landing.js, css/base.css | Claude Code | Moved inline <style>/<script> into external files, switched to self-hosted fonts via @font-face, 404 page now overrides base.css variables |
| 2026-11-12 | index.html, js/landing.js, css/landing.css | Claude Code | Replaced the missing goose.png with goose_standing.png; goose swaps to goose_running.png and dashes off-screen on flee |
| 2026-11-12 | css/frame.css, index.html, 404.html, css/landing.css | Claude Code | Built the shared maze frame (fixed blue frame, orange inner line, logo links back to landing) to my spec; landing uses the header but hides the frame |
| 2026-11-12 | js/frame.js, js/landing.js, index.html, css/landing.css | Claude Code | Return counter (sessionStorage) + <dialog> hint popup after 2 returns, with my wording; accepting reveals the orange frame line; CTA now goes to 404.html |
| 2026-11-24 | docs/wiki-goose-styles.md | Claude Code | Measured computed styles (colors, fonts, layout, infobox) on the Wikipedia "Goose" article and listed them as a reference sheet; no page code written |
| 2026-11-24 | wiki-goose.html, css/wiki-goose.css, js/wiki-goose.js, data/wiki-goose.json | Claude Code | First framework for the wiki page: semantic skeleton, Wikipedia-style CSS from the measured values, fetch + render of the article from JSON; all article text left as placeholders |
| 2026-11-24 | css/frame.css | Claude Code | Added scroll-padding-top so #anchor jumps stop below the fixed frame bar |
| 2026-11-24 | wiki-goose.html | Claude Code | Pointed all page links (logo, search, tabs, user/footer links) at the real Wikipedia pages as dead ends; added the CC BY-SA attribution to the footer |
| 2026-11-24 | js/wiki-goose.js, data/wiki-goose.wiki, data/wiki-goose.json, css/wiki-goose.css | Claude Code | Article text now comes from pasted wikitext: wrote a small wikitext-to-HTML parser (headings, paragraphs, lists, links, bold/italic, refs; strips templates/files/tables); every link goes to Wikipedia except one configurable exit |
| 2026-11-24 | js/landing.js | Claude Code | "Start the maze" button now leads to wiki-goose.html instead of 404.html |
| 2026-11-24 | data/wiki-goose.json, js/wiki-goose.js, css/wiki-goose.css | Claude Code | Infobox image is now a CSS "Wanted: dead or alive" western poster around goose_standing.png (parchment, sepia filter, nail-head pseudo-elements) |
| 2026-11-24 | dead-end.html, css/dead-end.css, js/dead-end.js | Claude Code | Built the openly marked dead-end page (mine-style warning sign, hazard stripes, frame, "Go back" button using history.back()) |
| 2026-11-24 | layer-2.html, css/layer-2.css | Claude Code | Temporary placeholder page for the second layer (target of the wiki exit link), with frame |
| 2026-11-24 | js/landing.js | Claude Code | Hint popup is offered again on every return after dismissing (not on plain reloads); accepting stops the offers |
| 2026-11-24 | js/landing.js | Claude Code | Hint popup now returns on every return via the logo, also after it was accepted |
| 2026-11-24 | css/wiki.css, css/wiki-goose.css, wiki-goose.html | Claude Code | Moved the shared WikiGoose styles (colors, links, top bar, search, tabs, footer) out of wiki-goose.css into css/wiki.css so both wiki pages use them |
| 2026-11-24 | wiki-main.html, css/wiki-main.css | Claude Code | Built the WikiGoose main page (welcome banner, featured article / did you know / in the news / on this day / featured picture boxes) from measured Main Page values; text as placeholders, article links go to wiki-goose.html |
| 2026-11-24 | css/wiki.css, css/wiki-goose.css | Claude Code | Moved the wanted-poster styles into the shared wiki.css and switched them to em units so the poster can be scaled per page |
| 2026-11-24 | wiki-main.html, css/wiki-main.css | Claude Code | Wanted posters (standing + running goose) on the main page, and AI-written texts for all main-page placeholders (featured article, did you know, in the news, on this day, picture caption) |
| 2026-11-25 | night-forest.html, css/night-forest.css, js/night-forest.js, css/base.css | Claude Code | Built the night forest framework (based on the AI pitch deck idea + my design): torch cursor via CSS variables, goose hides behind bushes, 3 clicks → it runs off and the camera pans to an old computer that links on; added a .visually-hidden helper to base.css |
| 2026-11-25 | data/wiki-goose.json | Claude Code | Wiki exit [[this]] now leads to night-forest.html instead of layer-2.html |
| 2026-11-26 | terminal.html, css/terminal.css, js/terminal.js, data/quiz.json | Claude Code | Built the GOOSE.EXE quiz framework (my idea): single-choice questions a–d loaded from quiz.json, wrong answer shows a honking goose + "Better go do your research..." and redirects to the wiki; questions are placeholders for me to fill in |
| 2026-11-26 | night-forest.html | Claude Code | Computer in the clearing now links to terminal.html instead of layer-2.html |
| 2026-11-26 | night-forest.html, css/night-forest.css, js/night-forest.js | Claude Code | Added my decoy idea: a sleeping bush with glowing "z z z" (goose never hides there) that links to the fake victory |
| 2026-11-26 | fake-victory.html, css/fake-victory.css, js/fake-victory.js | Claude Code | Built the fake victory page (my idea): game-show "Congratulations, you caught the duck!", "Claim your prize" reveals "A duck is not a goose" + link back to the forest; wording placeholder |
| 2026-11-26 | assets/decor/rubber-duck.svg, fake-victory.html, css/fake-victory.css | Claude Code | Drew a rubber duck SVG after the pitch-deck mockup and placed it on the fake victory screen (pops in with "duck!", then bobs) |
| 2026-11-26 | image-search.html, css/image-search.css, js/image-search.js, data/image-search.json | Claude Code | Built the image search framework (my idea): dark search-results look with own "Goose" wordmark, chips + masonry grid from JSON, photo placeholders + auto credits list; the hint result has my goose PNG on top (CSS overlay), clicking it makes the goose flee out of the frame and then loads layer-2.html |
| 2026-11-26 | data/quiz.json | Claude Code | Quiz win button now leads to image-search.html |
| 2026-11-26 | image-search.html, css/image-search.css, js/image-search.js, data/image-search.json | Claude Code | Search bar made purely cosmetic; tabs and chips now switch on the page to a "Page could not be loaded" view, so only the wrong photos leave the site |
| 2026-11-26 | wiki-goose.html, wiki-main.html, css/wiki.css | Claude Code | Wiki search bar, Donate / Create account / Log in, Talk / View source / View history made purely cosmetic (spans styled like links); Article/Read tabs now point to wiki-goose.html instead of Wikipedia |
| 2026-11-26 | wiki-goose.html, wiki-main.html, css/wiki.css | Claude Code | Footer links Privacy policy / About WikiGoose / Disclaimers made cosmetic (nav → div since it holds no links anymore) |
| 2026-11-29 | goose.html, css/goose.css, js/goose.js | Claude Code | Built the final page framework (my idea): sleeping goose that startles, flees and returns when clicked; CSS-drawn cage hanging under the frame drops on it (hint glow after 2 tries); real victory certificate with the caged goose, return counter and "Play again" (resets session counters) |
| 2026-11-29 | data/image-search.json | Claude Code | The goose picture on the image search now leads to goose.html instead of layer-2.html |
| 2026-11-29 | js/goose.js, css/goose.css, goose.html | Claude Code | Woken goose now runs off and sends the player back to an earlier page (RUN_AWAY_TO, placeholder: image-search.html); wake-ups counted in sessionStorage for the changing dare + cage hint; removed the unused walk-back animation |
| 2026-11-29 | js/image-search.js, css/image-search.css, data/image-search.json, js/goose.js | Claude Code | Image search: goose is smaller and hides in a random photo at one of 3 random spots on every visit (fixed hint entry removed); final page loops woken players back to the image search |
| 2026-11-30 | assets/icons/favicon.png, all 8 HTML pages | Claude Code | Made a 64×64 favicon (orange Baloo 2 "M" on a blue rounded square, drawn on a canvas in the browser) and added <link rel="icon"> to every page's head |
