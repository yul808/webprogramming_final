# The Maze
A goose has gotten loose. Catch it before it reaks havoc. It is escaping through the internet.

To catch it, you will navigate a small number of pages. You will find that there are dead ends left and right. To find the right path through THE MAZE, watch out for hints the goose left behind during its hasty flight attempt. 

## Concept
THE MAZE relies on the players attetion to detail. Players will have to manage different layers, loops, and dead ends to reach their goal. What the right path looks like can be different every time.

THE MAZE was not created to be exceedingly challenging, but rather to find playful ways of using course material in webprogramming. Thus, it was an active decision to use different CSS-sytles and to integrate them into a common framework.

Important: \
*THE MAZE was designed for desktop use only. Flawless mobile-use cannot be guaranteed.*


<summary> <h2>Folder structure</summary>
<details> 

the-maze/ \
├── index.html \
├── wiki-main.html \
├── wiki-goose.html \
├── night-forest.html \
├── fake-victory.html \
├── terminal.html \
├── image-search.html\
├── goose.html\
│\
├── README.md\
├── AI_LOG.md\
├── CLAUDE.md\
├── .gitignore\
│\
├── .claude/\
│   ├── commands/\
│   │   └── review.md\ 
│   └── launch.json\
│
├── assets/\
│   ├── decor/\
│   │   ├── .gitkeep\
│   │   └── rubber-duck.svg\
│   ├── geese/\
│   │   ├── goose_honking.png\
│   │   ├── goose_peeking.png\
│   │   ├── goose_running.png\
│   │   ├── goose_sleeping.png\
│   │   ├── goose_standing.png\
│   │   └── goose_walking.png\
│   ├── icons/\
│   │   ├── .gitkeep\
│   │   └── favicon.png\
│   └── photos/\
│       ├── Photo_by_Alfonso_Betancourt.jpg\
│       ├── Photo_by_Andreas_Hoja.jpg\
│       ├── Photo_by_Birgit_Roehrs.jpg\
│       ├── Photo_by_Brett_Beutell.jpg\
│       ├── Photo_by_Elsemargriet.jpg\
│       ├── Photo_by_Hans_Benn.jpg\
│       ├── Photo_by_Joshua_Choate.jpg\
│       ├── Photo_by_Nick_Fewings.jpg\
│       └── Photo_by_Walter_Brunner.jpg\
│\
├── css/\
│   ├── base.css\
│   ├── frame.css\
│   ├── landing.css\
│   ├── wiki.css\
│   ├── wiki-main.css\
│   ├── wiki-goose.css\
│   ├── night-forest.css\
│   ├── fake-victory.css\
│   ├── terminal.css\
│   ├── image-search.css\
│   ├── goose.css\
│   ├── 404.css  \
│   └── layer-2.css \
│\
├── data/\
│   ├── .gitkeep\
│   ├── image-search.json\
│   ├── quiz.json\
│   ├── wiki-goose.json\
│   └── wiki-goose.wiki\
│\
├── docs/\
│   ├── flowchart/\
│   │   ├── .gitkeep\
│   │   └── Map_and_Solutions.png\
│   ├── playbook.md\
│   ├── structure.md\
│   └── wiki-goose-styles.md\
│\
├── fonts/\
│   ├── .gitkeep\
│   ├── baloo-2-v23-latin-regular.woff2\
│   ├── inter-v20-latin-regular.woff2\
│   └── ofl.txt\
│\
└── js/\
    ├── .gitkeep\
    ├── frame.js\
    ├── landing.js\
    ├── wiki-goose.js\
    ├── night-forest.js\
    ├── fake-victory.js\
    ├── terminal.js\
    ├── image-search.js\
    └── goose.js\

*.html (& .md) files lie on the first layer*

*different folders for .css, .js, .json, .wiki, .png, .jpeg, .svg, (& .md)*
</details>

## How to run
Simply access the landing page here: https://yul808.github.io/webprogramming_final/index.html

<summary> <h2>Help (SPOILERS AHEAD)</summary>
<details>

![Map of the maze with all paths](docs/flowchart/Map_and_Solutions.png)

</details>

## Process & decisions
THE MAZE was originally intended to be much more complicated and misleading than it is right now. User testing has shown that some of the tricks were too intransparent which made the website seem rather messy, instead of playful. 

As a consequence, it was made much more lineal with clearer indication of whether you are still on course or not. Thus, the reminder: THE MAZE is no longer meant to be unsolvable or confusing.

## Credits & licenses
All external work is credited on the website. This includes photos, webpage designs aand else.

The used fonts are under the [Font license (SIL OFL)](fonts/ofl.txt) and saved under ../fonts/ofl.txt

## AI-use statement
During the process of bringing THE MAZE to life, AI was used for several steps and always as a sparring partner. Especially, the interpretation and imitation of existing websites (e.g. Wikipedia) heavily relied on the help of AI. The model in quesition is Claude's Opus 5.5. 

For a more detailed AI log see [AI_LOG.md](AI_LOG.md) which was automatically kept during the process, for transperency.

The instructions given to Claude beforehand can be found as [CLAUDE.md](CLAUDE.md). 