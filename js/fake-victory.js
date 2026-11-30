// fake-victory.js — "Claim your prize" swaps the celebration for the reveal.

const victory = document.getElementById('victory');
const win = document.getElementById('win');
const reveal = document.getElementById('reveal');
const claim = document.getElementById('claim');

claim.addEventListener('click', () => {
  win.hidden = true;
  reveal.hidden = false;
  victory.classList.add('is-revealed');  // CSS stops the confetti and the rays
  reveal.focus();                         // so keyboard / screen reader users land on the reveal
});
