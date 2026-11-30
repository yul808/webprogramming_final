// image-search.js builds the image search page from data/image-search.json.
//
// 1. Related-search chips and the result grid are created from the JSON.
// 2. Every result links to its real source page (a dead end, outside the maze).
//    These photos are the ONLY way off the site: tabs and chips just switch views.
// 3. On every visit the cartoon goose hides in a RANDOM photo, at a random spot.
//    Click the goose and it flees out of the frame,
//    then the next page loads. (The final page loops players back here, so the
//    goose has to be in a different place every time.)

const chipList = document.getElementById('chips');
const resultList = document.getElementById('results');
const creditList = document.getElementById('credits');
const status = document.getElementById('status');

const FLEE_TIME = 1000;    // ms, same as the flee animation in the CSS
const AFTER_FLEE = 400;    // short pause before the next page loads

// the spots a goose can hide at (classes in css/image-search.css)
const GOOSE_SPOTS = ['spot-bottom-right', 'spot-bottom-left', 'spot-right-edge'];

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// ---------- building blocks ----------

// The picture of a result: the photo, or a grey placeholder box if "image" is still empty.
function resultImage(item) {
  const box = document.createElement('span');
  box.className = 'result-image';

  if (item.image) {
    const img = document.createElement('img');
    img.src = item.image;
    img.alt = item.alt || '';
    img.loading = 'lazy';
    box.append(img);
  } else {
    const placeholder = document.createElement('span');
    placeholder.className = 'result-placeholder';
    placeholder.style.setProperty('--ratio', item.ratio || '4 / 3');
    placeholder.textContent = 'Photo';
    placeholder.setAttribute('role', 'img');
    placeholder.setAttribute('aria-label', item.alt || 'Photo');
    box.append(placeholder);
  }
  return box;
}

const randomItem = (list) => list[Math.floor(Math.random() * list.length)];

function result(item, next, hasGoose) {
  const link = document.createElement('a');
  link.className = 'result';
  link.href = hasGoose ? next : item.href;
  link.append(resultImage(item));

  if (hasGoose) {
    const goose = document.createElement('img');
    goose.className = `result-goose ${randomItem(GOOSE_SPOTS)}`;
    goose.src = 'assets/geese/goose_standing.png';
    goose.alt = 'A small white cartoon goose is hiding in this picture';
    link.querySelector('.result-image').append(goose);
    link.addEventListener('click', (event) => {
      event.preventDefault();
      gooseFlees(goose, next);
    });
  }

  const title = document.createElement('span');
  title.className = 'result-title';
  title.textContent = item.title;

  const source = document.createElement('span');
  source.className = 'result-source';
  source.textContent = item.source;
  source.dataset.initial = item.source.charAt(0).toUpperCase();

  link.append(title, source);

  const li = document.createElement('li');
  li.append(link);
  return li;
}

// Chips are buttons: like the other tabs they only show the "could not be loaded" view.
function chip(item) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'chip';
  button.addEventListener('click', () => showView('error'));

  // thumbnail
  const thumb = document.createElement(item.image ? 'img' : 'span');
  thumb.className = 'chip-thumb';
  if (item.image) {
    thumb.src = item.image;
    thumb.alt = '';
  }

  const label = document.createElement('span');
  label.textContent = item.label;
  button.append(thumb, label);

  const li = document.createElement('li');
  li.append(button);
  return li;
}

// ---------- tabs: switching views on the page ----------
// Two views: the image results, and an error message for everything else.

const tabs = [...document.querySelectorAll('.search-tab')];
const viewImages = document.getElementById('view-images');
const viewError = document.getElementById('view-error');
const imagesTab = tabs.find((tab) => tab.dataset.view === 'images');

function showView(name) {
  viewImages.hidden = name !== 'images';
  viewError.hidden = name !== 'error';
  if (name === 'error') viewError.focus();
}

function selectTab(selected) {
  tabs.forEach((tab) => tab.setAttribute('aria-pressed', tab === selected));
  showView(selected.dataset.view === 'images' ? 'images' : 'error');
}

tabs.forEach((tab) => tab.addEventListener('click', () => selectTab(tab)));

// the "Images" link inside the error message
document.getElementById('back-to-images').addEventListener('click', () => {
  selectTab(imagesTab);
  imagesTab.focus();
});

// ---------- found it: the goose runs off ----------

let found = false;

async function gooseFlees(goose, next) {
  if (found) return;
  found = true;
  status.textContent = 'You found the goose! It runs off again.';

  // pin the goose where it is right now, then let it run across the screen
  const box = goose.getBoundingClientRect();
  goose.style.left = `${box.left}px`;
  goose.style.top = `${box.top}px`;
  goose.style.width = `${box.width}px`;
  goose.src = 'assets/geese/goose_running.png';
  goose.classList.add('is-fleeing');

  await wait(reducedMotion ? 300 : FLEE_TIME + AFTER_FLEE);
  window.location.href = next;
}

// ---------- start ----------

async function loadResults() {
  let data;
  try {
    const response = await fetch('data/image-search.json');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    data = await response.json();
  } catch (error) {
    resultList.innerHTML = '<li class="search-loading">The images could not be loaded. (Open the page via http://localhost, not file://)</li>';
    console.error('Could not load data/image-search.json:', error);
    return;
  }

  chipList.replaceChildren(...data.chips.map(chip));
  // pick the photo the goose hides in, new on every visit
  const gooseIndex = Math.floor(Math.random() * data.results.length);
  resultList.replaceChildren(...data.results.map((item, i) => result(item, data.next, i === gooseIndex)));

  // credits: one line per result that has a "credit"
  const credits = data.results.filter((item) => item.credit);
  creditList.replaceChildren(...credits.map((item) => {
    const li = document.createElement('li');
    li.textContent = `${item.title}: ${item.credit}`;
    return li;
  }));
  if (credits.length === 0) {
    creditList.innerHTML = '<li>PLACEHOLDER: add a "credit" to each photo in data/image-search.json</li>';
  }

  // the query in the (cosmetic) search bar comes from the JSON too
  document.getElementById('search-query').textContent = data.query;
}

loadResults();
