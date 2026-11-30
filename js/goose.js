// goose.js — the final page.
//
// 1. Clicking the sleeping goose is the wrong move: it startles, runs off
//    and the player is sent back to an earlier page of the maze (a loop).
//    Back here after being sent away, the dare changes, and from the
//    2nd wake-up on the cage glows as a hint.
// 2. Clicking the cage drops it on the goose: then the real victory screen.

// Where the woken goose "runs to": back to the image search, where it hides
// in a different photo each time (see js/image-search.js).
const RUN_AWAY_TO = 'image-search.html';
const RUN_AWAY_DELAY = 2200;  // ms the goose runs before the page changes

// PLACEHOLDER wording
const WOKEN_TEXT = 'Too loud! It woke up and ran off. After it!';
// what the dare says when the player is back here after 1, 2, 3 … wake-ups
// (the last line repeats for every wake-up after that)
const DARES = [
  'There it is again. Asleep. This time, don\'t touch it.',
  'You won\'t catch it with your bare hands.',
  'Maybe look up. Something up there could help.',
];
const HINT_AFTER = 2;  // wake-ups before the cage starts to glow

const scene = document.getElementById('scene');
const dare = document.getElementById('dare');
const goose = document.getElementById('goose');
const gooseImage = goose.querySelector('img');
const cage = document.getElementById('cage');
const win = document.getElementById('win');
const winStat = document.getElementById('win-stat');
const playAgain = document.getElementById('play-again');

// With reduced motion every pause is (almost) skipped; the CSS skips the animations.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, reducedMotion ? Math.min(ms, 300) : ms));

// wake-ups are counted in sessionStorage, so they survive the trip to the other page
const wakeUps = Number(sessionStorage.getItem('gooseWakeUps')) || 0;
let busy = false;  // something is happening: no more clicks on goose or cage

// preload the running pose so it doesn't flicker in
new Image().src = 'assets/geese/goose_running.png';

// ---------- coming back after a wake-up ----------

if (wakeUps > 0) {
  dare.textContent = DARES[Math.min(wakeUps, DARES.length) - 1];
}
if (wakeUps >= HINT_AFTER) {
  scene.classList.add('needs-hint');
}

// ---------- the wrong move: poking the goose ----------

async function startle() {
  if (busy) return;
  busy = true;
  goose.disabled = true;
  cage.disabled = true;
  sessionStorage.setItem('gooseWakeUps', wakeUps + 1);

  // jump …
  goose.classList.add('is-startled');
  await wait(350);

  // … run off to the right, under the frame …
  gooseImage.src = 'assets/geese/goose_running.png';
  goose.classList.remove('is-startled');
  goose.classList.add('is-fleeing');
  dare.textContent = WOKEN_TEXT;
  await wait(RUN_AWAY_DELAY);

  // … and the player has to follow it, back into the maze
  window.location.href = RUN_AWAY_TO;
}

// ---------- the right move: dropping the cage ----------

async function dropCage() {
  if (busy) return;
  busy = true;
  goose.disabled = true;
  cage.disabled = true;

  cage.classList.add('is-dropped');   // CSS transition: it falls
  await wait(450);
  cage.classList.add('is-landed');    // small squash on impact
  dare.textContent = 'Gotcha.';        // PLACEHOLDER wording
  await wait(1400);

  showWin();
}

function showWin() {
  // a little statistic from the hint counter in js/frame.js
  const returns = Number(sessionStorage.getItem('mazeReturns')) || 0;
  winStat.textContent = returns === 0
    ? 'You never went back to the start. Impressive.'      // PLACEHOLDER
    : `You went back to the start ${returns} ${returns === 1 ? 'time' : 'times'}.`;

  scene.hidden = true;
  win.hidden = false;
  win.focus();
}

// ---------- input ----------

goose.addEventListener('click', startle);
cage.addEventListener('click', dropCage);

// "Play again": a fresh start, so the hint counter starts from zero
playAgain.addEventListener('click', () => {
  sessionStorage.removeItem('mazeReturns');
  sessionStorage.removeItem('hintOfferedAt');
  sessionStorage.removeItem('gooseWakeUps');
});
