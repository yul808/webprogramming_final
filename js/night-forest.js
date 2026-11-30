// night-forest.js — the torch, the hiding goose and the camera pan.
//
// 1. The cursor is a torch: we only update the CSS variables --x / --y,
//    the darkness itself is a radial-gradient in css/night-forest.css.
// 2. The goose hides behind a random bush. Clicks 1 and 2: it ducks and
//    pops up behind another bush. Click 3: it runs off to the right.
// 3. The "camera" follows (the world slides one screen left) and shows
//    an old computer. Clicking the computer goes to the next page.

const CLICKS_NEEDED = 3;

const forest = document.getElementById('forest');
const sceneForest = document.querySelector('.scene-forest');
const goose = document.getElementById('goose');
const gooseImage = goose.querySelector('img');
const glint = document.getElementById('glint');
// the sleeping decoy bush is left out: the goose never hides there
const bushes = [...document.querySelectorAll('.scene-forest .bush:not(.bush-sleeping)')];
const clearing = document.getElementById('clearing');
const computer = document.getElementById('computer');
const status = document.getElementById('status');

// With reduced motion every pause is skipped (the CSS skips the animations).
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, reducedMotion ? 0 : ms));

let clicks = 0;
let currentBush = null;
let busy = false;  // ignore clicks while the goose is moving

// ---------- the torch ----------

function moveTorch(x, y) {
  const box = forest.getBoundingClientRect();
  forest.style.setProperty('--x', `${x - box.left}px`);
  forest.style.setProperty('--y', `${y - box.top}px`);
}

forest.addEventListener('pointermove', (event) => moveTorch(event.clientX, event.clientY));

// Keyboard players: the torch jumps to whatever has focus (the goose, the computer)
forest.addEventListener('focusin', (event) => {
  const box = event.target.getBoundingClientRect();
  moveTorch(box.left + box.width / 2, box.top + box.height / 2);
});

// ---------- hiding behind bushes ----------

// The goose and the glint read their position from --g-left / --g-bottom / --g-size
// on the scene, so we copy the chosen bush's values there.
function hideBehind(bush) {
  sceneForest.style.setProperty('--g-left', bush.style.getPropertyValue('--left'));
  sceneForest.style.setProperty('--g-bottom', bush.style.getPropertyValue('--bottom'));
  sceneForest.style.setProperty('--g-size', bush.style.getPropertyValue('--size'));

  bushes.forEach((b) => b.classList.toggle('is-rustling', b === bush));
  currentBush = bush;
}

function randomBush() {
  const others = bushes.filter((bush) => bush !== currentBush);
  return others[Math.floor(Math.random() * others.length)];
}

// ---------- clicks ----------

async function duckAndMove() {
  goose.classList.add('is-hiding');
  glint.classList.add('is-hidden');
  await wait(300);           // down behind the bush

  hideBehind(randomBush());  // moves while it's out of sight
  await wait(600);

  goose.classList.remove('is-hiding');
  glint.classList.remove('is-hidden');

  // PLACEHOLDER wording (screen readers only)
  const left = CLICKS_NEEDED - clicks;
  status.textContent = `The goose ducked away. ${left} more.`;
}

async function runAway() {
  gooseImage.src = 'assets/geese/goose_running.png';
  goose.classList.add('is-running');
  glint.classList.add('is-hidden');
  bushes.forEach((bush) => bush.classList.remove('is-rustling'));
  status.textContent = 'The goose runs off into the dark.';
  await wait(700);

  forest.classList.add('is-panned');  // the camera follows
  await wait(1800);

  goose.hidden = true;
  clearing.inert = false;             // the computer becomes clickable/tabbable
  clearing.classList.add('has-goose');
  status.textContent = 'An old computer stands in the middle of the forest.';
  computer.focus({ preventScroll: true });
}

goose.addEventListener('click', async () => {
  if (busy) return;
  busy = true;
  clicks += 1;

  if (clicks < CLICKS_NEEDED) {
    await duckAndMove();
    busy = false;
  } else {
    await runAway();  // stays busy: the goose is gone
  }
});

// ---------- start ----------

hideBehind(bushes[Math.floor(Math.random() * bushes.length)]);
