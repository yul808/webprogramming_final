const goose = document.getElementById('goose');
const cta = document.getElementById('cta');
const stage = document.querySelector('.stage');
const hint = document.getElementById('hint');

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const FLEE_RADIUS = 90;
let fled = false;

// Load the running pose in advance so the swap on flee is instant.
const RUNNING_SRC = 'assets/geese/goose_running.png';
new Image().src = RUNNING_SRC;

function spawnDust(cx, cy){
  if (prefersReducedMotion) return;
  const count = 10;
  for (let i = 0; i < count; i++){
    const p = document.createElement('span');
    p.className = 'particle';
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
    const dist = 50 + Math.random() * 40;
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist;
    p.style.left = cx + 'px';
    p.style.top = cy + 'px';
    stage.appendChild(p);

    const anim = p.animate([
      { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 },
      { transform: `translate(${dx - 4}px, ${dy - 4}px) scale(0.2)`, opacity: 0 }
    ], {
      duration: 480 + Math.random() * 200,
      easing: 'cubic-bezier(.25,.8,.4,1)'
    });
    anim.onfinish = () => p.remove();
  }
}

function fleeGoose(){
  if (fled) return;
  fled = true;

  const stageRect = stage.getBoundingClientRect();
  const gooseRect = goose.getBoundingClientRect();
  const cx = gooseRect.left + gooseRect.width / 2 - stageRect.left;
  const cy = gooseRect.top + gooseRect.height / 2 - stageRect.top;

  goose.src = RUNNING_SRC;
  goose.alt = 'The goose running away to the right';
  goose.classList.add('fled');
  spawnDust(cx, cy);
  hint.textContent = '';

  setTimeout(() => {
    cta.classList.add('visible');
  }, 160);
}

function handlePointer(x, y){
  if (fled) return;
  const r = goose.getBoundingClientRect();
  const gx = r.left + r.width / 2;
  const gy = r.top + r.height / 2;
  const dist = Math.hypot(x - gx, y - gy);
  if (dist < FLEE_RADIUS) fleeGoose();
}

document.addEventListener('mousemove', (e) => handlePointer(e.clientX, e.clientY));
goose.addEventListener('click', fleeGoose);

cta.addEventListener('click', () => {
  // First subpage: the goose wiki (404.html is parked for later)
  window.location.href = 'wiki-main.html';
});


// ---------- hint popup ----------
// From the 2nd return via the logo on (counted in js/frame.js), offer a hint
// on every return, whether the player dismissed or accepted it last time.

const HINT_THRESHOLD = 2;

const hintDialog = document.getElementById('hint-dialog');
const hintAsk = document.getElementById('hint-ask');
const hintAnswer = document.getElementById('hint-answer');
const hintYes = document.getElementById('hint-yes');
const hintNo = document.getElementById('hint-no');
const hintClose = document.getElementById('hint-close');

const mazeReturns = Number(sessionStorage.getItem('mazeReturns')) || 0;
// which return the hint was last offered on: stops it from popping up again
// when the landing page is only reloaded, without a new return
const hintOfferedAt = Number(sessionStorage.getItem('hintOfferedAt')) || 0;

if (mazeReturns >= HINT_THRESHOLD && mazeReturns > hintOfferedAt) {
  sessionStorage.setItem('hintOfferedAt', mazeReturns);
  // short pause so the page is visible before the popup lands
  setTimeout(() => hintDialog.showModal(), 600);
}

hintYes.addEventListener('click', () => {
  hintAsk.hidden = true;
  hintAnswer.hidden = false;
  hintDialog.classList.add('is-answered');                 // clears the dark backdrop
  document.documentElement.classList.add('frame-reveal');  // shows the orange frame line
  hintClose.focus();
});

hintNo.addEventListener('click', () => hintDialog.close());

hintClose.addEventListener('click', () => hintDialog.close());

// Runs for every way of closing, including Esc:
// let the orange line linger for a moment, then fade it out.
hintDialog.addEventListener('close', () => {
  setTimeout(() => {
    document.documentElement.classList.remove('frame-reveal');
  }, 2500);
});
