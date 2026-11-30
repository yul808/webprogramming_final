// wiki-goose.js — builds the article (week-6 fetch pattern).
//
//   data/wiki-goose.json  → settings, hatnote, infobox, the one exit link
//   data/wiki-goose.wiki  → article text, pasted from Wikipedia's "View source"
//
// Every [[link]] in the text points to the real Wikipedia page (a dead end),
// except the one named in json.exit.target, which goes to json.exit.href.
//
// Needs a local server (python3 -m http.server): fetch() of a local file
// fails when the page is opened via file://.
// The content is our own files, so building it with innerHTML is fine
// (playbook §14). Never do this with text a visitor types.

const article = document.getElementById('article');
const tocList = document.getElementById('toc-list');

let settings; // the JSON, kept here so the link helpers can read it

// ---------- 1. clean up: remove what we don't show ----------

function cleanWikitext(text) {
  let t = text.replace(/<!--[\s\S]*?-->/g, ''); // comments

  // {{templates}}: remove the innermost ones first, repeat for nested ones
  let before;
  do {
    before = t;
    t = t.replace(/\{\{[^{}]*\}\}/g, '');
  } while (t !== before);

  t = t.replace(/^\{\|[\s\S]*?^\|\}/gm, '');           // tables {| … |}
  t = t.replace(/<gallery[\s\S]*?<\/gallery>/gi, '');  // image galleries
  // [[File:…]], [[Image:…]], [[Category:…]] (captions may contain [[links]])
  t = t.replace(/\[\[(?:File|Image|Category):[^[\]]*(?:\[\[[^[\]]*\]\][^[\]]*)*\]\]/gi, '');
  t = t.replace(/__[A-Z]+__/g, '');                    // __NOTOC__ and friends

  // <ref>…</ref> and <ref name="x" /> → numbered footnote markers
  let footnote = 0;
  t = t.replace(/<ref(?:\s[^>]*)?\/>|<ref(?:\s[^>]*)?>[\s\S]*?<\/ref>/gi,
    () => `<sup class="reference">[${++footnote}]</sup>`);

  return t;
}

// ---------- 2. inline markup: links, bold, italic ----------

// "anatidae", "Anatidae" and "Anatidae_" all mean the same Wikipedia page
function sameTitle(a, b) {
  const normal = (s) => s.trim().replace(/_/g, ' ').replace(/^./, (c) => c.toUpperCase());
  return normal(a) === normal(b);
}

function wikiLink(target, label) {
  if (sameTitle(target, settings.exit.target)) {
    return `<a href="${settings.exit.href}">${label}</a>`; // the way on
  }
  const url = settings.linkBase + encodeURI(target.trim().replace(/ /g, '_'));
  return `<a href="${url}">${label}</a>`;                // dead end
}

function inline(text) {
  return text
    .replace(/'''''(.+?)'''''/g, '<b><i>$1</i></b>')
    .replace(/'''(.+?)'''/g, '<b>$1</b>')
    .replace(/''(.+?)''/g, '<i>$1</i>')
    // [[Page]], [[Page|label]], [[bird]]s  (letters after ]] join the label)
    .replace(/\[\[([^[\]|]+)(?:\|([^[\]]*))?\]\]([a-z]*)/g,
      (match, target, label, tail) => wikiLink(target, (label || target) + tail))
    // [https://… label]
    .replace(/\[(https?:\/\/[^\s\]]+)\s+([^\]]+)\]/g, '<a href="$1">$2</a>');
}

function plainText(html) {
  return html.replace(/<[^>]+>/g, '');
}

function slug(text) {
  return plainText(text).toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

// ---------- 3. lines → blocks (headings, paragraphs, lists) ----------

function parseBlocks(text) {
  const blocks = [];
  let paragraph = [];
  let list = null;

  const endParagraph = () => {
    if (paragraph.length) blocks.push({ type: 'p', html: inline(paragraph.join(' ')) });
    paragraph = [];
  };
  const endList = () => {
    if (list) blocks.push(list);
    list = null;
  };

  for (const rawLine of text.split('\n')) {
    const line = rawLine.trim().replace(/^:+\s*/, ''); // ":" indents → normal text
    const heading = line.match(/^(={2,4})\s*(.+?)\s*\1$/);
    const item = line.match(/^([*#])[*#]*\s*(.*)$/);

    if (heading) {
      endParagraph();
      endList();
      const html = inline(heading[2]);
      blocks.push({ type: `h${heading[1].length}`, html, id: slug(html) });
    } else if (item) {
      endParagraph();
      const type = item[1] === '*' ? 'ul' : 'ol';
      if (!list || list.type !== type) {
        endList();
        list = { type, items: [] };
      }
      list.items.push(inline(item[2]));
    } else if (line === '') {
      endParagraph();
      endList();
    } else {
      endList();
      paragraph.push(line);
    }
  }
  endParagraph();
  endList();
  return blocks;
}

// Remove headings with nothing under them (e.g. "References" after {{Reflist}} is gone).
// Walks backwards, so an h2 whose h3s were all empty is removed too.
function dropEmptyHeadings(blocks) {
  const isHeading = (b) => b && b.type.startsWith('h');
  const kept = [];
  for (let i = blocks.length - 1; i >= 0; i--) {
    const block = blocks[i];
    const next = kept[0];
    const empty = isHeading(block) && (!next || (isHeading(next) && next.type <= block.type));
    if (!empty) kept.unshift(block);
  }
  return kept;
}

// ---------- 4. blocks → HTML ----------

function renderBlocks(blocks) {
  let html = '';
  let sectionOpen = false;

  for (const b of blocks) {
    if (b.type === 'h2') {
      if (sectionOpen) html += '</section>';
      html += `<section aria-labelledby="${b.id}"><h2 id="${b.id}">${b.html}</h2>`;
      sectionOpen = true;
    } else if (b.type === 'h3' || b.type === 'h4') {
      html += `<${b.type} id="${b.id}">${b.html}</${b.type}>`;
    } else if (b.type === 'p') {
      html += `<p>${b.html}</p>`;
    } else {
      html += `<${b.type}>${b.items.map((item) => `<li>${item}</li>`).join('')}</${b.type}>`;
    }
  }
  if (sectionOpen) html += '</section>';
  return html;
}

function renderToc(blocks) {
  let html = '';
  let subOpen = false;

  for (const b of blocks) {
    if (b.type === 'h2') {
      if (subOpen) html += '</ol>';
      if (html) html += '</li>';
      html += `<li><a href="#${b.id}">${plainText(b.html)}</a>`;
      subOpen = false;
    } else if (b.type === 'h3' && html) {
      if (!subOpen) html += '<ol>';
      html += `<li><a href="#${b.id}">${plainText(b.html)}</a></li>`;
      subOpen = true;
    }
  }
  if (subOpen) html += '</ol>';
  if (html) html += '</li>';
  return html;
}

// Western "wanted" poster around the infobox image, built from HTML + CSS.
// role="img" + aria-label: screen readers get one description instead of
// reading "Wanted", an unlabeled image and "Dead or alive" separately.
function wantedPoster(box) {
  return `
    <div class="wanted" role="img" aria-label="${box.imageAlt}">
      <p class="wanted-title">${box.poster.title}</p>
      <div class="wanted-portrait">
        <img src="${box.image}" alt="" width="800" height="800">
      </div>
      <p class="wanted-subtitle">${box.poster.subtitle}</p>
    </div>`;
}

function renderInfobox(box) {
  const rows = box.rows
    .map(([label, value]) => `<tr><th scope="row">${label}:</th><td>${inline(value)}</td></tr>`)
    .join('');

  return `
    <aside class="infobox" aria-label="Quick facts">
      <p class="infobox-header">${box.title}</p>
      <figure class="infobox-image">
        ${box.poster ? wantedPoster(box) : `<img src="${box.image}" alt="${box.imageAlt}" width="800" height="800">`}
        <figcaption>${inline(box.caption)}</figcaption>
      </figure>
      <p class="infobox-header">${box.classificationTitle}</p>
      <table class="infobox-table">${rows}</table>
    </aside>`;
}

// ---------- 5. load both files and build the page ----------

async function loadArticle() {
  try {
    const jsonResponse = await fetch('data/wiki-goose.json');
    if (!jsonResponse.ok) throw new Error(`wiki-goose.json: HTTP ${jsonResponse.status}`);
    settings = await jsonResponse.json();

    const textResponse = await fetch(settings.textFile);
    if (!textResponse.ok) throw new Error(`${settings.textFile}: HTTP ${textResponse.status}`);
    const wikitext = await textResponse.text();

    const blocks = dropEmptyHeadings(parseBlocks(cleanWikitext(wikitext)));

    document.getElementById('page-title').textContent = settings.title;
    article.innerHTML = `
      <p class="hatnote">${inline(settings.hatnote)}</p>
      ${renderInfobox(settings.infobox)}
      ${renderBlocks(blocks)}`;
    tocList.insertAdjacentHTML('beforeend', renderToc(blocks));

    // Help while writing: warn if the exit link doesn't appear anywhere
    if (!article.querySelector(`a[href="${settings.exit.href}"]`)) {
      console.warn(`Maze exit "${settings.exit.target}" not found as a [[link]] in the text.`);
    }
  } catch (error) {
    article.innerHTML = '<p class="wiki-loading">The article could not be loaded.</p>';
    console.error(error);
  }
}

loadArticle();
